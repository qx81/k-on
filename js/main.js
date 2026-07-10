const stage = document.querySelector("[data-character-stage]");

if (stage) {
  const cards = Array.from(stage.querySelectorAll("[data-character]"));
  const backButton = stage.querySelector("[data-character-back]");
  const featureImage = stage.querySelector(".character-feature__image");
  const detailName = stage.querySelector(".character-detail__name");
  const detailRole = stage.querySelector(".character-detail__role");
  const detailDescription = stage.querySelector(".character-detail__description");
  const detailMeta = stage.querySelector(".character-detail__meta");
  const detailQuote = stage.querySelector(".character-detail__quote");

  const updateCharacter = (card) => {
    cards.forEach((item) => item.classList.toggle("is-selected", item === card));

    featureImage.src = card.dataset.image;
    featureImage.alt = card.dataset.alt;
    detailName.textContent = card.dataset.name;
    detailRole.textContent = card.dataset.role;
    detailDescription.textContent = card.dataset.relation;
    detailMeta.innerHTML = `
      <li><span>关系</span><strong>${card.dataset.relation}</strong></li>
      <li><span>位置</span><strong>${card.dataset.role}</strong></li>
    `;
    detailQuote.textContent = card.dataset.quote;

    stage.classList.add("is-ready");
  };

  const resetCharacterView = () => {
    cards.forEach((item) => item.classList.remove("is-selected"));
    stage.classList.remove("is-ready");
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => updateCharacter(card));
  });

  backButton.addEventListener("click", resetCharacterView);
}

const lightbox = document.querySelector("[data-lightbox]");

if (lightbox) {
  const image = lightbox.querySelector(".lightbox__image");
  const closeButton = lightbox.querySelector(".lightbox__close");
  const triggers = document.querySelectorAll("[data-lightbox-src]");

  const openLightbox = (src, alt) => {
    image.src = src;
    image.alt = alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    image.src = "";
    image.alt = "";
    document.body.style.overflow = "";
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxAlt);
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}
