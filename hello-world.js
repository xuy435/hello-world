// hello-world.js

const ITEMS = [
  {
    text: `Hi, I’m Yue Xu (徐玥).<br>
I’m a Communication Design major.<br>
My pronouns are she / her.<br>
I’m from China.`,
    bg: "image-1.JPG"
  },
  {
    text: `I was born and raised in Beijing,<br>
then moved to Singapore for elementary school.<br>
I completed my education there through Grade 12,<br>
and later came to Parsons for my undergraduate studies.<br>
Currently, my family lives in Zhejiang, China.`,
    bg: "image-2.jpg"
  },
  {
    text: `This is my dog Pupu 🐶<br>
She is an important part of my life and always makes me feel grounded.`,
    bg: "image-3.JPG"
  },
  {
    text: `I love watching sunrises and sunsets,<br>
trying out new recipes,<br>
collecting Hello Kitty,<br>
and doing flower arranging.`,
    bg: "image-4.jpg"
  },
  {
    text: `My favourite color is<br>
<a href="https://share.google/YJT6HijKdrHO796na" target="_blank" rel="noopener noreferrer">#AEEEF5</a>`,
    bg: null
  }
];

const container = document.getElementById("floating-texts");
const box = document.getElementById("main-box");

const modal = document.getElementById("modal");
const modalText = document.getElementById("modal-text");
const modalClose = document.getElementById("modal-close");

const COUNT = 25;
const paddingFromBox = 12;

let lastIndex = -1;

function getBoxRect() {
  const r = box.getBoundingClientRect();
  return {
    left: r.left - paddingFromBox,
    right: r.right + paddingFromBox,
    top: r.top - paddingFromBox,
    bottom: r.bottom + paddingFromBox
  };
}

function isInsideRect(x, y, rect) {
  return x > rect.left && x < rect.right && y > rect.top && y < rect.bottom;
}

function pickNextIndex() {
  let idx;
  do {
    idx = Math.floor(Math.random() * ITEMS.length);
  } while (ITEMS.length > 1 && idx === lastIndex);
  lastIndex = idx;
  return idx;
}

function showNextItem() {
  const item = ITEMS[pickNextIndex()];

  modalText.innerHTML = item.text;

  if (item.bg) {
    document.body.style.backgroundImage = `url("${item.bg}")`;
    document.body.style.backgroundColor = "#cfcfcf";
  } else {
    document.body.style.backgroundImage = "none";
    document.body.style.backgroundColor = "#AEEEF5";
  }

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function hideModal() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

function createFloatingNames() {
  container.innerHTML = "";
  const rect = getBoxRect();

  for (let i = 0; i < COUNT; i++) {
    let x, y, tries = 0;

    do {
      x = Math.random() * window.innerWidth;
      y = Math.random() * window.innerHeight;
      tries++;
      if (tries > 400) break;
    } while (isInsideRect(x, y, rect));

    const span = document.createElement("span");
    span.className = "floating-name";
    span.textContent = "Yue Xu";
    span.style.left = x + "px";
    span.style.top = y + "px";

    span.addEventListener("click", showNextItem);

    container.appendChild(span);
  }
}

modalClose.addEventListener("click", hideModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) hideModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideModal();
});

createFloatingNames();
window.addEventListener("resize", createFloatingNames);
