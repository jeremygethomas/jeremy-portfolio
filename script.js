const plants = [
  ["Scindapsus pictus", "trailing", "#718260", "#c7d0a4"],
  ["Monstera Thai Constellation", "split", "#728765", "#e7e1be"],
  ["Money tree", "palm", "#607852", "#aabd79"],
  ["Pothos", "trailing", "#718957", "#d3d698"],
  ["Syngonium albo", "arrow", "#698361", "#e9e2d5"],
  ["Philodendron micans", "heart", "#536c50", "#a4a879"],
  ["Fiddle-leaf fig", "fig", "#6e805a", "#a8b27a"],
  ["ZZ plant", "zz", "#5a754c", "#94a66c"],
  ["Philodendron Rojo Congo", "heart", "#506d51", "#8a6049"],
  ["Philodendron Pink Princess", "heart", "#536e52", "#c8918f"],
  ["Rhaphidophora tetrasperma", "split", "#58744f", "#a7b67b"],
  ["Calathea orbifolia", "calathea", "#6e8057", "#d2d2aa"],
  ["Philodendron Jose Buono", "arrow", "#69815e", "#e6e4c3"]
];
const matchas = [
  ["Vanilla Matcha Latte", "#a7b775", "#f0dfb9"],
  ["Ube Matcha Latte", "#a3b277", "#b49bc6"],
  ["Apple Pie Matcha Latte", "#a5b174", "#c78b63"],
  ["Blackberry Matcha Latte", "#9eae70", "#715477"],
  ["Sea Salt Foam Matcha Latte", "#a3b47b", "#f1eee2"],
  ["Pumpkin Spice Matcha Latte", "#a2b16f", "#c77942"],
  ["Lavender Matcha Latte", "#a4b276", "#b5a3c8"],
  ["Earl Grey Matcha Latte", "#a0ae70", "#b5b6a0"],
  ["Peach Juice with Matcha Foam", "#a2b373", "#e5a477"],
  ["Banana Bread Matcha Latte", "#a4b67b", "#c5a16b"]
];

function plantSvg(index, color, accent, type) {
  const leaf = (x, y, angle, rx = 8, ry = 4.5, fill = color) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${angle} ${x} ${y})" fill="${fill}" stroke="#475640" stroke-opacity=".22" stroke-width=".7"/>`;
  const leaves = [];
  const paths = [];
  const stems = type === "zz" ? 5 : type === "palm" ? 4 : type === "calathea" ? 5 : 4;
  for (let s = 0; s < stems; s++) {
    const baseX = type === "trailing" ? 36 + s * 3 : 40;
    const topX = type === "trailing" ? 20 + s * 12 : 25 + s * 9;
    const topY = 20 + (s % 2) * 12;
    paths.push(`<path d="M40 66 Q${baseX - 6} 45 ${topX} ${topY + 14}" fill="none" stroke="#65794f" stroke-width="1.5" stroke-linecap="round"/>`);
    if (type === "palm") {
      for (let k = 0; k < 3; k++) leaves.push(leaf(topX + (k - 1) * 11, topY + k * 2, (k - 1) * 35, 7, 2.7));
    } else if (type === "calathea") {
      leaves.push(leaf(topX, topY + 12, (s - 2) * 18, 6, 10, s % 2 ? accent : color));
    } else if (type === "fig") {
      leaves.push(leaf(topX, topY + 12, (s - 2) * 23, 6.5, 10));
    } else {
      const angles = [-35, 35, -30, 30];
      for (let k = 0; k < 2; k++) leaves.push(leaf(topX + (k ? 8 : -8), topY + 22 + k * 11, angles[(s + k) % 4], type === "split" ? 7 : 8, type === "arrow" ? 6 : 4.7, (s + k) % 3 === 0 ? accent : color));
      if (type === "split") leaves.push(`<path d="M${topX-2} ${topY+21} l3 4 -4 3 5 1" fill="none" stroke="#f3f0dc" stroke-width="1.3"/>`);
      if (type === "heart") leaves.push(leaf(topX, topY + 12, 0, 6, 7, color));
    }
  }
  return `<svg viewBox="0 0 80 88" aria-hidden="true" style="--leaf:${color};--leaf-accent:${accent}"><g>${paths.join("")}${leaves.join("")}</g><path d="M27 65h26l-4 17H31z" fill="#a97855"/><path d="M25 64h30v4H25z" fill="#c2946e"/><path d="M31 80h18" stroke="#825a43" stroke-width="1" opacity=".45"/></svg>`;
}

function renderPlants() {
  const shelf = document.getElementById("plant-shelf");
  plants.forEach(([name, type, color, accent], index) => {
    const button = document.createElement("button");
    button.className = "plant-item reveal-item";
    button.type = "button";
    button.setAttribute("aria-label", name);
    button.setAttribute("aria-pressed", "false");
    button.dataset.label = name;
    button.innerHTML = `${plantSvg(index, color, accent, type)}<span class="item-label">${name}</span>`;
    button.addEventListener("click", () => toggleSelection(button));
    shelf.appendChild(button);
  });
}

function matchaSvg(color, foam, index) {
  const layers = index === 8
    ? `<path d="M13 39h34v23H13z" fill="${foam}"/><path d="M13 46h34v16H13z" fill="${color}"/>`
    : `<path d="M13 49h34v13H13z" fill="${foam}"/><path d="M13 31h34v18H13z" fill="${color}"/>`;
  const ice = index === 1 || index === 3 || index === 8 ? `<path d="M20 36l6-4 5 5-5 5zM34 39l6-4 4 5-5 4z" fill="#eef0d9" fill-opacity=".78"/>` : "";
  return `<svg viewBox="0 0 60 76" aria-hidden="true" style="--drink:${color};--foam:${foam}"><path d="M9 18h42l-4 48H13z" fill="#e9e7d8" fill-opacity=".88" stroke="#716e60" stroke-width="1.5"/><path d="M13 24h34l-3 38H16z" fill="#d9d8c8" fill-opacity=".5"/>${layers}${ice}<path d="M16 65h28" stroke="#716e60" stroke-width="2" stroke-linecap="round"/><path d="M40 21l7-11" stroke="#705a47" stroke-width="2" stroke-linecap="round"/><path d="M14 27h32" stroke="#ffffff" stroke-opacity=".75" stroke-width="1.5"/></svg>`;
}

function toggleSelection(button) {
  const selected = button.classList.toggle("is-selected");
  button.setAttribute("aria-pressed", String(selected));
}

function renderMatcha() {
  const grid = document.getElementById("matcha-grid");
  matchas.forEach(([name, color, foam], index) => {
    const button = document.createElement("button");
    button.className = "matcha-item reveal-item";
    button.type = "button";
    button.setAttribute("aria-label", name);
    button.setAttribute("aria-pressed", "false");
    button.dataset.label = name;
    button.innerHTML = `${matchaSvg(color, foam, index)}<span class="item-label">${name}</span>`;
    button.addEventListener("click", () => toggleSelection(button));
    grid.appendChild(button);
  });
}

renderPlants();
renderMatcha();
