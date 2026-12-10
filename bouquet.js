
const bouquet = document.getElementById("bouquet");
const button = document.getElementById("revealButton");
const message = document.getElementById("message");

const flowers = [
"                 ✦",
"          .  🌷  .",
"       🌷   ✿   🌷",
"     ✿   🌷   ✿   🌷",
"        🌷   ✿   🌷",
"     ✿    🌷   ✿",
"       \\   |   /",
"        \\  |  /",
"     🌿  \\ | /  🌿",
"          \\|/",
"           |",
"       🌿  |  🌿",
"           |",
"          /|\\",
"         / | \\",
"        /  |  \\",
"       /   |   \\",
"      /    |    \\",
"     /     |     \\",
"          ♡"
];

bouquet.innerHTML = flowers.map(line =>
  line
    .replaceAll("🌷", '<span class="tulip">🌷</span>')
    .replaceAll("✿", '<span class="lily">✿</span>')
    .replaceAll("🌿", '<span class="leaf">❧</span>')
    .replaceAll("♡", '<span class="tulip">♡</span>')
).join("\n");

button.addEventListener("click", () => {
  message.hidden = !message.hidden;
  button.textContent = message.hidden
    ? "open your bouquet"
    : "close your bouquet";
});
