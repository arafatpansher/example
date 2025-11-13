const tabBlocks = document.querySelectorAll(".tab_content_block");
const tabItems = document.querySelectorAll(".tab_content_item");
const tabItemsContainer = document.querySelector(".tab_content_items");

const hideAllBlocks = () => {
  tabBlocks.forEach((block) => {
    block.style.display = "none";
  });
  tabItems.forEach((tab) => {
    tab.classList.remove("tab_content_item_active");
  });
};

const showBlock = (index) => {
  tabBlocks[index].style.display = "block";
  tabItems[index].classList.add("tab_content_item_active");
};

hideAllBlocks();
showBlock(0);

tabItemsContainer.onclick = (event) => {
  if (event.target.classList.contains("tab_content_item")) {
    tabItems.forEach((tab, tabIndex) => {
      if (event.target === tab) {
        hideAllBlocks();
        showBlock(tabIndex);
      }
    });
  }
};

const somInput = document.getElementById("som");
const usdInput = document.getElementById("usd");
const eurInput = document.getElementById("eur");

somInput.addEventListener("input", async () => {
  const somValue = parseFloat(somInput.value);
  if (isNaN(somValue)) {
    usdInput.value = "";
    eurInput.value = "";
    return;
  }

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/KGS");
    const data = await res.json();

    const usdRate = data.rates.USD;
    const eurRate = data.rates.EUR;

    usdInput.value = (somValue * usdRate).toFixed(2);
    eurInput.value = (somValue * eurRate).toFixed(2);
  } catch (err) {
    console.error("Error fetching exchange rates:", err);
    usdInput.value = "Error";
    eurInput.value = "Error";
  }
});
