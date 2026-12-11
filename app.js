const products = [
  {
    name: "Bose QuietComfort Ultra Bluetooth Headphones",
    category: "Audio",
    description:
      "Wireless Bluetooth headphones with noise cancelling for focused listening at home or on the go.",
    image: "https://m.media-amazon.com/images/I/61ZdqSyNpwL._AC_SY355_.jpg",
    imageAlt: "Bose QuietComfort Ultra Bluetooth headphones",
    amazonUrl:
      "https://www.amazon.com/Bose-QuietComfort-Bluetooth-Headphones-Cancelling/dp/B0FDKQ2FG6/ref=hw_26_hol_dag_n_ee23?pf_rd_p=c8e39a46-191d-4d2a-82d1-4b206ac3e76c&pf_rd_r=Z6NK7CJYMA9GR0H6RR3F&sr=1-2-a7a21ab0-dbce-468c-a56a-b7d57ef003ea&th=1",
  },
  {
    name: "Sceptre 34-inch Curved ultrawide WQHD Monitor",
    category: "Displays",
    description:
      "A 34-inch curved WQHD ultrawide display for a more expansive workspace and viewing setup.",
    image: "https://m.media-amazon.com/images/I/71sPOWyMwVL._AC_SX355_.jpg",
    imageAlt: "Sceptre 34-inch curved ultrawide monitor",
    amazonUrl:
      "https://www.amazon.com/Sceptre-34-Inch-Ultrawide-DisplayPort-C345B-QUT168/dp/B0BTK1C533?pd_rd_w=5edWw&content-id=amzn1.sym.316193cf-e8dc-4dc5-b952-58a2f998061d&pf_rd_p=316193cf-e8dc-4dc5-b952-58a2f998061d&pf_rd_r=YN8DQA5A3WB1MPCDB7HH&pd_rd_wg=PhGxX&pd_rd_r=f6c0c730-79bf-4636-b38b-4d850279f0d0&pd_rd_i=B0BTK1C533&th=1",
  },
  {
    name: "Webcam 1080P with Microphone & Privacy Cover for PC/Laptop",
    category: "Video calls",
    description:
      "A 1080p webcam with an integrated microphone and privacy cover for calls and streaming.",
    image: "https://m.media-amazon.com/images/I/61dVXCdhW7L._AC_SX355_.jpg",
    imageAlt: "NIVEOLI 1080p webcam with microphone and privacy cover",
    amazonUrl:
      "https://www.amazon.com/NIVEOLI-1080P-Microphone-Correction-Streaming/dp/B0G29MV7GK/ref=hw_26_hol_dag_n_ee23?pf_rd_p=e582692b-a0b8-4391-9b80-e917acf80ab9&pf_rd_r=JTC5BNV11AWZXC31TNVM&sr=1-12-a7a21ab0-dbce-468c-a56a-b7d57ef003ea&th=1",
  },
  {
    name: "ZealSound Podcast Microphone for PC, Noise Cancellation USB Mic",
    category: "Audio recording",
    description:
      "A USB podcast microphone with noise cancellation for voice recording, streaming, and calls.",
    image:
      "https://m.media-amazon.com/images/I/615Y5Xa5ZDL._AC_SY300_SX300_QL70_FMwebp_.jpg",
    imageAlt: "ZealSound USB podcast microphone",
    amazonUrl:
      "https://www.amazon.com/ZealSound-Microphone-Condenser-Microphones-5-Headphone/dp/B0932BCM2T/ref=hw_26_hol_dag_n_ee23?pf_rd_p=e582692b-a0b8-4391-9b80-e917acf80ab9&pf_rd_r=JTC5BNV11AWZXC31TNVM&sr=1-17-a7a21ab0-dbce-468c-a56a-b7d57ef003ea&th=1",
  },
  {
    name: "AULA F75 Pro Wireless Mechanical Keyboard,75% Hot Swappable Custom Keyboard",
    category: "Keyboards",
    description:
      "A wireless 75% mechanical keyboard with a hot-swappable design for a customizable desk setup.",
    image:
      "https://m.media-amazon.com/images/I/61MC8BK0w0L._AC_SY300_SX300_QL70_FMwebp_.jpg",
    imageAlt: "AULA F75 Pro wireless mechanical keyboard",
    amazonUrl:
      "https://www.amazon.com/F75-Pro/dp/B0D14N2QZF/ref=sr_1_3?crid=1IBZOLXAHC60X&dib=eyJ2IjoiMSJ9.OoGCZ3jS-yCsyF-cET_-KTWT6QWGfcSiPCTYgHUhV-GBntc2V0MTtxc4nnYn7yM4-dmk5vRWV85DEi-qXUL-_tfaj3MFnIs5Q58CQKPILRzfzZm3qi0WZYAnJC3FCoNTvaH0rSRW9Gnok5KSNs0xiZwjx2cXOkK-uhF8u-WhGvBBJd7_9_zt4H3hYNo79g27X1rM638q4KAYZyyZCxiKbw4PjO-IJRIeG0vzjHEzvug.VLCg6P5GMWGs9G8RJ-oPZvS07u6KqPlOo0y1Yc4arOk&dib_tag=se&keywords=keyboard&qid=1796916126&sprefix=keyboa%2Caps%2C374&sr=8-3&th=1",
  },
  {
    name: "VSD M18 Macro Pad Programmable Keypad",
    category: "Streaming setup",
    description:
      "A programmable macro pad for customizable shortcuts, streaming controls, and everyday workflows.",
    image:
      "https://m.media-amazon.com/images/I/41zURRzVowL._SX342_SY445_QL70_FMwebp_.jpg",
    imageAlt: "VSD M18 programmable macro pad keypad",
    amazonUrl:
      "https://www.amazon.com/VSDINSIDE-Controller-Streaming-Programmable-Customizable-Soundboard/dp/B0F59WH24Y/ref=sr_1_3?crid=14DJ46V3156OP&dib=eyJ2IjoiMSJ9.CjHHfd-gRa2umwN-3nCikM0Z-ZdhZDKPEpQFbqzqOVAHXEiAyU_AlfjTx-LS1Sg7_jLHpIyseEy7A3eoGFjd8nYjQAINHKUf6b2UpPZKGdJzcbxC0LDgX6ZOPRq_VtTN-KxXqnAcvyZa2Y7dpeys4YLMZ2l8dYpaRcRHGgW8_UMyyn2EiwJtq-zdWfd6fzZGrmcrBU2oqdzgn4R3i9uUsV7ZgbPJsly0DQtPTrGxWYw.sEb5qZPbccXdNtWGOT6d-PEwthsoOWilP7Wy9KTtthY&dib_tag=se&keywords=computer%2Bperipherals&qid=1796916193&sprefix=computer%2Bperi%2Caps%2C365&sr=1-3&th=1",
  },
  {
    name: "Keyboard Cleaner & Laptop Cleaning Kit",
    category: "Device care",
    description:
      "A practical cleaning kit for keeping keyboards, laptops, and everyday electronics tidy.",
    image: "https://m.media-amazon.com/images/I/71AJth10-BL._AC_SY355_.jpg",
    imageAlt: "Ordilend keyboard cleaner and laptop cleaning kit",
    amazonUrl:
      "https://www.amazon.com/Ordilend-Keyboard-Electronics-Screen-Safe-Accessories/dp/B0C2VBXRYG/ref=sr_1_21?crid=14DJ46V3156OP&dib=eyJ2IjoiMSJ9.CjHHfd-gRa2umwN-3nCikM0Z-ZdhZDKPEpQFbqzqOVAHXEiAyU_AlfjTx-LS1Sg7_jLHpIyseEy7A3eoGFjd8nYjQAINHKUf6b2UpPZKGdJzcbxC0LDgX6ZOPRq_VtTN-KxXqnAcvyZa2Y7dpeys4YLMZ2l8dYpaRcRHGgW8_UMyyn2EiwJtq-zdWfd6fzZGrmcrBU2oqdzgn4R3i9uUsV7ZgbPJsly0DQtPTrGxWYw.sEb5qZPbccXdNtWGOT6d-PEwthsoOWilP7Wy9KTtthY&dib_tag=se&keywords=computer%2Bperipherals&qid=1796916193&sprefix=computer%2Bperi%2Caps%2C365&sr=1-21&th=1",
  },
  {
    name: "Adjustable Laptop Stand for Desk, Metal Laptop Riser Holder",
    category: "Workspace",
    description:
      "An adjustable metal laptop riser with a foldable, ventilated design for a flexible desk setup.",
    image:
      "https://m.media-amazon.com/images/I/71Api8I7QML._AC_SY300_SX300_QL70_FMwebp_.jpg",
    imageAlt: "Gogoonike adjustable metal laptop stand",
    amazonUrl:
      "https://www.amazon.com/Gogoonike-Adjustable-Foldable-Ventilated-Compatible/dp/B0C7BKZ883/ref=sr_1_1?content-id=amzn1.sym.3be64970-3b95-4a6d-a45d-78077a3ff871%3Aamzn1.sym.3be64970-3b95-4a6d-a45d-78077a3ff871&dib=eyJ2IjoiMSJ9.b9fR3xMw_Zm_9GJLwnIl2U4xz5_xgLYuadKen_H6LS-0LcAzwhdiJQgvRFf-xnJnzuYvFetcFpIc05b08VVYAn33rcZRFs7EWcebKRi9D0bUqB7XrB2EG7eRJ0p0518safjC5zqrQAlBoNXvKU1CTAe8ndL7q5ODxb0W9fMtC_DCT3iZd1ndj8aX7l9sFq1DMXXjOVwMn0neI7CymDb-hvMlHuYT1jeDwFgXc0gyvvA.aYgksIjCJsmrPAP67iVnU6WQzjMHrJrLlBV0V3GhicU&dib_tag=se&keywords=computer%2Baccessories&pd_rd_r=1171dcd7-5703-4fff-acc2-3f89fad73bcf&pd_rd_w=015GI&pd_rd_wg=DPYyA&qid=1796916283&sr=8-1&th=1",
  },
];

