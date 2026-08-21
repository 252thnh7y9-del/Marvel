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
    { at: 99,  text: "One movie left. Assemble!" },
    { at: 100, text: "Completionist! You are Marvel's mightiest." }
  ];

  var els = {
    phases: document.getElementById("phases"),
    watched: document.getElementById("watched-count"),
    total: document.getElementById("total-count"),
    meter: document.getElementById("meter"),
    meterFill: document.getElementById("meter-fill"),
    meterLabel: document.getElementById("meter-label"),
    reset: document.getElementById("reset-btn"),
    toast: document.getElementById("toast"),
    note: document.getElementById("ratings-note")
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

  function idFor(movie) {
    return movie.imdb || ("search:" + movie.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  }

  function imdbUrl(movie) {
    return movie.imdb
      ? "https://www.imdb.com/title/" + movie.imdb + "/"
      : "https://www.imdb.com/find/?q=" + encodeURIComponent(movie.search || movie.title);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /* ---------- build the page ---------- */

  var allMovies = [];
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

    var count = el("span", "phase-count", "0 / " + phase.movies.length);
    head.appendChild(count);
    section.appendChild(head);

    var list = el("ul", "movie-grid");

    phase.movies.forEach(function (movie, i) {
      var id = idFor(movie);
      allMovies.push(id);

      var item = el("li", "movie");
      item.dataset.id = id;

      var label = el("label", "movie-label");

      var input = document.createElement("input");
      input.type = "checkbox";
      input.checked = state[id] === true;
      input.dataset.id = id;
      label.appendChild(input);
      label.appendChild(el("span", "box"));

      var body = el("div", "movie-body");
      body.appendChild(el("p", "movie-index", "#" + (i + 1)));
      body.appendChild(el("h3", "movie-title", movie.title));

      var meta = el("div", "movie-meta");
      meta.appendChild(el("span", "tag tag-year", movie.year));

      if (typeof movie.rating === "number") {
        var rating = el("span", "tag tag-rating");
        rating.appendChild(el("span", "star", "★"));
        rating.appendChild(el("span", null, movie.rating.toFixed(1)));
        rating.appendChild(el("span", "out", "/10"));
        rating.title = "IMDb audience rating";
        meta.appendChild(rating);
      } else {
        meta.appendChild(el("span", "tag tag-rating tag-tba", "Not yet rated"));
      }

      body.appendChild(meta);
      label.appendChild(body);
      item.appendChild(label);

      // IMDb link lives outside the label so clicking it doesn't toggle the box.
      var link = el("a", "imdb-link", "IMDb ↗");
      link.href = imdbUrl(movie);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", "View " + movie.title + " (" + movie.year + ") on IMDb");
      meta.appendChild(link);

      item.appendChild(el("span", "stamp", "WATCHED"));
      list.appendChild(item);
    });

    section.appendChild(list);
    els.phases.appendChild(section);
  });

  els.total.textContent = String(allMovies.length);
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

    document.querySelectorAll(".movie").forEach(function (item) {
      var on = state[item.dataset.id] === true;
      item.classList.toggle("is-watched", on);
      item.querySelector("input").checked = on;
      if (on) watched++;
    });

    document.querySelectorAll(".phase").forEach(function (section) {
      var phase = MCU[Number(section.dataset.phaseIndex)];
      var done = phase.movies.filter(function (m) { return state[idFor(m)] === true; }).length;
      section.querySelector(".phase-count").textContent = done + " / " + phase.movies.length;
      section.classList.toggle("is-complete", done === phase.movies.length);
    });

    var pct = allMovies.length ? Math.round((watched / allMovies.length) * 100) : 0;
    els.watched.textContent = String(watched);
    els.meterFill.style.width = pct + "%";
    els.meter.setAttribute("aria-valuenow", String(pct));
    els.meter.setAttribute("aria-valuetext", watched + " of " + allMovies.length + " movies watched");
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

    var wasComplete = allMovies.every(function (id) { return state[id] === true; });

    if (input.checked) {
      state[input.dataset.id] = true;
      popBurst(input.parentElement.querySelector(".box"));
    } else {
      delete state[input.dataset.id];
    }

    saveState(state);
    render();

    var nowComplete = allMovies.every(function (id) { return state[id] === true; });
    if (nowComplete && !wasComplete) toast("THE WHOLE SAGA. YOU DID IT!");
  });

  els.reset.addEventListener("click", function () {
    var watched = Object.keys(state).length;
    if (watched === 0) {
      toast("Nothing to reset — your slate is clean.");
      return;
    }
    if (!window.confirm("Clear all " + watched + " watched movies? This can't be undone.")) return;
    state = {};
    saveState(state);
    render();
    toast("Timeline reset. Back to square one.");
  });

  /* ---------- filters ---------- */

  var filter = "all";
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));

  function applyFilter() {
    document.querySelectorAll(".movie").forEach(function (item) {
      var on = item.classList.contains("is-watched");
      var hide = (filter === "watched" && !on) || (filter === "unwatched" && on);
      item.classList.toggle("is-hidden", hide);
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
