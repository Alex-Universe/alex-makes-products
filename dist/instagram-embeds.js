// Request Instagram content only after the visitor expands a preview.
for (const preview of document.querySelectorAll(".instagram-embed[data-post]")) {
  preview.addEventListener("toggle", () => {
    const post = preview.dataset.post;
    if (!preview.open || preview.querySelector("iframe") || !/^[A-Za-z0-9_-]{11}$/.test(post)) return;
    const frame = document.createElement("iframe");
    frame.src = `https://www.instagram.com/p/${post}/embed/`;
    frame.title = `Instagram: ${preview.closest(".instagram-card").querySelector("h3").textContent}`;
    frame.width = "320";
    frame.height = "520";
    frame.referrerPolicy = "no-referrer";
    preview.append(frame);
  });
}