const heroProductImage = document.querySelector(".hero-product-image");
const heroProductLink = document.querySelector(".hero-product-link");
const heroSlideCount = document.querySelector("#hero-slide-count");
const heroProductName = document.querySelector("#hero-product-name");
let heroProductIndex = 0;
let heroAdvanceTimeout;

function showHeroProduct(index) {
  const product = products[index];

  heroProductImage.classList.remove("is-changing");
  heroProductLink.href = product.amazonUrl;
  heroProductLink.setAttribute(
    "aria-label",
    `View ${product.name} on Amazon (opens in a new tab)`,
  );
  heroProductImage.src = product.image;
  heroProductImage.alt = product.imageAlt;
  heroSlideCount.textContent = `${String(index + 1).padStart(2, "0")} / ${String(products.length).padStart(2, "0")}`;
  heroProductName.textContent = product.name;
  void heroProductImage.offsetWidth;
  heroProductImage.classList.add("is-changing");
}

function changeHeroProduct(direction) {
  heroProductIndex =
    (heroProductIndex + direction + products.length) % products.length;
  showHeroProduct(heroProductIndex);
}

function scheduleHeroAdvance() {
  window.clearTimeout(heroAdvanceTimeout);
  heroAdvanceTimeout = window.setTimeout(() => {
    changeHeroProduct(1);
    scheduleHeroAdvance();
  }, 3500);
}

