/* Arnie Maro — Portfolio
   Vanilla JS only. No frameworks, no build step. */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------------------------------------------------------
     1. Mark the current page's tab as active
     --------------------------------------------------------- */
  function markActiveTab() {
    var current = window.location.pathname.split("/").pop() || "index.html";
    var tabs = document.querySelectorAll(".tab");
    tabs.forEach(function (tab) {
      var href = tab.getAttribute("href");
      if (href === current || (current === "" && href === "index.html")) {
        tab.classList.add("is-active");
        tab.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------------------------------------------------------
     2. Typing effect for the home hero "object literal"
        Each line is revealed in sequence; respects
        prefers-reduced-motion by showing everything instantly.
     --------------------------------------------------------- */
  function runHeroTyping() {
    var block = document.querySelector("[data-typing-block]");
    if (!block) return;

    var lines = Array.prototype.slice.call(block.querySelectorAll(".code-line"));
    if (!lines.length) return;

    if (prefersReducedMotion) {
      lines.forEach(function (line) { line.style.opacity = "1"; });
      return;
    }

    lines.forEach(function (line) { line.style.opacity = "0"; });

    var i = 0;
    function revealNext() {
      if (i >= lines.length) return;
      lines[i].style.transition = "opacity 0.25s ease";
      lines[i].style.opacity = "1";
      i += 1;
      setTimeout(revealNext, 110);
    }
    revealNext();
  }

  /* ---------------------------------------------------------
     3. Contact form — client-side only (no backend on a
        static site). Validates required fields and prints a
        friendly confirmation into a fake terminal-output pane,
        then opens the user's mail client via mailto as the
        real delivery path.
     --------------------------------------------------------- */
  function setupContactForm() {
    var form = document.querySelector("#contact-form");
    if (!form) return;

    var out = document.querySelector("#terminal-out");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.querySelector("#name");
      var email = form.querySelector("#email");
      var message = form.querySelector("#message");
      var valid = true;

      [name, email, message].forEach(function (field) {
        var wrapper = field.closest(".field");
        var isEmpty = field.value.trim() === "";
        var isBadEmail =
          field === email && !isEmpty && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);

        if (isEmpty || isBadEmail) {
          wrapper.classList.add("has-error");
          valid = false;
        } else {
          wrapper.classList.remove("has-error");
        }
      });

      if (!valid) {
        if (out) {
          out.classList.add("is-visible");
          out.innerHTML =
            '<span class="prompt">$</span> send --message<br>' +
            "error: required fields are missing or invalid. please check the form above.";
        }
        return;
      }

      if (out) {
        out.classList.add("is-visible");
        out.innerHTML =
          '<span class="prompt">$</span> send --message<br>' +
          "status: 200 OK<br>" +
          "queued message from " + escapeHtml(name.value) + " &lt;" + escapeHtml(email.value) + "&gt;<br>" +
          "opening your mail client to finish sending&hellip;";
      }

      var subject = encodeURIComponent("Portfolio contact from " + name.value);
      var body = encodeURIComponent(message.value + "\n\n— " + name.value + " (" + email.value + ")");
      window.location.href = "mailto:arnie.maro.dev@example.com?subject=" + subject + "&body=" + body;

      form.reset();
    });
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* ---------------------------------------------------------
     4. Footer year + a small developer-console greeting
     --------------------------------------------------------- */
  function setFooterYear() {
    var el = document.querySelector("[data-year]");
    if (el) el.textContent = new Date().getFullYear();
  }

  function greetConsole() {
    console.log(
      "%cHi, fellow dev. %cThis site is 100%% vanilla HTML/CSS/JS — feel free to peek at the source.",
      "color:#c9a0f5;font-weight:bold;",
      "color:#8991b3;"
    );
  }

  document.addEventListener("DOMContentLoaded", function () {
    markActiveTab();
    runHeroTyping();
    setupContactForm();
    setFooterYear();
    greetConsole();
  });
})();
