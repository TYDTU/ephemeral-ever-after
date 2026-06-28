const dolls = [
  {
    name: "Edith Anne",
    subtitle: "Matriarch, One of One",
    price: "$495",
    collection: "The Anne Family",
    availability: "Available Now",
    tags: ["Available Now", "One of One", "Dusty Rose", "The Anne Family"],
    accent: "#B0868A",
    image: "assets/dolls/edith-anne-transparent.png",
    pdf: "assets/dolls/edith-anne.pdf",
    line: "Keeper of soft warnings and old woods.",
    story:
      "Edith Anne is the first of the line - the keeper of soft warnings, old woods, and daughters stitched from dreams. She arrives with her story card, care note, and the quiet certainty that she has been waiting longer than you have been alive."
  },
  {
    name: "Iris Anne",
    subtitle: "The Gentle Watcher",
    price: "$385",
    collection: "The Anne Family",
    availability: "Available Now",
    tags: ["Available Now", "Limited Edition", "Storm Blue", "The Anne Family"],
    accent: "#4A5A6A",
    image: "assets/dolls/iris-anne-transparent.png",
    pdf: "assets/dolls/iris-anne.pdf",
    line: "A quiet sentinel with moonlit patience.",
    story:
      "Iris Anne keeps watch at windows and thresholds, patient as rain on old glass. She is made for a collector who understands quiet company."
  },
  {
    name: "Cora Anne",
    subtitle: "The Dreamer",
    price: "$365",
    collection: "The Anne Family",
    availability: "Sold / Adopted",
    tags: ["Sold / Adopted", "Limited Edition", "Moss", "The Anne Family"],
    accent: "#6A6F4F",
    image: "assets/dolls/cora-anne-transparent.png",
    pdf: "assets/dolls/cora-anne.pdf",
    line: "Sleeps near moss, letters, and unfinished wishes.",
    story:
      "Cora Anne dreams in green rooms and folded letters. Her dreams leave small traces: pressed leaves, brass threads, and the hush after a story ends."
  },
  {
    name: "Lorna Anne",
    subtitle: "The Quiet Flame",
    price: "$425",
    collection: "The Anne Family",
    availability: "Available Now",
    tags: ["Available Now", "One of One", "Bruised Plum", "The Anne Family"],
    accent: "#633049",
    image: "assets/dolls/lorna-anne-transparent.png",
    pdf: "assets/dolls/lorna-anne.pdf",
    line: "Remembers every candle ever blown out.",
    story:
      "Lorna Anne is warm as a secret and solemn as a matchbook in a locked drawer. She remembers what the others forget."
  },
  {
    name: "Maribel Thorn",
    subtitle: "Future Collection Preview",
    price: "$310",
    collection: "Future Collections",
    availability: "Custom Eligible",
    tags: ["Custom Eligible", "Dusty Rose", "Future Collections"],
    accent: "#8B8173",
    image: "",
    pdf: "",
    line: "A commissionable silhouette with thorn-soft charm.",
    story:
      "Maribel Thorn is a future collection spirit available as a custom mood reference, never as an exact duplicate."
  }
];

const curiosities = [
  { name: "Pressed Moon Moth Shadow Box", price: "$88", icon: "M", accent: "#6A6F4F" },
  { name: "Miniature Glass Cloche Curiosity", price: "$72", icon: "C", accent: "#8A6E3D" },
  { name: "Antler & Bow Brooch", price: "$54", icon: "B", accent: "#B0868A" },
  { name: "Tiny Spellbook", price: "$38", icon: "S", accent: "#633049" }
];

const prints = [
  { name: "The Anne Family Art Print", price: "$42", icon: "A", accent: "#4A5A6A" },
  { name: "Botanical Study No. 7", price: "$34", icon: "7", accent: "#6A6F4F" }
];

let cartCount = 0;

