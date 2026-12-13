(function () {
  var data = window.SITE_DATA || {};

  // ----- Menu toggle (mobile) -----
  var toggle = document.querySelector(".menu-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
      links.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  // ----- Back-to-shortcuts arrow -----
  // Appears once someone has used the section buttons in the hero, whenever
  // those buttons are scrolled out of view; tapping it scrolls back to them.
  var shortcuts = document.getElementById("section-links");
  var backArrow = document.querySelector(".to-shortcuts");
  if (shortcuts && backArrow && "IntersectionObserver" in window) {
    var usedShortcuts = false;
    var shortcutsInView = true;
    var updateArrow = function () {
      backArrow.classList.toggle("is-visible", usedShortcuts && !shortcutsInView);
    };
    new IntersectionObserver(function (entries) {
      shortcutsInView = entries[0].isIntersecting;
      updateArrow();
    }).observe(shortcuts);
    shortcuts.addEventListener("click", function (e) {
      if (e.target.closest("a")) { usedShortcuts = true; updateArrow(); }
    });
  }

  // ----- Form links -----
  var forms = data.forms || {};
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var url = forms[a.getAttribute("data-link")];
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    }
  });

  // ----- Endorsements -----
  function el(tag, text) {
    var node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }

  var leaders = data.leaders || [];
  var leadersList = document.getElementById("leaders-list");
  if (leadersList) {
    if (leaders.length === 0) {
      leadersList.appendChild(el("li", "Coming soon.")).className = "empty";
    }
    leaders.forEach(function (p) {
      var li = el("li");
      li.appendChild(el("strong", p.name));
      if (p.role) li.appendChild(el("span", p.role));
      leadersList.appendChild(li);
    });
  }

  // Sort key is the last name, keeping prefixes like "St", "Van" or "De" with it,
  // so "Joyce St. Clair" sorts under S rather than C.
  var PREFIXES = ["st", "st.", "saint", "van", "von", "de", "del", "della", "der", "di", "da", "du", "la", "le", "mac"];
  var lastWord = function (name) {
    var words = name.trim().toLowerCase().split(/\s+/);
    var i = words.length - 1;
    while (i > 1 && PREFIXES.indexOf(words[i - 1]) !== -1) i--;
    return words.slice(i).join(" ");
  };
  var neighbors = (data.neighbors || []).slice().sort(function (a, b) {
    return lastWord(a).localeCompare(lastWord(b), undefined, { numeric: true }) || a.localeCompare(b);
  });
  // "Supported by over 90 neighbors, including N elected officials and community
  // leaders": appears on its own once the total passes 90, rounded down to the
  // nearest 10 ("over 90" at 91-100, "over 100" at 101-110, ...), so it never
  // needs editing by hand.
  var support = document.getElementById("support-count");
  var total = leaders.length + neighbors.length;
  if (support && total > 90) {
    var shown = Math.floor((total - 1) / 10) * 10;
    support.textContent = "Supported by over " + shown + " neighbors, including " +
      leaders.length + " elected officials and community leaders.";
    support.hidden = false;
  }

  var list = document.getElementById("neighbors-list");

  if (list) {
    if (neighbors.length === 0) {
      var empty = el("li", "Be one of the first to add your name.");
      empty.className = "empty";
      list.appendChild(empty);
      list.classList.add("is-empty");
    }
    neighbors.forEach(function (name) {
      list.appendChild(el("li", name));
    });
  }

  // ----- Visitor counts (GoatCounter) -----
  // Counts page views on the live site only (not deploy previews or local copies),
  // plus clicks on the "Endorse Nate / Request a yard sign" buttons. No cookies,
  // nothing personal stored. The counting script is a copy kept in js/count.js, and
  // the counts go to the dashboard at https://mellman4villagetrustee.goatcounter.com
  // (netlify.toml's security header allows sending them there and nowhere else).
  if (location.hostname === "mellman4villagetrustee.com") {
    document.querySelectorAll('[data-link="support"]').forEach(function (a) {
      a.setAttribute("data-goatcounter-click", "endorse-button");
      a.setAttribute("data-goatcounter-title", "Endorse Nate / Request a yard sign");
    });
    var counter = document.createElement("script");
    counter.async = true;
    counter.src = "js/count.js";
    counter.setAttribute("data-goatcounter", "https://mellman4villagetrustee.goatcounter.com/count");
    document.body.appendChild(counter);
  }
})();
