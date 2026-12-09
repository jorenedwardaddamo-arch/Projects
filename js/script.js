/* Site content: edit the projects here and every page updates. */
var projects = [
  {
    slug: "cultivation-template-outline",
    name: "Cultivation Template Outline",
    image: "images/proj-cultivation.jpg",
    description: "A list of possible ideas for a cultivation system.",
    cards: [
      { title: "Insect cultivation", icon: "cocoon-core", text: "The use of insect parasitism corresponding their life cycle to first four levels of qi cultivation." },
      { title: "Item awakening", icon: "book-eye", text: "Mixing concepts in the series Gachiakuta, Bleach zanpakutos, and soul awakening trope in manhwa for a unique power system." },
      { title: "Meme/Unique power", icon: "flame-mask", text: "Combining concept in Quirks, Nen, Stands, and similar power systems to create a versatile power system." }
    ]
  },
  {
    slug: "rune-coding",
    name: "Rune Coding",
    image: "images/proj-runes.jpg",
    description: "Creating a visual representation of certain coding languages in runic format, similar to the Minecraft mod Hex Casting.",
    runeDemo: true
  },
  {
    slug: "anomalies-and-cats",
    name: "Anomalies & Cats",
    image: "images/proj-cats.jpg",
    description: "An SCP-themed card game where cats with simple arts battle against and with various anomalous objects, domains, and creatures.",
    cards: [
      { title: "Cats", icon: "cat-mask" },
      { title: "Anomalies", icon: "tentacle-eye" },
      { title: "Items", icon: "bead-flashlight" },
      { title: "Events", icon: "storm" },
      { title: "Domains", icon: "mountain-river" }
    ]
  }
];

var runeSampleCode = [
  "function ignite(target) {",
  "  const mana = 3;",
  "  if (target.cold) {",
  '    return cast("fire", mana);',
  "  }",
  "  return rest();",
  "}"
];

var runeMap = {
  a: "ᚨ", b: "ᛒ", c: "ᚲ", d: "ᛞ", e: "ᛖ", f: "ᚠ", g: "ᚷ", h: "ᚺ", i: "ᛁ",
  j: "ᛃ", k: "ᚴ", l: "ᛚ", m: "ᛗ", n: "ᚾ", o: "ᛟ", p: "ᛈ", q: "ᛩ", r: "ᚱ",
  s: "ᛊ", t: "ᛏ", u: "ᚢ", v: "ᚡ", w: "ᚹ", x: "ᛪ", y: "ᛇ", z: "ᛉ"
};

/* Letters become runes; symbols, digits and spacing stay as they are. */
function toRunes(code) {
  return Array.from(code, function (ch) { return runeMap[ch.toLowerCase()] || ch; }).join("");
}

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* Small line-art emblems shown beside the sub-card titles. */
var SOFT = 'fill="currentColor" fill-opacity="0.18"';
var SOLID = 'fill="currentColor" stroke="none"';
var BG = 'fill="var(--background)"';
var beads = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
  var a = (i / 8) * Math.PI * 2;
  return { x: 16 + Math.cos(a) * 9, y: 19 + Math.sin(a) * 4.6 };
});
var emblems = {
  "cocoon-core":
    '<g style="color:#fbbf24"><circle cx="16" cy="16" r="13" ' + SOFT + '/><circle cx="16" cy="16" r="10" stroke-dasharray="1.5 2.5"/></g>' +
    '<g transform="rotate(20 16 16)"><ellipse cx="16" cy="16" rx="4.2" ry="7.5" fill="currentColor" fill-opacity="0.45"/>' +
    '<path d="M12.4 12.5q3.6 2 7.2 0M11.8 16q4.2 2 8.4 0M12.4 19.5q3.6 2 7.2 0"/></g>',
  "book-eye":
    '<path d="M16 9C12 6 6 6 3 8v17c3-2 9-2 13 1 4-3 10-3 13-1V8c-3-2-9-2-13 1Z" ' + SOFT + '/>' +
    '<path d="M16 9v4M16 21v5"/><path d="M8.5 17q7.5-8 15 0-7.5 8-15 0Z" ' + BG + '/>' +
    '<circle cx="16" cy="17" r="2.4" ' + SOLID + '/>',
  "flame-mask":
    '<path d="M10 9Q17 2 26 8q4 7 1.5 20M22.5 11q3 8 1 17"/>' +
    '<path d="M10 9h13v8a6.5 8 0 0 1-13 0Z" ' + BG + '/><path d="M10 9h13v8a6.5 8 0 0 1-13 0Z" ' + SOFT + '/>' +
    '<path d="M12.2 14.5q1.6-2 3.2 0M17.6 14.5q1.6-2 3.2 0M13 19q3.5 3.5 7 0"/>' +
    '<path d="M6.5 29c-5-4-1.5-8-1.5-13 2 1.5 3 3 3 5 1-2 1-4 0.5-6 4 3 6 8 2.5 14Z" fill="currentColor" fill-opacity="0.5"/>',
  "cat-mask":
    '<path d="M5 4l6 6.5q5-1.8 10 0L27 4v13q0 9-11 11Q5 26 5 17Z" ' + SOFT + '/>' +
    '<path d="M9 16q3-3 5.5 1-3 1.5-5.5-1ZM23 16q-3-3-5.5 1 3 1.5 5.5-1Z" ' + SOLID + '/>' +
    '<path d="M14.8 21h2.4L16 22.6ZM16 22.6v1.8M2.5 19.5l5 1M2.5 23.5l5-1M29.5 19.5l-5 1M29.5 23.5l-5-1"/>',
  "tentacle-eye":
    [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) {
      return '<path transform="rotate(' + a + ' 16 16)" d="M16 8.5C13.5 6.5 18.5 4.5 16 1.5"/>';
    }).join("") +
    '<path d="M8.5 16q7.5-7 15 0-7.5 7-15 0Z" ' + SOFT + '/><circle cx="16" cy="16" r="2.4" ' + SOLID + '/>',
  "bead-flashlight":
    '<g transform="rotate(35 16 16)"><path d="M9.5 3h13l-2.5 7h-8Z" ' + SOFT + '/>' +
    '<rect x="12" y="10" width="8" height="19" rx="1.5"/><path d="M14.5 14h3"/>' +
    '<ellipse cx="16" cy="19" rx="9" ry="4.6" stroke-width="0.8"/>' +
    beads.map(function (b) { return '<circle cx="' + b.x + '" cy="' + b.y + '" r="1.5" ' + BG + '/>'; }).join("") +
    beads.map(function (b) { return '<circle cx="' + b.x + '" cy="' + b.y + '" r="1.5" fill="currentColor" fill-opacity="0.6" stroke-width="1"/>'; }).join("") +
    '</g>',
  "storm":
    '<path d="M9 18a5 5 0 0 1 1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9Z" ' + SOFT + '/>' +
    '<path d="M17.5 15l-5 7h4l-2 7.5 7-9.5h-4l2.5-5Z" fill="currentColor" stroke-width="1"/>' +
    '<path d="M8 22l-1.5 3M25 22l-1.5 3"/>',
  "mountain-river":
    '<path d="M2 20L11 5l5 8 4-5 10 12Z" ' + SOFT + '/><path d="M8.6 9l2.4 2 2.3-2.2"/>' +
    '<path d="M3 24.5q3.25-3 6.5 0t6.5 0 6.5 0 6.5 0M6 29q3.25-3 6.5 0t6.5 0 6.5 0"/>'
};

