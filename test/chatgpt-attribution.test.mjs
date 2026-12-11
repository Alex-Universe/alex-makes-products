import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const head = html.match(/<head>[\s\S]*?<\/head>/i)[0];
const source = head.match(/<script data-amp-chatgpt-attribution>([\s\S]*?)<\/script>/)[1];
function tags(search, referrer, hostname = "alexmakesproducts.com") {
  const calls = [];
  runInNewContext(source, { URL, URLSearchParams, location: {search,hostname},
    document: { referrer }, window: { clarity: (...args) => calls.push(args) } });
  return calls;
}
test("serves exactly one business verification marker inside the initial head", () => {
  assert.equal((head.match(/name="business-profile-verification" content="[A-Za-z0-9_-]+"/g) || []).length, 1);
});
test("attributes UTM or a trusted referrer, once when both are present", () => {
  const expected = [["set", "Origen", "ChatGPT"]];
  assert.deepEqual(tags("?utm_source=chatgpt.com", ""), expected);
  assert.deepEqual(tags("", "https://chat.openai.com/"), expected);
  assert.deepEqual(tags("?utm_source=chatgpt.com", "https://chatgpt.com/"), expected);
});
test("does not tag missing, unrelated, spoofed or preview traffic", () => {
  assert.deepEqual(tags("", ""), []);
  assert.deepEqual(tags("", "https://chatgpt.com.example.org/"), []);
  assert.deepEqual(tags("?utm_source=google", "referrer-malformado"), []);
  assert.deepEqual(tags("?utm_source=chatgpt.com", "", "alex-makes-products.vercel.app"), []);
});
