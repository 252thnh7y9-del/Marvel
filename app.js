/* ============================================================
   MCU WATCHLIST — rendering + persistence
   ============================================================ */

(function () {
  "use strict";

  var STORAGE_KEY = "mcu-watchlist:v1";
  var BURSTS = ["POW!", "BAM!", "SNIKT!", "KAPOW!", "THWIP!", "BOOM!", "WHAM!", "ZAP!", "SMASH!"];

  var STATUSES = [
    { at: 0,   text: "Origin story. Let's get moving." },
    { at: 1,   text: "Suited up. The journey begins." },
    { at: 25,  text: "Sidekick tier. Keep going, rookie." },
    { at: 50,  text: "Halfway. You're an Avenger now." },
    { at: 75,  text: "Endgame territory. Almost there." },
    { at: 99,  text: "One left. Assemble!" },
    { at: 100, text: "Completionist! You are Marvel's mightiest." }
  ];

  /* Icons are drawn as strokes so they stay crisp at badge size. */
  var ICON_SHAPES = {
    film: '<path d="M6 3.5l14 8.5-14 8.5z"/>',
    series: '<rect x="2.6" y="8.4" width="18.8" height="12" rx="1.6"/><path d="M7 2.6L12 7.4l5-4.8"/>',
    animated: '<path d="M12 2.4l2.2 7.4 7.4 2.2-7.4 2.2-2.2 7.4-2.2-7.4L2.4 12l7.4-2.2z"/>',
    special: '<path d="M12 2.4l3 6.2 6.8.9-4.9 4.7 1.2 6.8L12 17.8l-6.1 3.2 1.2-6.8-4.9-4.7 6.8-.9z"/>',
    short: '<path d="M14 2.4L4.2 14.6h5.9l-1 7L19.8 9.4h-6z"/>'
  };

  function iconFor(type) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" ' +
      'stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">' +
      (ICON_SHAPES[type] || ICON_SHAPES.film) + '</svg>';
  }

  var els = {
    phases: document.getElementById("phases"),
    watched: document.getElementById("watched-count"),
    total: document.getElementById("total-count"),
    meter: document.getElementById("meter"),
    meterFill: document.getElementById("meter-fill"),
    meterLabel: document.getElementById("meter-label"),
    reset: document.getElementById("reset-btn"),
    toast: document.getElementById("toast"),
    note: document.getElementById("ratings-note"),
    legend: document.getElementById("legend")
  };

  /* ---------- storage (fails soft if unavailable) ---------- */

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (err) {
      return {};
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* private mode / storage blocked — the page still works for this session */
    }
  }

  var state = loadState();

  /* ---------- helpers ---------- */

  function idFor(item) {
    // `key` disambiguates entries that share one IMDb id, e.g. two seasons.
    return item.key || item.imdb || ("search:" + item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  }

  function imdbUrl(item) {
    return item.imdb
      ? "https://www.imdb.com/title/" + item.imdb + "/"
      : "https://www.imdb.com/find/?q=" + encodeURIComponent(item.search || item.title);
  }

  function fullTitle(item) {
    return item.season ? item.title + ": " + item.season : item.title;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function badge(type) {
    var node = el("span", "type-badge");
    node.innerHTML = iconFor(type);
    node.title = TYPE_LABELS[type] || type;
    return node;
  }

  /* ---------- legend ---------- */

  Object.keys(TYPE_LABELS).forEach(function (type) {
    var item = el("span", "legend-item");
    item.dataset.type = type;
    item.appendChild(badge(type));
    item.appendChild(el("span", null, TYPE_LABELS[type]));
    els.legend.appendChild(item);
  });

  /* ---------- build the page ---------- */

  var allItems = [];
  var lastSaga = null;

  MCU.forEach(function (phase, phaseIndex) {
    if (phase.saga !== lastSaga) {
      els.phases.appendChild(el("p", "saga-divider", phase.saga));
      lastSaga = phase.saga;
    }

    var section = el("section", "phase");
    section.id = phase.phase.toLowerCase().replace(/\s+/g, "-");
    section.dataset.phaseIndex = String(phaseIndex);

    var head = el("div", "phase-head");
    head.appendChild(el("h2", "phase-title", phase.phase));
    head.appendChild(el("span", "phase-tagline", phase.tagline));
    head.appendChild(el("span", "phase-count", "0 / " + phase.movies.length));
    section.appendChild(head);

    var list = el("ul", "movie-grid");

    phase.movies.forEach(function (item, i) {
      var id = idFor(item);
      allItems.push(id);

      var card = el("li", "movie");
      card.dataset.id = id;
      card.dataset.type = item.type;

      var label = el("label", "movie-label");

      var input = document.createElement("input");
      input.type = "checkbox";
      input.checked = state[id] === true;
      input.dataset.id = id;
      label.appendChild(input);
      label.appendChild(el("span", "box"));

      var body = el("div", "movie-body");

      var kicker = el("p", "movie-index");
      kicker.appendChild(el("span", "movie-num", "#" + (i + 1)));
      kicker.appendChild(badge(item.type));
      kicker.appendChild(el("span", "movie-type", TYPE_LABELS[item.type] || item.type));
      body.appendChild(kicker);

      body.appendChild(el("h3", "movie-title", fullTitle(item)));

      var meta = el("div", "movie-meta");
      meta.appendChild(el("span", "tag tag-year", item.year));

      if (typeof item.rating === "number") {
        var rating = el("span", "tag tag-rating");
        rating.appendChild(el("span", "star", "★"));
        rating.appendChild(el("span", null, item.rating.toFixed(1)));
        rating.appendChild(el("span", "out", "/10"));
        rating.title = "IMDb audience rating";
        meta.appendChild(rating);
      } else if (item.upcoming) {
        meta.appendChild(el("span", "tag tag-rating tag-tba", "Not yet released"));
      }
      // Released titles with no verified rating simply show no rating chip;
      // the IMDb link carries the live number.

      body.appendChild(meta);
      label.appendChild(body);
      card.appendChild(label);

      // The IMDb link sits outside the label so clicking it doesn't tick the box.
      var link = el("a", "imdb-link", "IMDb ↗");
      link.href = imdbUrl(item);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", "View " + fullTitle(item) + " (" + item.year + ") on IMDb");
      meta.appendChild(link);

      card.appendChild(el("span", "stamp", "WATCHED"));
      list.appendChild(card);
    });

    section.appendChild(list);
    els.phases.appendChild(section);
  });

  els.total.textContent = String(allItems.length);
  els.note.textContent = RATINGS_SNAPSHOT + ". Ratings shift over time — tap through to IMDb for the live number.";

  /* ---------- state -> UI ---------- */

  function statusFor(pct) {
    var text = STATUSES[0].text;
    STATUSES.forEach(function (s) {
      if (pct >= s.at) text = s.text;
    });
    return text;
  }

  function render() {
    var watched = 0;

    document.querySelectorAll(".movie").forEach(function (card) {
      var on = state[card.dataset.id] === true;
      card.classList.toggle("is-watched", on);
      card.querySelector("input").checked = on;
      if (on) watched++;
    });

    document.querySelectorAll(".phase").forEach(function (section) {
      var phase = MCU[Number(section.dataset.phaseIndex)];
      var done = phase.movies.filter(function (m) { return state[idFor(m)] === true; }).length;
      section.querySelector(".phase-count").textContent = done + " / " + phase.movies.length;
      section.classList.toggle("is-complete", done === phase.movies.length);
    });

    var pct = allItems.length ? Math.round((watched / allItems.length) * 100) : 0;
    els.watched.textContent = String(watched);
    els.meterFill.style.width = pct + "%";
    els.meter.setAttribute("aria-valuenow", String(pct));
    els.meter.setAttribute("aria-valuetext", watched + " of " + allItems.length + " titles watched");
    els.meterLabel.textContent = statusFor(pct) + "  •  " + pct + "%";

    applyFilter();
  }

  /* ---------- interactions ---------- */

  var toastTimer;
  function toast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-up");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      els.toast.classList.remove("is-up");
    }, 2600);
  }

  function popBurst(target) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var rect = target.getBoundingClientRect();
    var node = el("span", "burst", BURSTS[Math.floor(Math.random() * BURSTS.length)]);
    node.style.left = (rect.left + rect.width / 2) + "px";
    node.style.top = (rect.top + rect.height / 2) + "px";
    document.body.appendChild(node);
    window.setTimeout(function () { node.remove(); }, 750);
  }

  els.phases.addEventListener("change", function (event) {
    var input = event.target;
    if (!input.matches('.movie-label input[type="checkbox"]')) return;

    var wasComplete = allItems.every(function (id) { return state[id] === true; });

    if (input.checked) {
      state[input.dataset.id] = true;
      popBurst(input.parentElement.querySelector(".box"));
    } else {
      delete state[input.dataset.id];
    }

    saveState(state);
    render();

    var nowComplete = allItems.every(function (id) { return state[id] === true; });
    if (nowComplete && !wasComplete) toast("THE WHOLE SAGA. YOU DID IT!");
  });

  els.reset.addEventListener("click", function () {
    var watched = Object.keys(state).length;
    if (watched === 0) {
      toast("Nothing to reset — your slate is clean.");
      return;
    }
    if (!window.confirm("Clear all " + watched + " watched titles? This can't be undone.")) return;
    state = {};
    saveState(state);
    render();
    toast("Timeline reset. Back to square one.");
  });

  /* ---------- filters ---------- */

  var filter = "all";
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));

  function matchesFilter(card) {
    if (filter === "all") return true;
    if (filter === "watched") return card.classList.contains("is-watched");
    if (filter === "unwatched") return !card.classList.contains("is-watched");
    if (filter === "films") return card.dataset.type === "film";
    if (filter === "tv") return card.dataset.type !== "film";
    return true;
  }

  function applyFilter() {
    document.querySelectorAll(".movie").forEach(function (card) {
      card.classList.toggle("is-hidden", !matchesFilter(card));
    });

    document.querySelectorAll(".phase").forEach(function (section) {
      var visible = section.querySelectorAll(".movie:not(.is-hidden)").length;
      section.style.display = visible === 0 && filter !== "all" ? "none" : "";
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      filter = chip.dataset.filter;
      chips.forEach(function (other) {
        var active = other === chip;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      applyFilter();
    });
  });

  /* keep multiple tabs in sync */
  window.addEventListener("storage", function (event) {
    if (event.key !== STORAGE_KEY) return;
    state = loadState();
    render();
  });

  render();
})();
