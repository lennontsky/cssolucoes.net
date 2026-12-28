(function () {
  "use strict";

  const STORAGE_KEY = "clara_portfolio_lang_v2";
  const SECTION_IDS = ["cs", "cases", "clara", "stella", "labs", "stack", "contact"];
  let activeLang = loadInitialLang();
  let observer = null;
  let currentSection = "cs";
  let placeholderHandler = null;
  const openExperienceIds = new Set();

  function loadInitialLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "pt" || saved === "en" || saved === "fr") return saved;
    } catch (_) {
      // Ignore storage errors (private browsing / file:// restrictions)
    }
    return "pt";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getContent() {
    return window.PORTFOLIO_CONTENT[activeLang];
  }

  function getMeta() {
    return window.PORTFOLIO_CONTENT.meta;
  }

  function getOpenProjectIds() {
    const ids = new Set();
    document.querySelectorAll(".project-item[open]").forEach((el) => {
      if (el.dataset.projectId) ids.add(el.dataset.projectId);
    });
    return ids;
  }

  function renderLink(linkKey, displayLabel) {
    const link = getMeta().links[linkKey];
    if (!link) return "";
    const text = displayLabel || link.label;
    if (link.placeholder) {
      return (
        `<a href="${escapeHtml(link.url)}" data-placeholder="true" data-link-key="${escapeHtml(linkKey)}" ` +
        `title="${escapeHtml(getContent().ui.placeholderNotice.replace("{key}", linkKey))}">` +
        `${escapeHtml(text)}</a>`
      );
    }
    const isExternal = /^https?:\/\//i.test(link.url);
    const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${escapeHtml(link.url)}"${attrs}>${escapeHtml(text)}</a>`;
  }

  function renderBioParagraph(text) {
    return escapeHtml(text)
      .replace("C&amp;S Soluções", '<a href="#cs">C&amp;S Soluções</a>')
      .replace("Estúdios Zinho", '<a href="#zinho">Estúdios Zinho</a>');
  }

  function renderStatusbar(c) {
    const navList = document.getElementById("nav-list");
    navList.innerHTML = c.nav
      .map((item) => {
        const isActive = item.id === currentSection ? " is-active" : "";
        return (
          `<li><a class="nav-link${isActive}" href="#${escapeHtml(item.id)}" data-section="${escapeHtml(item.id)}">` +
          `<span class="nav-key">[${escapeHtml(item.key)}]</span><span>${escapeHtml(item.label)}</span>` +
          `</a></li>`
        );
      })
      .join("");

    document.querySelectorAll("#lang-toggle .lang-btn").forEach((btn) => {
      const isSelected = btn.dataset.lang === activeLang;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    document.getElementById("man-left").textContent = c.manualHeader.left;
    document.getElementById("man-center").textContent = c.manualHeader.center;
    document.getElementById("man-right").textContent = c.manualHeader.right;
    document.getElementById("skip-link").textContent = c.ui.skipToContent;
    document.getElementById("footer-note").textContent = c.ui.footerNote;
    document.getElementById("footer-made-in").textContent = c.ui.madeInBrazil;
    document.getElementById("back-to-top").textContent = `[↑ ${c.ui.backToTop}]`;
    document.getElementById("terminal-input").placeholder = c.ui.promptHint;
    document.getElementById("terminal-clear-btn").textContent = c.ui.clearDrawer;
    document.getElementById("terminal-close-btn").textContent = c.ui.closeDrawer;
  }

  function renderRainbowAscii(text) {
    return String(text)
      .split("\n")
      .map((line, row) => {
        let out = "";
        for (let col = 0; col < line.length; col += 1) {
          const ch = line[col];
          if (ch === " ") {
            out += " ";
          } else {
            const hue = Math.round((27 + col * 18.2 + row * 19) % 360);
            const light = hue >= 210 && hue <= 265 ? 67 : 61;
            out += `<span style="color:hsl(${hue},86%,${light}%)">${escapeHtml(ch)}</span>`;
          }
        }
        return out;
      })
      .join("\n");
  }

  function renderCs(c, meta) {
    const section = document.getElementById("cs");
    const servicesHtml = c.cs.services
      .map((s) => `<li><span>${escapeHtml(s)}</span></li>`)
      .join("");
    const partnersHtml = c.cs.partners
      .map(
        (p) =>
          `<li><a class="partner-jump" href="#${escapeHtml(p.id)}"><span class="partner-name">${escapeHtml(p.name)}</span></a> ` +
          `<span class="partner-role">— ${escapeHtml(p.role)}:</span> ${escapeHtml(p.desc)} ` +
          `<a class="partner-more" href="#${escapeHtml(p.id)}">[man ${escapeHtml(p.id)} ↓]</a></li>`
      )
      .join("");

    section.innerHTML = `
      <div class="section-bar">
        <h2 class="section-cmd" id="heading-cs">
          <span class="prompt-sigil">$</span>
          <span class="section-cmd-text">${escapeHtml(c.ui.sections.cs.command)}</span>
        </h2>
        <span class="section-meta">[${escapeHtml(c.ui.sections.cs.title)}]</span>
      </div>

      <div class="ascii-wrap">
        <h1 class="sr-only">${escapeHtml(c.cs.title)} — ${escapeHtml(c.cs.tagline)}</h1>
        <pre class="ascii-banner ascii-desktop" data-sparkle-trigger="true" title="✦ sparkle" aria-hidden="true">${renderRainbowAscii(meta.asciiDesktop)}</pre>
        <pre class="ascii-banner ascii-mobile" data-sparkle-trigger="true" title="✦ sparkle" aria-hidden="true">${renderRainbowAscii(meta.asciiMobile)}</pre>
      </div>

      <div class="cs-box">
        <div class="tui-box-title">
          <span><strong>┌─</strong> ${escapeHtml(c.cs.title)}</span>
          <span class="status-badge is-open">${escapeHtml(c.cs.status)}</span>
        </div>
        <div class="tui-box-body">
          <p class="cs-tagline">${escapeHtml(c.cs.tagline)}</p>
          <dl class="kv-list">
            <dt>${escapeHtml(c.ui.labels.csWhat)}</dt>
            <dd class="kv-summary">${escapeHtml(c.cs.whatIs)}</dd>

            <dt>${escapeHtml(c.ui.labels.csServices)}</dt>
            <dd><ul class="cs-list">${servicesHtml}</ul></dd>

            <dt>${escapeHtml(c.ui.labels.csAudience)}</dt>
            <dd class="kv-summary">${escapeHtml(c.cs.audience)}</dd>

            <dt>${escapeHtml(c.ui.labels.csPartners)}</dt>
            <dd><ul class="partner-list">${partnersHtml}</ul></dd>

            <dt>${escapeHtml(c.ui.labels.csWhy)}</dt>
            <dd class="kv-summary">${escapeHtml(c.cs.whyUs)}</dd>

            <dt>${escapeHtml(c.ui.labels.csContact)}</dt>
            <dd class="kv-summary">${escapeHtml(c.cs.statusNote)} ${renderLink("email")}</dd>
          </dl>
        </div>
      </div>
    `;
  }

  function renderCases(c) {
    const section = document.getElementById("cases");
    const ch = c.caseHomelab;
    const cp = c.caseProduction;

    const caseLinksHtml = ch.links
      .map(
        (lnk) =>
          `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)} ↗</a>`
      )
      .join('<span class="case-link-sep" aria-hidden="true">·</span>');
    const closingHtml = escapeHtml(ch.closing).replace(
      "C&amp;S Soluções",
      '<a href="#cs">C&amp;S Soluções</a>'
    );

    const prodItemsHtml = cp.items
      .map(
        (item) => `
          <div class="prod-case-item">
            <div class="prod-case-domain">${escapeHtml(item.domain)}</div>
            <div class="prod-case-title">${escapeHtml(item.title)}</div>
            <p class="prod-case-desc">${escapeHtml(item.desc)}</p>
          </div>
        `
      )
      .join("");

    section.innerHTML = `
      <div class="section-bar">
        <h2 class="section-cmd" id="heading-cases">
          <span class="prompt-sigil">$</span>
          <span class="section-cmd-text">${escapeHtml(c.ui.sections.cases.command)}</span>
        </h2>
        <span class="section-meta">[${escapeHtml(c.ui.sections.cases.title)}]</span>
      </div>

      <div class="case-block" id="case-homelab">
        <div class="case-subbar">
          <span><span class="prompt-sigil">$</span> ${escapeHtml(c.ui.sections.caseHomelab.command)}</span>
          <span class="case-submeta">[${escapeHtml(c.ui.sections.caseHomelab.title)}]</span>
        </div>
        <div class="case-box">
          <div class="tui-box-title">
            <span><strong>┌─</strong> ${escapeHtml(ch.title)}</span>
            <span aria-hidden="true"><strong>─┐</strong></span>
          </div>
          <div class="tui-box-body">
            <p class="case-context">${escapeHtml(ch.context)}</p>
            <div class="case-diagram-wrap">
              <pre class="case-diagram case-diagram-desktop" aria-label="${escapeHtml(ch.title)}">${escapeHtml(ch.diagramDesktop)}</pre>
              <pre class="case-diagram case-diagram-mobile" aria-label="${escapeHtml(ch.title)}">${escapeHtml(ch.diagramMobile)}</pre>
            </div>
            <div class="case-links">
              <span class="case-links-label">${escapeHtml(c.ui.labels.caseRepos)}:</span>
              ${caseLinksHtml}
            </div>
            <p class="case-closing">${closingHtml}</p>
          </div>
        </div>
      </div>

      <div class="case-block case-block-last" id="case-production">
        <div class="case-subbar">
          <span><span class="prompt-sigil">$</span> ${escapeHtml(c.ui.sections.caseProduction.command)}</span>
          <span class="case-submeta">[${escapeHtml(c.ui.sections.caseProduction.title)}]</span>
        </div>
        <div class="tui-box">
          <div class="tui-box-title">
            <span><strong>┌─</strong> ${escapeHtml(cp.title)}</span>
            <span aria-hidden="true"><strong>─┐</strong></span>
          </div>
          <div class="tui-box-body">
            <p class="case-context">${escapeHtml(cp.intro)}</p>
            <div class="prod-case-list">${prodItemsHtml}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderExperienceEntry(item) {
    const refBadge = item.ref
      ? `<span class="git-ref${item.ref.startsWith("tag:") ? " is-tag" : ""}">(${escapeHtml(item.ref)})</span>`
      : "";
    const periodHtml = item.period
      ? `<span class="git-period">${escapeHtml(item.period)}</span>`
      : "";
    const bulletsHtml = item.bullets
      .map((b) => `<li><span>${escapeHtml(b)}</span></li>`)
      .join("");

    return `
      <li class="git-entry">
        <div class="git-graph-col" aria-hidden="true">
          <span class="git-node">*</span>
          <span class="git-rail"></span>
        </div>
        <div class="git-content">
          <div class="git-meta">
            <span class="git-hash">${escapeHtml(item.hash)}</span>
            ${refBadge}
            <span class="git-company">${escapeHtml(item.company)}</span>
            ${periodHtml}
          </div>
          <div class="git-role">${escapeHtml(item.role)}</div>
          <ul class="git-bullets">${bulletsHtml}</ul>
        </div>
      </li>
    `;
  }

  function renderExperienceList(sectionId, exp, c) {
    const firstItem = exp.items[0];
    const moreItems = exp.items.slice(1);
    const hasMore = moreItems.length > 0 || Boolean(exp.education);
    const isExpanded = openExperienceIds.has(sectionId);
    const moreId = `git-more-${sectionId}`;

    const firstHtml = firstItem ? renderExperienceEntry(firstItem) : "";
    const moreItemsHtml = moreItems.map(renderExperienceEntry).join("");

    const edu = exp.education;
    const eduDetailsHtml = Array.isArray(edu.details) && edu.details.length
      ? `<ul class="git-bullets" style="margin-top:0.4rem;">${edu.details.map((d) => `<li><span>${escapeHtml(d)}</span></li>`).join("")}</ul>`
      : "";
    const eduHtml = `
      <li class="git-entry is-edu">
        <div class="git-graph-col" aria-hidden="true">
          <span class="git-node">o</span>
        </div>
        <div class="git-content">
          <div class="git-meta">
            <span class="git-hash">${escapeHtml(edu.hash)}</span>
            <span class="git-ref is-tag">(${escapeHtml(edu.ref)})</span>
            <span class="git-period">${escapeHtml(c.ui.labels.education)}</span>
          </div>
          <div class="git-edu-line">${escapeHtml(edu.degree)}</div>
          ${eduDetailsHtml}
        </div>
      </li>
    `;

    const expandLabel = c.ui.labels.expandHistory.replace("{count}", String(moreItems.length));
    const collapseLabel = c.ui.labels.collapseHistory;
    const toggleRowHtml = hasMore
      ? `
        <li class="git-entry is-toggle${isExpanded ? " is-open" : ""}">
          <div class="git-graph-col" aria-hidden="true">
            <span class="git-node">${isExpanded ? "|" : ":"}</span>
            <span class="git-rail"></span>
          </div>
          <div class="git-content">
            <button
              type="button"
              class="git-toggle-btn"
              data-exp-toggle="${escapeHtml(sectionId)}"
              aria-expanded="${String(isExpanded)}"
              aria-controls="${escapeHtml(moreId)}"
            >
              <span class="git-toggle-sigil" aria-hidden="true">${isExpanded ? "[-]" : "[+]"}</span>
              <span>${escapeHtml(isExpanded ? collapseLabel : expandLabel)}</span>
            </button>
          </div>
        </li>
      `
      : "";

    return `
      <div class="chapter-log-label">
        <span class="prompt-sigil">$</span> ${escapeHtml(c.ui.labels.historyCmd)}
      </div>
      <ol class="git-log">
        ${firstHtml}
        ${toggleRowHtml}
      </ol>
      ${
        hasMore
          ? `<ol class="git-log git-log-more" id="${escapeHtml(moreId)}"${isExpanded ? "" : " hidden"}>${moreItemsHtml}${eduHtml}</ol>`
          : ""
      }
    `;
  }

  function renderPartnerChapter(sectionId, cmdInfo, profile, linksHtml, c) {
    const section = document.getElementById(sectionId);
    const nickHtml = profile.nickname
      ? `<span class="whoami-nick">(${escapeHtml(profile.nickname)})</span>`
      : "";
    const bioHtml = profile.bio.map((p) => `<p>${renderBioParagraph(p)}</p>`).join("");
    const photo = getMeta().photos && getMeta().photos[sectionId];
    const photoHtml = photo
      ? `
            <figure class="partner-photo-frame">
              <img class="partner-photo" src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" style="object-position:${escapeHtml(photo.position || "50% 25%")}" loading="lazy">
              <figcaption class="partner-photo-caption">${escapeHtml(photo.caption)}</figcaption>
            </figure>
      `
      : "";
    const bodyContentHtml = `
          <dl class="kv-list">
            <dt>${escapeHtml(c.ui.labels.role)}</dt>
            <dd class="whoami-role">${escapeHtml(profile.title)}</dd>

            <dt>${escapeHtml(c.ui.labels.languages)}</dt>
            <dd>${escapeHtml(profile.languages)}</dd>

            <dt>${escapeHtml(c.ui.labels.bio)}</dt>
            <dd class="bio-paragraphs">${bioHtml}</dd>

            <dt>${escapeHtml(c.ui.labels.links)}</dt>
            <dd><div class="hero-links">${linksHtml}</div></dd>
          </dl>
    `;

    section.innerHTML = `
      <div class="section-bar">
        <h2 class="section-cmd" id="heading-${escapeHtml(sectionId)}">
          <span class="prompt-sigil">$</span>
          <span class="section-cmd-text">${escapeHtml(cmdInfo.command)}</span>
        </h2>
        <span class="section-meta">[${escapeHtml(cmdInfo.title)}]</span>
      </div>

      <div class="tui-box">
        <div class="tui-box-title">
          <span><strong>┌─</strong> ${escapeHtml(profile.name)}${nickHtml}</span>
          <span>${escapeHtml(profile.location)} <strong>─┐</strong></span>
        </div>
        <div class="tui-box-body">
          ${photo ? `<div class="partner-profile-grid">${photoHtml}${bodyContentHtml}</div>` : bodyContentHtml}
        </div>
      </div>

      <div class="partner-timeline">
        ${renderExperienceList(sectionId, profile.experience, c)}
      </div>
    `;
  }

  function renderStella(c) {
    const linksHtml = [
      `<span class="hero-link-item"><span class="hero-link-key">linkedin:</span>${renderLink("linkedinStella")}</span>`,
      `<span class="hero-link-item"><span class="hero-link-key">email:</span>${renderLink("emailStella")}</span>`
    ].join("");
    renderPartnerChapter("stella", c.ui.sections.stella, c.stella, linksHtml, c);
  }

  function renderClara(c) {
    const linksHtml = [
      `<span class="hero-link-item"><span class="hero-link-key">github:</span>${renderLink("github", "lennontsky")}</span>`,
      `<span class="hero-link-item"><span class="hero-link-key">linkedin:</span>${renderLink("linkedinClara")}</span>`,
      `<span class="hero-link-item"><span class="hero-link-key">email:</span>${renderLink("emailClara")}</span>`
    ].join("");
    renderPartnerChapter("clara", c.ui.sections.clara, c.clara, linksHtml, c);
  }

  function renderLabs(c, openIds) {
    const section = document.getElementById("labs");
    const itemsHtml = c.projects.items
      .map((proj) => {
        const isOpen = openIds.has(proj.id) ? " open" : "";
        const tagsHtml = proj.tags
          .map((t) => `<span class="tag">[${escapeHtml(t)}]</span>`)
          .join("");

        const contextNode = proj.techContext
          ? `
                <li class="tree-node">
                  <span class="tree-branch" aria-hidden="true">├──</span>
                  <div>
                    <div class="tree-label">${escapeHtml(c.ui.labels.techContext)}</div>
                    <p class="tree-text">${escapeHtml(proj.techContext)}</p>
                  </div>
                </li>
            `
          : "";

        return `
          <details class="project-item" id="project-${escapeHtml(proj.id)}" data-project-id="${escapeHtml(proj.id)}"${isOpen}>
            <summary class="project-summary">
              <span class="proj-toggle" aria-hidden="true"></span>
              <span class="proj-perms">${escapeHtml(proj.perms)}</span>
              <span class="proj-name-col">
                <span class="proj-name">${escapeHtml(proj.name)}</span>
                <span class="proj-category">${escapeHtml(proj.category)}</span>
              </span>
              <span class="proj-main-col">
                <span class="proj-oneliner" style="display:block;">${escapeHtml(proj.summary)}</span>
                <span class="tag-row">${tagsHtml}</span>
              </span>
            </summary>

            <div class="project-body">
              <ul class="tree-block">
                ${contextNode}
                <li class="tree-node">
                  <span class="tree-branch" aria-hidden="true">└──</span>
                  <div>
                    <div class="tree-label">${escapeHtml(c.ui.labels.source)}</div>
                    <a class="project-repo-link" href="${escapeHtml(proj.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(proj.repo)} ↗</a>
                  </div>
                </li>
              </ul>
            </div>
          </details>
        `;
      })
      .join("");

    const zinhoPhoto = getMeta().photos && getMeta().photos.zinho;
    const zinhoPhotoHtml = zinhoPhoto
      ? `
          <figure class="zinho-mascot" title="${escapeHtml(c.zinho.mascotAlt || zinhoPhoto.caption)}">
            <img class="zinho-mascot-img" src="${escapeHtml(zinhoPhoto.src)}" alt="${escapeHtml(c.zinho.mascotAlt || zinhoPhoto.caption)}" loading="lazy">
            <figcaption class="zinho-mascot-caption">${escapeHtml(zinhoPhoto.caption)}</figcaption>
          </figure>
      `
      : "";

    section.innerHTML = `
      <div class="section-bar">
        <h2 class="section-cmd" id="heading-labs">
          <span class="prompt-sigil">$</span>
          <span class="section-cmd-text">${escapeHtml(c.ui.sections.labs.command)}</span>
        </h2>
        <div class="section-meta">
          <button type="button" class="tui-btn" id="expand-all-btn">${escapeHtml(c.ui.expandAll)}</button>
          <button type="button" class="tui-btn" id="collapse-all-btn">${escapeHtml(c.ui.collapseAll)}</button>
        </div>
      </div>

      <p class="labs-subtitle">${escapeHtml(c.ui.labels.labsSubtitle)}</p>
      <div class="ls-header">${escapeHtml(c.projects.totalLine)}</div>

      <div class="project-list">
        ${itemsHtml}
      </div>

      <p class="section-footnote">${escapeHtml(c.projects.privateNote)}</p>

      <div class="labs-zinho" id="zinho">
        <div class="case-subbar">
          <span><span class="prompt-sigil">$</span> ${escapeHtml(c.ui.sections.zinho.command)}</span>
          <span class="case-submeta">[${escapeHtml(c.ui.sections.zinho.title)}]</span>
        </div>
        <div class="zinho-box">
          <div class="tui-box-title">
            <span><strong>┌─</strong> ${escapeHtml(c.zinho.title)}</span>
            <span class="status-badge is-tbd">${escapeHtml(c.zinho.status)} · ${escapeHtml(c.zinho.statusLabel)}</span>
          </div>
          <div class="tui-box-body">
            <div class="zinho-body-row">
              <p class="zinho-text">${escapeHtml(c.zinho.text)}</p>
              ${zinhoPhotoHtml}
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("expand-all-btn").addEventListener("click", () => toggleAllProjects(true));
    document.getElementById("collapse-all-btn").addEventListener("click", () => toggleAllProjects(false));
  }

  function renderStack(c) {
    const section = document.getElementById("stack");
    const cardsHtml = c.stack
      .map((group) => {
        const itemsHtml = group.items
          .map((item) => `<span class="stack-tag">${escapeHtml(item)}</span>`)
          .join("");

        return `
          <div class="stack-card">
            <div class="stack-card-head">
              <strong>┌─ ${escapeHtml(group.category)}</strong>
              <span aria-hidden="true">─┐</span>
            </div>
            <div class="stack-card-body">${itemsHtml}</div>
          </div>
        `;
      })
      .join("");

    section.innerHTML = `
      <div class="section-bar">
        <h2 class="section-cmd" id="heading-stack">
          <span class="prompt-sigil">$</span>
          <span class="section-cmd-text">${escapeHtml(c.ui.sections.stack.command)}</span>
        </h2>
        <span class="section-meta">[${escapeHtml(c.ui.sections.stack.title)}]</span>
      </div>

      <div class="stack-grid">${cardsHtml}</div>
    `;
  }

  function renderContact(c) {
    const section = document.getElementById("contact");

    section.innerHTML = `
      <div class="section-bar">
        <h2 class="section-cmd" id="heading-contact">
          <span class="prompt-sigil">$</span>
          <span class="section-cmd-text">${escapeHtml(c.ui.sections.contact.command)}</span>
        </h2>
        <span class="section-meta">[${escapeHtml(c.ui.sections.contact.title)}]</span>
      </div>

      <div class="tui-box">
        <div class="tui-box-title">
          <span><strong>┌─</strong> ${escapeHtml(c.cs.title)}</span>
          <span class="status-badge is-open">${escapeHtml(c.cs.status)}</span>
        </div>
        <div class="tui-box-body">
          <dl class="contact-grid">
            <dt>${escapeHtml(c.ui.labels.status)}</dt>
            <dd style="color: var(--fg-muted);">${escapeHtml(c.ui.labels.available)}</dd>

            <dt>${escapeHtml(c.contact.emailLabel)}</dt>
            <dd>${renderLink("email")}</dd>

            <dt>${escapeHtml(c.contact.claraLabel)}</dt>
            <dd class="contact-multi">${renderLink("linkedinClara")} <span class="contact-sep" aria-hidden="true">·</span> ${renderLink("emailClara")}</dd>

            <dt>${escapeHtml(c.contact.stellaLabel)}</dt>
            <dd class="contact-multi">${renderLink("linkedinStella")} <span class="contact-sep" aria-hidden="true">·</span> ${renderLink("emailStella")}</dd>

            <dt>${escapeHtml(c.contact.githubLabel)}</dt>
            <dd>${renderLink("github")}</dd>
          </dl>
        </div>
      </div>
    `;
  }

  function updateActiveNav(sectionId) {
    currentSection = sectionId;
    let activeEl = null;
    document.querySelectorAll(".nav-link").forEach((el) => {
      const match = el.dataset.section === sectionId;
      el.classList.toggle("is-active", match);
      if (match) activeEl = el;
    });

    if (activeEl) {
      const nav = activeEl.closest("nav");
      if (nav && nav.scrollWidth > nav.clientWidth + 4) {
        const targetLeft = Math.max(0, activeEl.offsetLeft - (nav.clientWidth - activeEl.offsetWidth) / 2);
        nav.scrollTo({ left: targetLeft, behavior: "smooth" });
      }
    }
  }

  function setupObserver() {
    if (observer) observer.disconnect();
    if (typeof IntersectionObserver !== "function") return;

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          updateActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -60% 0px",
        threshold: [0.1, 0.25, 0.5]
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  function render() {
    const openIds = getOpenProjectIds();
    const c = getContent();
    const meta = getMeta();

    document.documentElement.lang = activeLang === "pt" ? "pt-BR" : activeLang;
    document.title = c.metaTitle;

    renderStatusbar(c);
    renderCs(c, meta);
    renderCases(c);
    renderClara(c);
    renderStella(c);
    renderLabs(c, openIds);
    renderStack(c);
    renderContact(c);
    setupObserver();
  }

  function setLang(lang) {
    const normalized = String(lang || "").toLowerCase();
    if (normalized !== "en" && normalized !== "pt" && normalized !== "fr") return false;
    activeLang = normalized;
    saveLang(normalized);
    render();
    return true;
  }

  function toggleAllProjects(expand) {
    document.querySelectorAll(".project-item").forEach((el) => {
      el.open = Boolean(expand);
    });
  }

  function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (!el) return false;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    if (SECTION_IDS.includes(sectionId)) updateActiveNav(sectionId);
    return true;
  }

  function openProject(query) {
    const normalized = String(query || "").trim().toLowerCase();
    if (!normalized) return null;

    const items = getContent().projects.items;
    const match =
      items.find((p) => p.id.toLowerCase() === normalized || p.name.toLowerCase() === normalized) ||
      items.find((p) => p.id.toLowerCase().startsWith(normalized) || p.name.toLowerCase().includes(normalized));

    if (!match) return null;

    const detailsEl = document.getElementById(`project-${match.id}`);
    if (detailsEl) {
      detailsEl.open = true;
      detailsEl.scrollIntoView({ behavior: "smooth", block: "center" });
      detailsEl.classList.remove("is-flash");
      void detailsEl.offsetWidth;
      detailsEl.classList.add("is-flash");
      window.setTimeout(() => detailsEl.classList.remove("is-flash"), 900);
      updateActiveNav("labs");
    }

    return match;
  }

  function bindGlobalClicks() {
    document.querySelectorAll("#lang-toggle .lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLang(btn.dataset.lang);
      });
    });

    document.addEventListener("click", (event) => {
      const placeholder = event.target.closest('a[data-placeholder="true"]');
      if (placeholder) {
        event.preventDefault();
        const key = placeholder.dataset.linkKey || "link";
        const msg = getContent().ui.placeholderNotice.replace("{key}", key);
        if (typeof placeholderHandler === "function") {
          placeholderHandler(msg, key);
        }
        return;
      }

      const expToggle = event.target.closest("[data-exp-toggle]");
      if (expToggle) {
        const partnerId = expToggle.dataset.expToggle;
        if (partnerId) {
          if (openExperienceIds.has(partnerId)) {
            openExperienceIds.delete(partnerId);
          } else {
            openExperienceIds.add(partnerId);
          }
          const c = getContent();
          if (partnerId === "clara") renderClara(c);
          if (partnerId === "stella") renderStella(c);
          const nextBtn = document.querySelector(`[data-exp-toggle="${partnerId}"]`);
          if (nextBtn) nextBtn.focus({ preventScroll: true });
        }
        return;
      }

      const navLink = event.target.closest(".nav-link");
      if (navLink && navLink.dataset.section) {
        updateActiveNav(navLink.dataset.section);
      }
    });
  }

  window.PortfolioApp = {
    SECTION_IDS,
    escapeHtml,
    getLang: () => activeLang,
    getCurrentSection: () => currentSection,
    getContent,
    getMeta,
    setLang,
    render,
    openProject,
    toggleAllProjects,
    scrollToSection,
    onPlaceholderClick: (fn) => {
      placeholderHandler = fn;
    }
  };

  bindGlobalClicks();
  render();
})();
