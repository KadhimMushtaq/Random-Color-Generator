function convertRgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((color) => color.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function setColorSquareProperties(hexColor) {
  const colorSquare = document.createElement("div");
  colorSquare.className = "color-generator__square-color";
  colorSquare.style.backgroundColor = hexColor;
  return colorSquare;
}

function setHexContainerProperties() {
  const hexContainer = document.createElement("div");
  hexContainer.className = "color-generator__hex-container";
  return hexContainer;
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // Fallback below
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);

  // iOS selection quirk handling
  const isiOS = /iphone|ipad|ipod/i.test(navigator.userAgent || "");
  if (isiOS) {
    const range = document.createRange();
    range.selectNodeContents(textarea);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    textarea.setSelectionRange(0, 999999);
  } else {
    textarea.select();
  }

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (e) {
    copied = false;
  }
  document.body.removeChild(textarea);
  return copied;
}

function addCopyBehavior(button, textToCopy) {
  button.addEventListener("click", async function () {
    const previous = button.textContent;
    const ok = await copyTextToClipboard(textToCopy);
    button.textContent = ok ? "Copied!" : "Copy failed";
    setTimeout(() => {
      button.textContent = previous;
    }, 1000);
  });
}

function setHexCopyBtnProperties(hexColor) {
  const hexCopyBtn = document.createElement("button");
  hexCopyBtn.className = "color-generator__hex-copy-btn";
  hexCopyBtn.textContent = "Copy";
  addCopyBehavior(hexCopyBtn, hexColor);
  return hexCopyBtn;
}

function setHexPProperties(hexColor) {
  const hexP = document.createElement("div");
  hexP.className = "color-generator__color-hex";
  hexP.textContent = hexColor;
  return hexP;
}

function setRgbContainerProperties() {
  const rgbContainer = document.createElement("div");
  rgbContainer.className = "color-generator__rgb-container";
  return rgbContainer;
}

function setRgbCopyBtnProperties(rgbP) {
  const rgbCopyBtn = document.createElement("button");
  rgbCopyBtn.className = "color-generator__rgb-copy-btn";
  rgbCopyBtn.textContent = "Copy";
  addCopyBehavior(rgbCopyBtn, rgbP.textContent);
  return rgbCopyBtn;
}

function setRgbPProperties(r, g, b) {
  const rgbP = document.createElement("div");
  rgbP.className = "color-generator__color-RGB";
  rgbP.textContent = `rgb(${r}, ${g}, ${b})`;
  return rgbP;
}

function setColorItemProperties() {
  const colorItem = document.createElement("div");
  colorItem.className = "color-generator__color-item";
  return colorItem;
}

function appendElements(
  colorItem,
  colorSquare,
  hexContainer,
  hexP,
  hexCopyBtn,
  rgbContainer,
  rgbP,
  rgbCopyBtn
) {
  colorItem.appendChild(colorSquare);
  hexContainer.appendChild(hexP);
  hexContainer.appendChild(hexCopyBtn);
  rgbContainer.appendChild(rgbP);
  rgbContainer.appendChild(rgbCopyBtn);
  colorItem.appendChild(hexContainer);
  colorItem.appendChild(rgbContainer);
}

function createColorItem(r, g, b) {
  const hexColor = convertRgbToHex(r, g, b);
  const colorSquare = setColorSquareProperties(hexColor);
  const hexContainer = setHexContainerProperties();
  const hexCopyBtn = setHexCopyBtnProperties(hexColor);
  const hexP = setHexPProperties(hexColor);
  const rgbContainer = setRgbContainerProperties();
  const rgbP = setRgbPProperties(r, g, b);
  const rgbCopyBtn = setRgbCopyBtnProperties(rgbP);
  const colorItem = setColorItemProperties();

  appendElements(
    colorItem,
    colorSquare,
    hexContainer,
    hexP,
    hexCopyBtn,
    rgbContainer,
    rgbP,
    rgbCopyBtn
  );
  return colorItem;
}

function isValidNumber(numberOfColors) {
  return numberOfColors >= 1 && numberOfColors <= 50;
}

function clearColorsList(colorsListElement) {
  colorsListElement.innerHTML = "";
}

function createColors(numberOfColors, colorsListElement) {
  for (let i = 0; i < numberOfColors; i++) {
    const [r, g, b] = Array.from({ length: 3 }, () =>
      Math.floor(Math.random() * 256)
    );
    const colorItem = createColorItem(r, g, b);
    colorsListElement.appendChild(colorItem);
  }
}

function generateColor() {
  const colorsListElement = document.getElementById(
    "color-generator__colors-list"
  );
  const numberOfColors =
    parseInt(document.getElementById("num-colors").value, 10) || 1;
  if (!isValidNumber(numberOfColors)) {
    alert("Number Of Colors Out of range");
    return;
  }
  clearColorsList(colorsListElement);
  createColors(numberOfColors, colorsListElement);
}

document
  .getElementById("color-generator__generate-random-color-btn")
  .addEventListener("click", generateColor);
