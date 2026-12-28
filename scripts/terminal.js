(function () {
  "use strict";

  const app = window.PortfolioApp;
  if (!app) return;

  const form = document.getElementById("terminal-form");
  const input = document.getElementById("terminal-input");
  const drawer = document.getElementById("terminal-drawer");
  const output = document.getElementById("terminal-output");
  const promptLabel = document.getElementById("terminal-prompt");
  const clearBtn = document.getElementById("terminal-clear-btn");
  const closeBtn = document.getElementById("terminal-close-btn");
  const sparkleBtn = document.getElementById("terminal-sparkle-btn");
  const helpBtn = document.getElementById("terminal-help-btn");

  const promptText = `${app.getMeta().promptUser}:~$`;
  promptLabel.textContent = promptText;

  const history = [];
  let historyIndex = -1;

  const BASE_COMMANDS = [
    "help",
    "cs",
    "home",
    "man cs-solucoes",
    "cases",
    "case",
    "homelab",
    "cat ./cases/homelab.txt",
    "clara",
    "man clara",
    "whoami --clara",
    "whoami",
    "stella",
    "man stella",
    "whoami --stella",
    "exp",
    "experience",
    "git log",
    "labs",
    "projects",
    "ls projects",
    "ls -la",
    "tree",
    "open ",
    "cat ",
    "zinho",
    "stack",
    "cat cv",
    "contact",
    "lang",
    "lang pt",
    "lang en",
    "lang fr",
    "clear"
  ];

  function openDrawer() {
    drawer.hidden = false;
    drawer.scrollTop = drawer.scrollHeight;
  }

  function closeDrawer() {
    drawer.hidden = true;
  }

  function clearOutput() {
    output.innerHTML = "";
    closeDrawer();
  }

  function appendEntry(cmdText, bodyHtml, isError) {
    const entry = document.createElement("div");
    entry.className = "term-entry";

    if (cmdText) {
      const cmdLine = document.createElement("div");
      cmdLine.className = "term-cmd-line";
      cmdLine.innerHTML = `<span class="term-prompt-echo">${app.escapeHtml(promptText)}</span> ${app.escapeHtml(cmdText)}`;
      entry.appendChild(cmdLine);
    }

    const result = document.createElement("div");
    result.className = `term-result${isError ? " is-error" : ""}`;
    result.innerHTML = bodyHtml;
    entry.appendChild(result);

    output.appendChild(entry);
    openDrawer();
  }

  function formatRows(rows) {
    const trs = rows
      .map(
        ([col1, col2]) =>
          `<tr><td>${app.escapeHtml(col1)}</td><td>${app.escapeHtml(col2)}</td></tr>`
      )
      .join("");
    return `<table class="term-table">${trs}</table>`;
  }

  function runHelp(cmdText) {
    const t = app.getContent().terminal;
    const html =
      `<div>${app.escapeHtml(t.helpTitle)}</div>` +
      formatRows(t.commands) +
      `<div style="margin-top:0.55rem;">${app.escapeHtml(t.shortcutsTitle)}</div>` +
      formatRows(t.shortcuts);
    appendEntry(cmdText, html);
  }

  function runCs(cmdText) {
    const c = app.getContent();
    const links = app.getMeta().links;
    app.scrollToSection("cs");
    const lines = [
      `${c.cs.title} [${c.cs.status}]`,
      c.cs.whatIs,
      ``,
      ...c.cs.partners.map((p) => `- ${p.name} (${p.role}): ${p.desc}`),
      ``,
      `Contato: ${links.email.label}`
    ];
    appendEntry(cmdText, app.escapeHtml(lines.join("\n")));
  }

  function runCase(cmdText) {
    const ch = app.getContent().caseHomelab;
    app.scrollToSection("cases");
    const lines = [
      ch.title,
      ch.context,
      ``,
      ...ch.links.map((lnk) => `- ${lnk.label}: ${lnk.url}`)
    ];
    appendEntry(cmdText, app.escapeHtml(lines.join("\n")));
  }

  function runPartner(cmdText, key) {
    const p = app.getContent()[key];
    const links = app.getMeta().links;
    app.scrollToSection(key);
    const nick = p.nickname ? ` (${p.nickname})` : "";
    const linkedin = key === "stella" ? links.linkedinStella.url : links.linkedinClara.url;
    const email = key === "stella" ? links.emailStella.label : links.emailClara.label;
    const lines = [
      `${p.name}${nick}`,
      p.title,
      p.location,
      ``,
      ...p.bio,
      ``,
      `LinkedIn: ${linkedin}`,
      `Email:    ${email}`
    ];
    appendEntry(cmdText, app.escapeHtml(lines.join("\n")));
  }

  function runZinho(cmdText) {
    const c = app.getContent();
    const el = document.getElementById("zinho");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      app.scrollToSection("labs");
    }
    const text = `${c.zinho.title} [${c.zinho.status} · ${c.zinho.statusLabel}]\n${c.zinho.text}`;
    appendEntry(cmdText, app.escapeHtml(text));
  }

  function runCatCv(cmdText) {
    const c = app.getContent();
    const links = app.getMeta().links;
    const lines = [
      `${c.cs.title} [${c.cs.status}]`,
      c.cs.tagline,
      ``,
      `# ${c.clara.name}`,
      c.clara.title,
      ...c.clara.experience.items.map(
        (item) => `* ${item.company}${item.period ? ` (${item.period})` : ""} — ${item.role}`
      ),
      ``,
      `# ${c.stella.name}`,
      c.stella.title,
      ...c.stella.experience.items.map(
        (item) => `* ${item.company}${item.period ? ` (${item.period})` : ""} — ${item.role}`
      ),
      ``,
      `# Links`,
      `${c.contact.emailLabel}: ${links.email.label}`,
      `${c.contact.claraLabel}: ${links.linkedinClara.url} · ${links.emailClara.label}`,
      `${c.contact.stellaLabel}: ${links.linkedinStella.url} · ${links.emailStella.label}`,
      `${c.contact.githubLabel}: ${links.github.url}`
    ];
    appendEntry(cmdText, app.escapeHtml(lines.join("\n")));
  }

  function runListProjects(cmdText) {
    const c = app.getContent();
    app.scrollToSection("labs");
    const rows = c.projects.items.map((p) => [p.name, p.summary]);
    appendEntry(cmdText, `<div>${app.escapeHtml(c.projects.totalLine)}</div>` + formatRows(rows));
  }

  function runOpenProject(cmdText, arg) {
    const t = app.getContent().terminal;
    if (!arg) {
      appendEntry(cmdText, app.escapeHtml(t.missingProjectArg), true);
      return;
    }
    const found = app.openProject(arg);
    if (!found) {
      appendEntry(cmdText, app.escapeHtml(t.projectNotFound.replace("{arg}", arg)), true);
      return;
    }
    const msg = t.openedProject.replace("{name}", found.name).replace("{url}", found.repo);
    appendEntry(cmdText, `${app.escapeHtml(msg)}\n${app.escapeHtml(found.summary)}`);
  }

  function runStack(cmdText) {
    const c = app.getContent();
    app.scrollToSection("stack");
    const rows = c.stack.map((g) => [g.category, g.items.join(" · ")]);
    appendEntry(cmdText, formatRows(rows));
  }

  function runContact(cmdText) {
    const c = app.getContent();
    const links = app.getMeta().links;
    app.scrollToSection("contact");
    const rows = [
      [c.contact.emailLabel, links.email.label],
      [c.contact.claraLabel, `${links.linkedinClara.url} · ${links.emailClara.label}`],
      [c.contact.stellaLabel, `${links.linkedinStella.url} · ${links.emailStella.label}`],
      [c.contact.githubLabel, links.github.url]
    ];
    appendEntry(cmdText, formatRows(rows));
  }

  function pushHistory(cmdText) {
    if (history[history.length - 1] !== cmdText) {
      history.push(cmdText);
    }
    historyIndex = history.length;
  }

  function runSparkle(cmdText, arg, origin) {
    const sparkles = window.PortfolioSparkles;
    if (!sparkles) return;

    pushHistory(cmdText);

    let nextState;
    if (arg === "on") {
      nextState = true;
    } else if (arg === "off") {
      nextState = false;
    } else {
      nextState = !sparkles.isEnabled();
    }

    const t = app.getContent().terminal;
    if (nextState) {
      const rect = form.getBoundingClientRect();
      const x = origin && origin.x ? origin.x : rect.left + rect.width * 0.5;
      const y = origin && origin.y ? origin.y : rect.top - 12;
      sparkles.enable(x, y);
      sparkles.burst(x, y, 20);
      appendEntry(cmdText, app.escapeHtml(t.sparkleOn));
    } else {
      sparkles.disable();
      appendEntry(cmdText, app.escapeHtml(t.sparkleOff));
    }
  }

  function executeCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    pushHistory(trimmed);

    const normalized = trimmed.toLowerCase();
    const parts = normalized.split(/\s+/);
    const first = parts[0];
    const rest = trimmed.split(/\s+/).slice(1).join(" ");

    if (normalized === "clear" || normalized === "cls") {
      clearOutput();
      return;
    }
    if (normalized === "help" || normalized === "?") {
      runHelp(trimmed);
      return;
    }
    if (normalized === "cs" || normalized === "home" || normalized === "man cs-solucoes" || normalized === "cs-solucoes") {
      runCs(trimmed);
      return;
    }
    if (normalized === "cases" || normalized === "case" || normalized === "cat ./cases/homelab.txt" || normalized === "homelab") {
      runCase(trimmed);
      return;
    }
    if (normalized === "stella" || normalized === "whoami --stella" || normalized === "man stella") {
      runPartner(trimmed, "stella");
      return;
    }
    if (
      normalized === "clara" ||
      normalized === "man clara" ||
      normalized === "whoami" ||
      normalized === "whoami --clara" ||
      normalized === "exp" ||
      normalized === "experience" ||
      normalized === "git log"
    ) {
      runPartner(trimmed, "clara");
      return;
    }
    if (normalized === "zinho" || normalized === "cat ./studios-zinho.txt" || normalized === "studios-zinho") {
      runZinho(trimmed);
      return;
    }
    if (normalized === "cat cv" || normalized === "cv") {
      runCatCv(trimmed);
      return;
    }
    if (
      normalized === "labs" ||
      normalized === "ls" ||
      normalized === "ls -la" ||
      normalized === "ls projects" ||
      normalized === "projects" ||
      normalized === "tree"
    ) {
      runListProjects(trimmed);
      return;
    }
    if (normalized === "stack" || normalized === "cat stack") {
      runStack(trimmed);
      return;
    }
    if (normalized === "contact" || normalized === "cat contact") {
      runContact(trimmed);
      return;
    }
    if (first === "open" || first === "cat") {
      runOpenProject(trimmed, rest);
      return;
    }
    if (first === "sparkle" || first === "sparkles" || first === "glitter") {
      runSparkle(trimmed, parts[1] || "");
      return;
    }
    if (first === "lang") {
      const order = ["pt", "en", "fr"];
      const arg = (parts[1] || "").replace("pt-br", "pt");
      const next = order[(order.indexOf(app.getLang()) + 1) % order.length];
      const target = arg || next;
      if (order.includes(target)) {
        app.setLang(target);
        appendEntry(trimmed, app.escapeHtml(app.getContent().terminal.langSwitched));
      } else {
        appendEntry(trimmed, app.escapeHtml(app.getContent().terminal.invalidLang), true);
      }
      return;
    }

    appendEntry(
      trimmed,
      app.escapeHtml(app.getContent().terminal.unknownCommand.replace("{cmd}", trimmed)),
      true
    );
  }

  function handleAutocomplete() {
    const val = input.value;
    const lower = val.toLowerCase();

    if (/^(open|cat)\s+/i.test(val)) {
      const prefix = val.split(/\s+/)[0];
      const query = val.slice(prefix.length).trim().toLowerCase();
      const repoIds = app.getContent().projects.items.map((p) => p.id);
      const matches = repoIds.filter((id) => id.toLowerCase().startsWith(query));
      if (matches.length === 1) {
        input.value = `${prefix} ${matches[0]}`;
      } else if (matches.length > 1) {
        appendEntry(val, app.escapeHtml(matches.join("  ")));
      }
      return;
    }

    const matches = BASE_COMMANDS.filter((cmd) => cmd.startsWith(lower));
    if (matches.length === 1) {
      input.value = matches[0];
    } else if (matches.length > 1 && lower.length > 0) {
      appendEntry(val, app.escapeHtml(matches.map((m) => m.trim()).join("  ")));
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const val = input.value;
    input.value = "";
    executeCommand(val);
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
      if (history.length === 0) return;
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] || "";
      return;
    }
    if (event.key === "ArrowDown") {
      if (history.length === 0) return;
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] || "";
      return;
    }
    if (event.key === "Tab") {
      event.preventDefault();
      handleAutocomplete();
      return;
    }
    if (event.key === "Escape") {
      input.blur();
      if (!drawer.hidden) closeDrawer();
    }
  });

  clearBtn.addEventListener("click", clearOutput);
  closeBtn.addEventListener("click", closeDrawer);
  helpBtn.addEventListener("click", () => {
    runHelp("help");
    input.focus();
  });

  function syncSparkleButton(isOn) {
    if (!sparkleBtn) return;
    sparkleBtn.classList.toggle("is-active", Boolean(isOn));
    sparkleBtn.setAttribute("aria-pressed", String(Boolean(isOn)));
  }

  function triggerSparkleFromUi(event, fallbackEl) {
    let x = event && event.clientX ? event.clientX : 0;
    let y = event && event.clientY ? event.clientY : 0;
    if ((!x && !y) && fallbackEl) {
      const rect = fallbackEl.getBoundingClientRect();
      x = rect.left + rect.width * 0.5;
      y = rect.top + rect.height * 0.5;
    }
    runSparkle("sparkle", "", { x, y });
  }

  if (window.PortfolioSparkles) {
    window.PortfolioSparkles.onChange(syncSparkleButton);
    syncSparkleButton(window.PortfolioSparkles.isEnabled());
  }

  if (sparkleBtn) {
    sparkleBtn.addEventListener("click", (event) => {
      triggerSparkleFromUi(event, sparkleBtn);
    });
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest('[data-sparkle-trigger="true"]');
    if (trigger) {
      triggerSparkleFromUi(event, trigger);
    }
  });

  app.onPlaceholderClick((message) => {
    appendEntry("open link", app.escapeHtml(message), true);
  });

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const tag = (event.target && event.target.tagName) ? event.target.tagName.toLowerCase() : "";
    const isTyping = tag === "input" || tag === "textarea" || tag === "select" || event.target.isContentEditable;
    if (isTyping) return;

    if (event.key === "/") {
      event.preventDefault();
      input.focus();
      return;
    }
    if (event.key === "?") {
      event.preventDefault();
      runHelp("help");
      return;
    }
    if (event.key === "Escape" && !drawer.hidden) {
      closeDrawer();
      return;
    }

    const index = Number(event.key) - 1;
    if (event.key >= "1" && event.key <= String(app.SECTION_IDS.length) && app.SECTION_IDS[index]) {
      app.scrollToSection(app.SECTION_IDS[index]);
      return;
    }

    if (event.key === "j" || event.key === "k") {
      const currentIdx = Math.max(0, app.SECTION_IDS.indexOf(app.getCurrentSection()));
      const delta = event.key === "j" ? 1 : -1;
      const nextIdx = Math.min(app.SECTION_IDS.length - 1, Math.max(0, currentIdx + delta));
      app.scrollToSection(app.SECTION_IDS[nextIdx]);
    }
  });
})();
