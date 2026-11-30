const input = document.getElementById("configInput");
const addButton = document.getElementById("addConfig");
const list = document.getElementById("configList");

let configs = [];

async function loadConfigs() {
  try {
    const response = await fetch("../data/configs.json");
    if (response.ok) {
      configs = await response.json();
    }
  } catch (error) {
    console.log("Initial config load skipped.");
  }
  renderConfigs();
}

function renderConfigs() {
  list.innerHTML = "";

  configs.forEach((config, index) => {
    const item = document.createElement("li");
    item.textContent = config;
    list.appendChild(item);
  });
}

addButton.addEventListener("click", () => {
  const value = input.value.trim();

  if (!value) return;

  configs.push(value);
  renderConfigs();
  input.value = "";

  alert("کانفیگ موقتاً در حافظه پنل اضافه شد. برای ذخیره دائمی باید API متصل شود.");
});

loadConfigs();
