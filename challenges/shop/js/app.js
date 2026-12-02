// Corner Books storefront
const BOOKS = [
  { title: "The Left Hand of Darkness", author: "Ursula K. Le Guin", price: 6.5 },
  { title: "Invisible Cities", author: "Italo Calvino", price: 5 },
  { title: "The Remains of the Day", author: "Kazuo Ishiguro", price: 4.5 },
  { title: "Blindness", author: "José Saramago", price: 7 },
];

// const DEBUG_ENDPOINT = "api/debug.json"; // dev only, remove before release

document.getElementById("books").innerHTML = BOOKS.map(b => `
  <div class="card"><strong>${b.title}</strong><br><span class="hint">${b.author}</span><br>€${b.price.toFixed(2)}</div>`).join("");
