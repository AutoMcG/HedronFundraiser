const itemGrid = document.getElementById("item-grid");

function buildPlaceholderTitle(title) {
  return title
    .split(/\s+/)
    .slice(0, 4)
    .join(" ");
}

function createCard(item, index) {
  const imagePath = item.image || `images/item-${String(index + 1).padStart(2, "0")}.jpg`;
  const placeholderTitle = buildPlaceholderTitle(item.title);
  const photoMarkup = item.image
    ? `<img src="${imagePath}" alt="${item.imageAlt || `Fundraiser item ${index + 1}`}" loading="lazy">`
    : `<div class="photo-placeholder">
         <span class="photo-placeholder-kicker">Donated item</span>
         <strong class="photo-placeholder-title">${placeholderTitle}</strong>
         <span class="photo-placeholder-subtitle">${item.title}</span>
       </div>`;

  const commentsMarkup = item.comments
    ? `<div class="item-notes">${item.comments.replace(/\n/g, "<br>")}</div>`
    : `<div class="item-notes empty-note">No general comments provided.</div>`;

  return `
    <article class="item-card${item.image ? " has-image" : ""}">
      <figure class="item-photo">
        ${photoMarkup}
      </figure>
      <div class="card-body">
        <p class="item-field"><span>Item name:</span> ${item.title}</p>
        <p class="item-field"><span>Estimated fair market value:</span> ${item.value}</p>
        <div class="item-field comments-field">
          <span>General comments:</span>
          ${commentsMarkup}
        </div>
      </div>
    </article>
  `;
}

if (itemGrid && Array.isArray(window.fundraiserItems)) {
  itemGrid.innerHTML = window.fundraiserItems.map(createCard).join("");
}