function emblem(name) {
  return '<svg class="emblem" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
    (emblems[name] || "") + "</svg>";
}

function projectLink(p) {
  return "projects.html?c=" + encodeURIComponent(p.slug);
}

/* Home: three featured project cards with arrows. */
(function () {
  var holder = document.getElementById("carousel-cards");
  if (!holder) return;
  var track = document.createElement("div");
  track.className = "carousel-track";
  holder.appendChild(track);
  track.innerHTML = [0, 1, 2].map(function () {
    return projects.map(function (p) {
      return '<a class="project-card" href="' + projectLink(p) + '">' +
        "<h3>" + esc(p.name) + "</h3>" +
        '<div class="frame"><img src="' + p.image + '" alt="' + esc(p.name) + '" width="1200" height="900" loading="lazy"></div>' +
        "<p>" + esc(p.description) + "</p></a>";
    }).join("");
  }).join("");
  var index = projects.length;
  var busy = false;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  function position(animate) {
    track.style.transition = animate && !reduced.matches ? "" : "none";
    var step = track.firstElementChild.getBoundingClientRect().width + 24;
    track.style.transform = "translateX(" + (-index * step) + "px)";
  }
  function move(delta) {
    if (busy) return;
    busy = true;
    index += delta;
    position(true);
    window.setTimeout(function () {
      index = projects.length + ((index % projects.length) + projects.length) % projects.length;
      position(false);
      busy = false;
    }, reduced.matches ? 0 : 670);
  }
  document.getElementById("carousel-prev").addEventListener("click", function () { move(1); });
  document.getElementById("carousel-next").addEventListener("click", function () { move(-1); });
  window.addEventListener("resize", function () { position(false); });
  position(false);
})();

/* Projects: the chosen project is kept in the address (projects.html?c=<slug>). */
(function () {
  var tabs = document.getElementById("project-tabs");
  var showcase = document.getElementById("showcase");
  if (!tabs || !showcase) return;
  var slug = new URLSearchParams(window.location.search).get("c");
  var selected = projects.filter(function (p) { return p.slug === slug; })[0] || projects[0];

  tabs.innerHTML = projects.map(function (p) {
    return '<a class="project-tab' + (p === selected ? " active" : "") + '" href="' + projectLink(p) + '">' +
      '<img src="' + p.image + '" alt="" width="1200" height="900"><span>' + esc(p.name) + "</span></a>";
  }).join("");

  var html = '<div class="showcase-top"><img src="' + selected.image + '" alt="' + esc(selected.name) + '" width="1200" height="900">' +
    "<div><h2>" + esc(selected.name) + "</h2><p>" + esc(selected.description) + "</p></div></div>";

  if (selected.cards) {
    html += '<div class="sub-cards' + (selected.cards.length > 3 ? " many" : "") + '">' +
      selected.cards.map(function (card) {
        return '<div class="sub-card"><div class="sub-card-head">' + emblem(card.icon) + "<h3>" + esc(card.title) + "</h3></div>" +
          (card.text ? "<p>" + esc(card.text) + "</p>" : "") + "</div>";
      }).join("") + "</div>";
  }

  if (selected.runeDemo) {
    html += '<div class="rune-demo">' +
      '<div class="rune-panel runes"><h3>Runetext</h3><pre>' + esc(runeSampleCode.map(toRunes).join("\n")) + "</pre></div>" +
      '<div class="rune-panel"><h3>JavaScript</h3><pre>' + esc(runeSampleCode.join("\n")) + "</pre></div></div>";
  }
  showcase.innerHTML = html;
})();

/* Contacts: shows a thank-you note. The message is not sent or stored anywhere. */
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.hidden = true;
    document.getElementById("contact-thanks").hidden = false;
  });
})();
