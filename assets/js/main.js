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

  /* ---------- Питомец: зрачки следят за курсором ---------- */

  function initPeeker() {
    var svg = document.getElementById("peeker");
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var pupils = svg.querySelectorAll(".pupil");
    var eyes = [[48, 86], [72, 86]]; // координаты глаз в системе viewBox

    function track(x, y) {
      var r = svg.getBoundingClientRect();
      if (r.width === 0) return;
      var s = r.width / 120;
      for (var i = 0; i < pupils.length; i++) {
        var ex = r.left + eyes[i][0] * s;
        var ey = r.top + eyes[i][1] * s;
        var dx = x - ex;
        var dy = y - ey;
        var d = Math.sqrt(dx * dx + dy * dy) || 1;
        var k = Math.min(d / 40, 1) * 3; // не даём зрачку вылезти из белка
        pupils[i].style.transform =
          "translate(" + (dx / d * k).toFixed(2) + "px," + (dy / d * k).toFixed(2) + "px)";
      }
    }

    window.addEventListener("mousemove", function (e) {
      var x = e.clientX, y = e.clientY;
      requestAnimationFrame(function () { track(x, y); });
    });
    window.addEventListener("touchmove", function (e) {
      var t = e.touches[0];
      if (!t) return;
      var x = t.clientX, y = t.clientY;
      requestAnimationFrame(function () { track(x, y); });
    }, { passive: true });
  }

  /* ---------- Полоска прогресса прокрутки ---------- */

  function initScrollProgress() {
    var bar = document.getElementById("scroll-bar");
    if (!bar) return;
    function upd() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? window.scrollY / max : 0;
      bar.style.width = (p * 100).toFixed(2) + "%";
    }
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    upd();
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

  /* ---------- Волшебный след за курсором ---------- */

  function initCursorTrail() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var SYMBOLS = ["✦", "✨", "❄", "•", "❅"];
    var COLORS = ["#e8b64c", "#ffffff", "#e05561", "#57b877", "#6aa6e8"];
    var last = 0;
    window.addEventListener("mousemove", function (e) {
      var now = Date.now();
      if (now - last < 55) return;
      last = now;
      var s = document.createElement("span");
      s.className = "trail";
      s.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      s.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      s.style.left = (e.clientX + (Math.random() * 14 - 7)).toFixed(0) + "px";
      s.style.top = (e.clientY + (Math.random() * 14 - 7)).toFixed(0) + "px";
      s.style.fontSize = (9 + Math.random() * 8).toFixed(0) + "px";
      document.body.appendChild(s);
      setTimeout(function () { s.remove(); }, 900);
    });
  }

  /* ---------- Всплывающий счётчик выбора ---------- */

  var toastTimer = null;

  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("toast--show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("toast--show");
    }, 2400);
  }

  /* ---------- Конфетти при выборе ---------- */

  function confetti(anchor) {
    /* Питомец радостно подпрыгивает */
    var pk = document.getElementById("peek-frame");
    if (pk) {
      pk.classList.remove("hop");
      void pk.offsetWidth; // перезапуск анимации
      pk.classList.add("hop");
    }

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

  function announcePicks() {
    var total = CONFIG.gifts.length;
    var n = claimed.size;
    if (n === 0) {
      toast("Выбирай — можно несколько 🎁");
    } else if (n < total) {
      toast("Выбрано " + n + " из " + total + " 🎁");
    } else {
      toast("Ты выбрала всё! Лучший Новый год обеспечен 🎄");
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
      announcePicks();
    });

    return card;
  }

  function renderGrid() {
    var grid = document.getElementById("grid");
    grid.innerHTML = "";

    var gifts = CONFIG.gifts.slice();

    gifts.forEach(function (g, i) {
      var card = cardElement(g);
      card.classList.add("card--c" + (i % 4));
      card.style.animationDelay = i * 70 + "ms";
      grid.appendChild(card);
    });

    document.getElementById("empty").hidden = gifts.length > 0;
  }

  /* ---------- Сброс ---------- */

  function bindReset() {
    document.getElementById("reset-choice").addEventListener("click", function () {
      claimed.clear();
      saveClaimed(claimed);
      renderGrid();
      announcePicks();
    });
  }

  /* ---------- Старт ---------- */

  renderHero();
  startCountdown();
  initPeeker();
  initCursorTrail();
  initScrollProgress();
  makeSnow();
  renderGrid();
  bindReset();
})();
