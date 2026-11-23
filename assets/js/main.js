/* Логика сайта: шапка, отсчёт, снежинки, фильтры, «Беру на себя». */
(function () {
  "use strict";

  var STORAGE_KEY = "wishlist-2027-claimed";

  /* ---------- Хранилище выбранного ---------- */

  function loadClaimed() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch (e) {
      return new Set();
    }
  }

  function saveClaimed(claimed) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(claimed)));
    } catch (e) {
      /* приватный режим — просто не сохраняем */
    }
  }

  var claimed = loadClaimed();

  /* ---------- Шапка ---------- */

  function renderHero() {
    document.getElementById("owner-name").textContent = CONFIG.ownerName;
    document.getElementById("love-message").textContent = CONFIG.loveMessage;
    document.title = "Список чудес для " + CONFIG.ownerName + " 🎄";
  }

  /* ---------- Отсчёт до Нового года ---------- */

  function startCountdown() {
    var target = new Date(CONFIG.newYearDate).getTime();
    var elDays = document.getElementById("cd-days");
    var elHours = document.getElementById("cd-hours");
    var elMins = document.getElementById("cd-mins");
    var elSecs = document.getElementById("cd-secs");

    function pad(n) { return String(n).padStart(2, "0"); }

    function tick() {
      var diff = target - Date.now();
      if (diff <= 0) {
        elDays.textContent = "🎉";
        elHours.textContent = "С";
        elMins.textContent = "Н";
        elSecs.textContent = "!";
        return; // Новый год наступил — останавливаемся
      }
      var s = Math.floor(diff / 1000);
      elDays.textContent = Math.floor(s / 86400);
      elHours.textContent = pad(Math.floor(s / 3600) % 24);
      elMins.textContent = pad(Math.floor(s / 60) % 60);
      elSecs.textContent = pad(s % 60);
      setTimeout(tick, 1000);
    }
    tick();
  }

  /* ---------- Снежинки ---------- */

  function makeSnow() {
    var box = document.getElementById("snow");
    var SYMBOLS = ["❄", "❅", "❆", "✦", "✧"];
    var COUNT = window.innerWidth < 600 ? 30 : 55;
    for (var i = 0; i < COUNT; i++) {
      var flake = document.createElement("span");
      flake.className = "flake";
      flake.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      flake.style.left = (Math.random() * 100) + "vw";
      flake.style.fontSize = (8 + Math.random() * 14) + "px";
      flake.style.opacity = (0.3 + Math.random() * 0.6).toFixed(2);
      flake.style.animationDuration = (7 + Math.random() * 10) + "s";
      flake.style.animationDelay = (-Math.random() * 15) + "s";
      box.appendChild(flake);
    }
  }

  /* ---------- Фильтр категорий ---------- */

  var activeFilter = "all";

  function renderChips() {
    var nav = document.getElementById("chips");
    nav.innerHTML = "";

    /* Показываем только категории, в которых есть подарки */
    var used = {};
    CONFIG.gifts.forEach(function (g) { used[g.category] = true; });
    var cats = CONFIG.categories.filter(function (c) { return used[c.id]; });

    var all = ["all"].concat(cats.map(function (c) { return c.id; }));
    var labels = { all: "Все" };
    cats.forEach(function (c) { labels[c.id] = c.label; });

    all.forEach(function (id) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (id === activeFilter ? " chip--active" : "");
      btn.textContent = labels[id];
      btn.setAttribute("aria-pressed", String(id === activeFilter));
      btn.addEventListener("click", function () {
        activeFilter = id;
        renderChips();
        renderGrid();
      });
      nav.appendChild(btn);
    });
  }

  /* ---------- Конфетти при выборе ---------- */

  function confetti(anchor) {
    var rect = anchor.getBoundingClientRect();
    var colors = ["#e05561", "#57b877", "#e8b64c", "#6aa6e8", "#ffffff"];
    for (var i = 0; i < 26; i++) {
      var p = document.createElement("span");
      p.className = "confetti-piece";
      p.style.left = (rect.left + rect.width / 2) + "px";
      p.style.top = (rect.top + rect.height / 2) + "px";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dx", Math.round(Math.random() * 180 - 90) + "px");
      p.style.setProperty("--dy", Math.round(50 + Math.random() * 110) + "px");
      p.style.setProperty("--rot", Math.round(Math.random() * 720 - 360) + "deg");
      p.style.animationDelay = (Math.random() * 0.1).toFixed(2) + "s";
      document.body.appendChild(p);
      (function (el) {
        setTimeout(function () { el.remove(); }, 1400);
      })(p);
    }
  }

  /* ---------- Счётчик выбранного ---------- */

  function updatePickStatus() {
    var el = document.getElementById("pick-status");
    var total = CONFIG.gifts.length;
    var n = claimed.size;
    if (n === 0) {
      el.textContent = "Выбирай — можно несколько 🎁";
    } else if (n < total) {
      el.textContent = "Выбрано " + n + " из " + total + " 🎁";
    } else {
      el.textContent = "Ты выбрала всё! Лучший Новый год обеспечен 🎄";
    }
  }

  /* ---------- Карточки ---------- */

  function cardElement(gift) {
    var isClaimed = claimed.has(gift.id);

    var card = document.createElement("article");
    card.className = "card" + (isClaimed ? " card--claimed" : "");

    var html =
      (isClaimed ? '<div class="card__ribbon">Выбрано ❤️</div>' : "") +
      (gift.img
        ? '<img class="card__img" src="' + gift.img + '" alt="" loading="lazy">'
        : "") +
      '<div class="card__emoji" aria-hidden="true">' + gift.emoji + "</div>" +
      '<h2 class="card__title">' + gift.title + "</h2>" +
      '<p class="card__why">' + gift.why + "</p>";

    if (gift.link) {
      html += '<a class="card__link" href="' + gift.link +
              '" target="_blank" rel="noopener noreferrer">посмотреть товар ↗</a>';
    }

    html += '<button type="button" class="card__btn"' +
            (isClaimed ? ' aria-pressed="true"' : "") + ">" +
            (isClaimed ? "Передумать" : "Беру на себя! 🎁") + "</button>";

    card.innerHTML = html;

    /* Фото есть, но не загрузилось (нет интернета) — показываем эмодзи */
    var img = card.querySelector(".card__img");
    var emojiBox = card.querySelector(".card__emoji");
    if (img) {
      emojiBox.style.display = "none";
      img.addEventListener("error", function () {
        img.remove();
        emojiBox.style.display = "";
      });
    }

    card.querySelector(".card__btn").addEventListener("click", function () {
      if (claimed.has(gift.id)) {
        claimed.delete(gift.id);
      } else {
        claimed.add(gift.id);
        confetti(this);
      }
      saveClaimed(claimed);
      renderGrid();
    });

    return card;
  }

  function renderGrid() {
    var grid = document.getElementById("grid");
    grid.innerHTML = "";

    var gifts = CONFIG.gifts.filter(function (g) {
      return activeFilter === "all" || g.category === activeFilter;
    });

    gifts.forEach(function (g, i) {
      var card = cardElement(g);
      card.style.animationDelay = i * 70 + "ms";
      grid.appendChild(card);
    });

    document.getElementById("empty").hidden = gifts.length > 0;
    updatePickStatus();
  }

  /* ---------- Сброс ---------- */

  function bindReset() {
    document.getElementById("reset-choice").addEventListener("click", function () {
      claimed.clear();
      saveClaimed(claimed);
      renderGrid();
    });
  }

  /* ---------- Старт ---------- */

  renderHero();
  startCountdown();
  makeSnow();
  renderChips();
  renderGrid();
  bindReset();
})();
