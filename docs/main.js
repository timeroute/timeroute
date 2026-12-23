(function () {
  var root = document.documentElement;
  var btn = document.getElementById("themeBtn");
  var label = document.getElementById("themeLabel");

  function storedTheme() {
    try {
      var t = localStorage.getItem("theme");
      return t === "dark" || t === "light" ? t : null;
    } catch (e) {
      return null;
    }
  }

  function isDark() {
    var t = root.getAttribute("data-theme") || storedTheme();
    if (t) return t === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function syncLabel() {
    if (label) label.textContent = isDark() ? "浅色" : "深色";
  }

  if (btn && label) {
    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncLabel();
    });
    syncLabel();
  }

  var chips = document.querySelectorAll(".chip[data-filter]");
  var cards = document.querySelectorAll("#projectGrid .card");
  var note = document.getElementById("filterNote");
  var names = { all: "全部", map: "地图", desktop: "桌面工具", data: "科学数据", other: "其他" };
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      var shown = 0;
      cards.forEach(function (card) {
        var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
        var show = f === "all" || cats.indexOf(f) > -1;
        card.hidden = !show;
        if (show) shown++;
      });
      if (note) {
        note.textContent = (f === "all" ? "共 " : "「" + names[f] + "」方向共 ") + shown + " 个项目";
      }
    });
  });

  var copyBtn = document.getElementById("copyBtn");
  var copyNote = document.getElementById("copyNote");
  if (copyBtn && copyNote) {
    copyBtn.addEventListener("click", function () {
      var emailEl = document.getElementById("emailText");
      var email = emailEl ? emailEl.textContent.trim() : "";
      function done(ok) {
        copyNote.textContent = ok ? "已复制：" + email : "复制失败，可以长按邮箱手动复制";
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try {
          ok = document.execCommand("copy");
        } catch (e) {}
        document.body.removeChild(ta);
        done(ok);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            done(true);
          },
          function () {
            fallback();
          }
        );
      } else {
        fallback();
      }
    });
  }
})();
