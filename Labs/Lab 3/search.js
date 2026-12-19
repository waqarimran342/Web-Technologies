// Drill 2: live search over a hardcoded list of 10 products

const products = [
  "Oud Royale", "Rose Whisper", "Midnight Musk", "Amber Dreams", "Velvet Jasmine",
  "Ocean Breeze", "Sandal Nights", "Citrus Bloom", "Silver Mist", "Golden Saffron"
];

const searchBox = document.getElementById("search");
const list = document.getElementById("list");
const none = document.getElementById("none");

// draw the list: only the names that contain the typed text
function render() {
  const text = searchBox.value.trim().toLowerCase();

  const matches = products.filter(function (name) {
    return name.toLowerCase().includes(text);     // not case-sensitive
  });

  list.innerHTML = matches.map(function (name) {
    return "<li>" + name + "</li>";
  }).join("");

  none.hidden = matches.length > 0;               // message only when nothing matches
}

searchBox.addEventListener("input", render);       // runs on every key typed

render();