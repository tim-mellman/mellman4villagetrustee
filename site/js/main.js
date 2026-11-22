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
})();