function dollCard(doll, compact = false) {
  return `
    <article class="product-card" style="--accent:${doll.accent}" data-tags="${doll.tags.join("|")}">
      <button class="favorite" type="button" aria-label="Favorite ${doll.name}">♡</button>
      <div class="product-art">${doll.image ? `<img src="${doll.image}" alt="${doll.name} art doll" />` : `<div class="doll-figure" aria-hidden="true"></div>`}</div>
      <div class="card-body">
        <span class="badge">${doll.availability}</span>
        <h3>${doll.name}</h3>
        <p>${doll.subtitle}</p>
        ${compact ? "" : `<p>${doll.collection}</p><p>${doll.line}</p>`}
        <p class="price">${doll.price}</p>
        <div class="card-actions">
          <button class="button button-light" type="button" data-detail="${doll.name}">View Details</button>
          <button class="button button-accent" type="button" data-add="${doll.name}">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function smallCard(item) {
  return `
    <article class="small-card" style="--accent:${item.accent}">
      <div class="small-art" aria-hidden="true">${item.icon}</div>
      <div class="card-body">
        <h3>${item.name}</h3>
        <p class="price">${item.price}</p>
        <button class="button button-light" type="button" data-add="${item.name}">Add to Cart</button>
      </div>
    </article>
  `;
}

function renderProducts() {
  document.querySelector('[data-product-grid="dolls"]').innerHTML = dolls.slice(0, 4).map(doll => dollCard(doll, true)).join("");
  document.querySelector('[data-product-grid="shop"]').innerHTML = dolls.map(doll => dollCard(doll)).join("");
  document.querySelector('[data-product-grid="curiosities"]').innerHTML = curiosities.map(smallCard).join("");
  document.querySelector('[data-product-grid="prints"]').innerHTML = prints.map(smallCard).join("");
}

function showDetail(name) {
  const doll = dolls.find(item => item.name === name);
  if (!doll) return;
  const detail = document.querySelector("[data-product-detail]");
  detail.style.setProperty("--accent", doll.accent);
  detail.innerHTML = `
    <div class="gallery-card">${doll.image ? `<img src="${doll.image}" alt="${doll.name} art doll portrait" />` : `<div class="doll-figure" aria-hidden="true"></div>`}</div>
    <div class="detail-copy">
      <span class="badge">${doll.availability}</span>
      <h2>${doll.name}</h2>
      <p><strong>${doll.subtitle}</strong></p>
      <p class="price">${doll.price}</p>
      <button class="button button-dark" type="button" data-add="${doll.name}">Add to Cart</button>
      <div class="detail-meta">
        <span class="badge">Installment note placeholder</span>
        <span class="badge">Ships carefully wrapped</span>
      </div>
      <p>${doll.story}</p>
      ${doll.pdf ? `<a class="button button-light" href="${doll.pdf}" target="_blank" rel="noreferrer">Open Story PDF</a>` : ""}
      <h3>Materials</h3>
      <ul>
        <li>Hand-altered doll form</li>
        <li>Textile wrapping</li>
        <li>Antler headpiece</li>
        <li>Satin bow details</li>
        <li>Painted and sealed finish</li>
        <li>Mixed media embellishments</li>
      </ul>
      <h3>Dimensions</h3>
      <p>Approx. 12-16 inches tall depending on headpiece and base.</p>
      <h3>What arrives with your doll</h3>
      <ul>
        <li>The doll</li>
        <li>Signed story card</li>
        <li>Certificate of authenticity</li>
        <li>Care and handling card</li>
        <li>Carefully wrapped packaging</li>
      </ul>
    </div>
  `;
  document.querySelector("#details").hidden = false;
  location.hash = "details";
}

function wireEvents() {
  document.addEventListener("click", event => {
    const detailButton = event.target.closest("[data-detail]");
    const addButton = event.target.closest("[data-add]");
    const favorite = event.target.closest(".favorite");

    if (detailButton) showDetail(detailButton.dataset.detail);
    if (addButton) {
      cartCount += 1;
      document.querySelector(".cart-count").textContent = cartCount;
      addButton.textContent = "Added";
      setTimeout(() => (addButton.textContent = addButton.dataset.add ? "Add to Cart" : addButton.textContent), 900);
    }
    if (favorite) {
      favorite.classList.toggle("active");
      favorite.textContent = favorite.classList.contains("active") ? "♥" : "♡";
    }
  });

  document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll(".shop-grid .product-card").forEach(card => {
        card.hidden = filter !== "all" && !card.dataset.tags.includes(filter);
      });
    });
  });

  document.querySelector(".search-toggle").addEventListener("click", () => {
    const panel = document.querySelector(".search-panel");
    panel.hidden = !panel.hidden;
    if (!panel.hidden) panel.querySelector("input").focus();
  });

  document.querySelector(".nav-toggle").addEventListener("click", () => {
    document.querySelector(".main-nav").classList.toggle("open");
  });

  document.querySelector("[data-back-to-shop]").addEventListener("click", () => {
    location.hash = "shop";
  });

  document.querySelectorAll("form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const button = form.querySelector("button");
      const original = button.textContent;
      button.textContent = "Received";
      setTimeout(() => (button.textContent = original), 1400);
    });
  });
}

renderProducts();
wireEvents();
