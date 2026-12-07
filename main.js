const projectGrid = document.getElementById("project-grid");

projectGrid.innerHTML = PROJECTS.map((p) => `
  <article class="project-card" data-id="${p.id}">
    <div class="project-media">
      ${p.image
        ? `<img src="${p.image}" alt="${p.title} gameplay preview" loading="lazy" class="project-thumb">`
        : `<div class="project-placeholder"><strong>${p.title}</strong><span class="mono muted">${p.tech.join(" · ")}</span></div>`}
    </div>
    <div class="project-body">
      ${p.isAward ? `<span class="award-badge">${p.tag}</span>` : `<span class="project-tag">${p.tag}</span>`}
      <h3>${p.title}</h3>
      <p class="project-role">${p.role}</p>
      <p class="project-desc">${p.description}</p>
      <ul class="project-highlight"><li>${p.highlight}</li></ul>
      <ul class="tag-list">${p.tech.map((t) => `<li>${t}</li>`).join("")}</ul>
      <div class="project-actions">
        <a href="${p.playUrl || "https://linktr.ee/fanceart10"}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">${p.playLabel || "Play on itch.io"}</a>
        ${p.video ? `<button type="button" class="btn btn-sm watch-btn" data-id="${p.id}">Watch Gameplay</button>` : ""}
      </div>
    </div>
  </article>
`).join("");

const restoreThumb = (card, p) => {
  card.querySelector(".project-media").innerHTML = `<img src="${p.image}" alt="${p.title} gameplay preview" loading="lazy" class="project-thumb">`;
  const b = card.querySelector(".watch-btn");
  if (b) { b.textContent = "Watch Gameplay"; b.classList.remove("is-active"); }
};

projectGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".watch-btn");
  if (!btn) return;
  const p = PROJECTS.find((item) => item.id === btn.dataset.id);
  const card = btn.closest(".project-card");
  const media = card.querySelector(".project-media");
  if (media.querySelector("video")) {
    restoreThumb(card, p);
    return;
  }
  projectGrid.querySelectorAll(".project-card").forEach((other) => {
    if (other !== card && other.querySelector("video")) {
      restoreThumb(other, PROJECTS.find((item) => item.id === other.dataset.id));
    }
  });
  media.innerHTML = `<video class="project-video" controls autoplay playsinline><source src="${p.video}" type="video/mp4"></video>`;
  btn.textContent = "Show Thumbnail";
  btn.classList.add("is-active");
});

const reelVideo = document.getElementById("reel-video");
document.querySelectorAll(".reel-switcher .btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".reel-switcher .btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    reelVideo.src = btn.dataset.src;
    reelVideo.load();
  });
});

const copyBtn = document.getElementById("copy-email-btn");
copyBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("fanceart.10@gmail.com"); } catch {}
  copyBtn.textContent = "Copied!";
  setTimeout(() => { copyBtn.textContent = "Copy Email"; }, 1800);
});

const lightbox = document.getElementById("art-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");

document.querySelectorAll(".art-card").forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxTitle.textContent = card.querySelector("h3").textContent;
    lightbox.showModal();
  });
});

document.getElementById("lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