const productGrid = document.querySelector("#product-grid");

function createAmazonControl(url, productName) {
  const label = "Buy Now!";

  if (!url) {
    const placeholder = document.createElement("button");
    placeholder.className = "amazon-link";
    placeholder.type = "button";
    placeholder.disabled = true;
    placeholder.textContent = `${label} — link coming soon`;
    placeholder.setAttribute(
      "aria-label",
      `${label} for ${productName}; link coming soon`,
    );
    return placeholder;
  }

  const link = document.createElement("a");
  link.className = "amazon-link";
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.append(label);

  const arrow = document.createElement("span");
  arrow.className = "arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  link.append(arrow);
  return link;
}

function renderProducts() {
  const cards = products.map((product, index) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "product-image-wrap";

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.alt = product.imageAlt;
    image.loading = "lazy";

    const imageLink = document.createElement("a");
    imageLink.className = "product-image-link";
    imageLink.href = product.amazonUrl;
    imageLink.target = "_blank";
    imageLink.rel = "noopener noreferrer";
    imageLink.setAttribute(
      "aria-label",
      `View ${product.name} on Amazon (opens in a new tab)`,
    );
    imageLink.append(image);

    const number = document.createElement("span");
    number.className = "product-number";
    number.setAttribute("aria-hidden", "true");
    number.textContent = String(index + 1).padStart(2, "0");

    imageLink.append(number);
    imageWrap.append(imageLink);

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    info.append(
      category,
      title,
      description,
      createAmazonControl(product.amazonUrl, product.name),
    );
    card.append(imageWrap, info);
    return card;
  });

  productGrid.replaceChildren(...cards);
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#primary-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = String(
  new Date().getFullYear(),
);
showHeroProduct(0);
renderProducts();

document
  .querySelector(".hero-carousel-previous")
  .addEventListener("click", () => {
    changeHeroProduct(-1);
    scheduleHeroAdvance();
  });
document
  .querySelector(".hero-carousel-next")
  .addEventListener("click", () => {
    changeHeroProduct(1);
    scheduleHeroAdvance();
  });
scheduleHeroAdvance();
