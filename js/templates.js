/**
 * 10 Distinct Portfolio UI/UX Templates Engine
 * Cleanfolio, DevDark, Luxe, Brutalist, Aurora, Terminal, Popfolio, Swiss, Orbit, Bento
 * All templates share the same normalized resume profile schema.
 */

const PORTFOLIO_TEMPLATES = {
  // Registry metadata
  list: [
    {
      id: 'cleanfolio',
      name: 'Cleanfolio',
      category: 'Minimal & Professional',
      description: 'Clean monochrome canvas with precise typography, subtle borders, and executive corporate elegance.',
      tags: ['Minimalist', 'Corporate', 'Software Engineer']
    },
    {
      id: 'devdark',
      name: 'DevDark',
      category: 'Dark Developer',
      description: 'Midnight backdrop with neon cyan and green accents, monospace tags, and developer-centric cards.',
      tags: ['Dark Mode', 'Developer', 'AI / ML']
    },
    {
      id: 'luxe',
      name: 'Luxe',
      category: 'Premium Editorial',
      description: 'Warm cream palette, refined editorial serif typography, magazine-inspired asymmetrical layout.',
      tags: ['Editorial', 'Elegant', 'Executive']
    },
    {
      id: 'brutalist',
      name: 'Brutalist',
      category: 'Bold & Experimental',
      description: 'High-contrast neo-brutalism with thick black borders, bold drop shadows, and raw typography.',
      tags: ['Bold', 'Neo-Brutalism', 'Creative']
    },
    {
      id: 'aurora',
      name: 'Aurora',
      category: 'Glassmorphism',
      description: 'Luminous mesh gradient backdrops, frosted glassmorphic cards, glowing borders, and floating hierarchy.',
      tags: ['Glassmorphism', 'Futuristic', 'Modern']
    },
    {
      id: 'terminal',
      name: 'Terminal',
      category: 'Hacker / CLI',
      description: 'Phosphorescent green monospace CRT terminal interface with simulated bash prompt and hacker commands.',
      tags: ['CLI', 'Terminal', 'Monospace']
    },
    {
      id: 'popfolio',
      name: 'Popfolio',
      category: 'Colorful & Creative',
      description: 'Vibrant candy gradients, pillowy rounded cards, playful badges, and energetic interactive styling.',
      tags: ['Playful', 'Vibrant', 'Student']
    },
    {
      id: 'swiss',
      name: 'Swiss',
      category: 'Grid-Based Professional',
      description: 'International Typographic Style with strict red, white, and black columnar grids and architectural balance.',
      tags: ['Swiss Design', 'Grid', 'Designer']
    },
    {
      id: 'orbit',
      name: 'Orbit',
      category: '3D Interactive',
      description: 'Cosmic depth, interactive 3D perspective cards with lighting highlights and floating glowing badges.',
      tags: ['3D Perspective', 'Interactive', 'Tech']
    },
    {
      id: 'bento',
      name: 'Bento',
      category: 'Modern Bento Grid',
      description: 'Apple and Linear inspired modular bento-box grid with adaptive card spans and high information density.',
      tags: ['Bento Grid', 'Modular', 'SaaS']
    }
  ],

  // Common helpers for safe HTML rendering
  helpers: {
    escape(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },
    getSkillsList(skillsMap) {
      if (!skillsMap) return [];
      if (Array.isArray(skillsMap)) return skillsMap;
      const res = [];
      Object.values(skillsMap).forEach(cat => {
        if (cat && cat.skills && Array.isArray(cat.skills)) {
          res.push(...cat.skills);
        } else if (Array.isArray(cat)) {
          res.push(...cat);
        }
      });
      return res;
    },
    getSkillGroups(skillsMap) {
      if (!skillsMap) return [];
      if (Array.isArray(skillsMap)) {
        return [{ category: 'Core Skills', skills: skillsMap }];
      }
      return Object.values(skillsMap).filter(g => g && g.skills && g.skills.length > 0);
    }
  },

  // --------------------------------------------------------------------------
  // 1. CLEANFOLIO (Minimal & Professional)
  // --------------------------------------------------------------------------
  renderCleanfolio(p) {
    const h = this.helpers;
    const skillGroups = h.getSkillGroups(p.skills);
    const projects = p.projects || [];
    const experience = p.experience || [];
    const education = p.education || [];
    const certs = p.certifications || [];

    return `
    <div class="tpl-cleanfolio">
      <header class="cf-header">
        <div class="cf-container cf-header-inner">
          <a href="#" class="cf-logo">${h.escape(p.name)}</a>
          <nav class="cf-nav">
            <a href="#cf-about">About</a>
            <a href="#cf-skills">Skills</a>
            <a href="#cf-projects">Projects</a>
            ${experience.length ? `<a href="#cf-experience">Experience</a>` : ''}
            <a href="#cf-contact">Contact</a>
          </nav>
        </div>
      </header>

      <section class="cf-hero cf-container" id="cf-about">
        <div class="cf-pill">Available for Opportunities</div>
        <h1 class="cf-title">${h.escape(p.name)}</h1>
        <p class="cf-headline">${h.escape(p.headline)}</p>
        <p class="cf-bio">${h.escape(p.bio)}</p>
        
        <div class="cf-meta-bar">
          ${p.location ? `<span>Location: <strong>${h.escape(p.location)}</strong></span>` : ''}
          ${p.email ? `<span>Email: <strong><a href="mailto:${h.escape(p.email)}">${h.escape(p.email)}</a></strong></span>` : ''}
          ${p.phone ? `<span>Phone: <strong>${h.escape(p.phone)}</strong></span>` : ''}
        </div>

        <div class="cf-social-links">
          ${p.socials?.github ? `<a href="${h.escape(p.socials.github)}" target="_blank" class="cf-btn-outline">GitHub</a>` : ''}
          ${p.socials?.linkedin ? `<a href="${h.escape(p.socials.linkedin)}" target="_blank" class="cf-btn-outline">LinkedIn</a>` : ''}
          ${p.socials?.leetcode ? `<a href="${h.escape(p.socials.leetcode)}" target="_blank" class="cf-btn-outline">LeetCode</a>` : ''}
          ${p.socials?.website ? `<a href="${h.escape(p.socials.website)}" target="_blank" class="cf-btn-outline">Website</a>` : ''}
        </div>
      </section>

      <section class="cf-section cf-container" id="cf-skills">
        <h2 class="cf-section-title">Technical Expertise</h2>
        <div class="cf-skills-grid">
          ${skillGroups.map(g => `
            <div class="cf-skill-card">
              <h3 class="cf-skill-cat">${h.escape(g.category)}</h3>
              <div class="cf-skill-tags">
                ${g.skills.map(s => `<span class="cf-tag">${h.escape(s)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="cf-section cf-container" id="cf-projects">
        <h2 class="cf-section-title">Selected Projects</h2>
        <div class="cf-projects-list">
          ${projects.map(proj => `
            <article class="cf-project-card">
              <div class="cf-project-head">
                <h3 class="cf-project-title">${h.escape(proj.title)}</h3>
                ${proj.tech ? `<div class="cf-project-tech">${h.escape(proj.tech)}</div>` : ''}
              </div>
              <ul class="cf-bullets">
                ${(proj.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
              ${proj.link ? `
                <div class="cf-project-footer">
                  <a href="${proj.link.startsWith('http') ? h.escape(proj.link) : 'https://github.com'}" target="_blank" class="cf-link">View Source Code &rarr;</a>
                </div>
              ` : ''}
            </article>
          `).join('')}
        </div>
      </section>

      ${experience.length ? `
      <section class="cf-section cf-container" id="cf-experience">
        <h2 class="cf-section-title">Experience & Leadership</h2>
        <div class="cf-timeline">
          ${experience.map(exp => `
            <div class="cf-timeline-item">
              <div class="cf-timeline-header">
                <h3>${h.escape(exp.role)}</h3>
                ${exp.period ? `<span class="cf-date">${h.escape(exp.period)}</span>` : ''}
              </div>
              <ul class="cf-bullets">
                ${(exp.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      ${education.length ? `
      <section class="cf-section cf-container">
        <h2 class="cf-section-title">Education & Credentials</h2>
        <div class="cf-edu-grid">
          ${education.map(edu => `
            <div class="cf-edu-card">
              <h3>${h.escape(edu.degree || 'Degree')}</h3>
              <p class="cf-institution">${h.escape(edu.institution)}</p>
              ${edu.period ? `<span class="cf-date">${h.escape(edu.period)}</span>` : ''}
              ${edu.score ? `<div class="cf-score">${h.escape(edu.score)}</div>` : ''}
              ${edu.details ? `<p class="cf-details">${h.escape(edu.details)}</p>` : ''}
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      ${certs.length ? `
      <section class="cf-section cf-container">
        <h2 class="cf-section-title">Achievements & Certifications</h2>
        <ul class="cf-bullets cf-certs-list">
          ${certs.map(c => `<li>${h.escape(c)}</li>`).join('')}
        </ul>
      </section>
      ` : ''}

      <footer class="cf-footer" id="cf-contact">
        <div class="cf-container cf-footer-inner">
          <div>
            <h3>Let's Connect</h3>
            <p>Get in touch for engineering collaborations, research, or full-time roles.</p>
            <p><a href="mailto:${h.escape(p.email)}">${h.escape(p.email)}</a></p>
          </div>
          <div class="cf-copyright">
            &copy; ${new Date().getFullYear()} ${h.escape(p.name)}. Generated via Resume-to-Portfolio.
          </div>
        </div>
      </footer>
    </div>
    `;
  },

  // --------------------------------------------------------------------------
  // 2. DEVDARK (Dark Developer)
  // --------------------------------------------------------------------------
  renderDevDark(p) {
    const h = this.helpers;
    const skillGroups = h.getSkillGroups(p.skills);
    const projects = p.projects || [];
    const experience = p.experience || [];
    const education = p.education || [];

    return `
    <div class="tpl-devdark">
      <div class="dd-glow-mesh"></div>
      <header class="dd-header">
        <div class="dd-container dd-nav-wrap">
          <div class="dd-prompt-brand">
            <span class="dd-prompt-symbol">&gt;_</span>
            <span class="dd-brand-text">${h.escape(p.name)}</span>
          </div>
          <nav class="dd-links">
            <a href="#dd-skills">&lt;skills/&gt;</a>
            <a href="#dd-projects">&lt;projects/&gt;</a>
            <a href="#dd-experience">&lt;experience/&gt;</a>
            <a href="#dd-contact">&lt;contact/&gt;</a>
          </nav>
        </div>
      </header>

      <section class="dd-hero dd-container">
        <div class="dd-badge-status"><span class="dd-pulse"></span> ONLINE // SYSTEM READY</div>
        <h1 class="dd-hero-name">${h.escape(p.name)}</h1>
        <div class="dd-headline-code">
          <code>const role = "${h.escape(p.headline)}";</code>
        </div>
        <p class="dd-bio">${h.escape(p.bio)}</p>

        <div class="dd-tech-metrics">
          <div class="dd-metric">
            <span class="dd-metric-num">${projects.length}</span>
            <span class="dd-metric-lbl">PROJECTS DEPLOYED</span>
          </div>
          <div class="dd-metric">
            <span class="dd-metric-num">${h.getSkillsList(p.skills).length}+</span>
            <span class="dd-metric-lbl">TECH STACK UNITS</span>
          </div>
          <div class="dd-metric">
            <span class="dd-metric-num">100%</span>
            <span class="dd-metric-lbl">CODE INTEGRITY</span>
          </div>
        </div>

        <div class="dd-actions">
          ${p.email ? `<a href="mailto:${h.escape(p.email)}" class="dd-btn-neon">Initiate Contact</a>` : ''}
          ${p.socials?.github ? `<a href="${h.escape(p.socials.github)}" target="_blank" class="dd-btn-dark">GitHub Profile</a>` : ''}
          ${p.socials?.linkedin ? `<a href="${h.escape(p.socials.linkedin)}" target="_blank" class="dd-btn-dark">LinkedIn</a>` : ''}
        </div>
      </section>

      <section class="dd-section dd-container" id="dd-skills">
        <div class="dd-section-header">
          <span class="dd-section-idx">01.</span>
          <h2>TECHNICAL ARSENAL</h2>
        </div>
        <div class="dd-skills-grid">
          ${skillGroups.map(g => `
            <div class="dd-card dd-skill-box">
              <div class="dd-card-top">
                <span class="dd-terminal-dot"></span>
                <span class="dd-card-title">${h.escape(g.category)}</span>
              </div>
              <div class="dd-tags-wrap">
                ${g.skills.map(s => `<span class="dd-badge">${h.escape(s)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="dd-section dd-container" id="dd-projects">
        <div class="dd-section-header">
          <span class="dd-section-idx">02.</span>
          <h2>REPOSITORIES & BUILDS</h2>
        </div>
        <div class="dd-projects-grid">
          ${projects.map(proj => `
            <div class="dd-card dd-proj-card">
              <div class="dd-proj-top">
                <div class="dd-proj-folder">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>
                </div>
                ${proj.link ? `<a href="${proj.link.startsWith('http') ? h.escape(proj.link) : 'https://github.com'}" target="_blank" class="dd-external-link"><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg></a>` : ''}
              </div>
              <h3 class="dd-proj-name">${h.escape(proj.title)}</h3>
              ${proj.tech ? `<div class="dd-proj-tech-line">${h.escape(proj.tech)}</div>` : ''}
              <ul class="dd-bullets">
                ${(proj.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>

      ${experience.length ? `
      <section class="dd-section dd-container" id="dd-experience">
        <div class="dd-section-header">
          <span class="dd-section-idx">03.</span>
          <h2>CAREER TELEMETRY</h2>
        </div>
        <div class="dd-timeline">
          ${experience.map(exp => `
            <div class="dd-card dd-timeline-card">
              <div class="dd-time-head">
                <h3>${h.escape(exp.role)}</h3>
                <span class="dd-period">${h.escape(exp.period || '')}</span>
              </div>
              <ul class="dd-bullets">
                ${(exp.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <footer class="dd-footer dd-container" id="dd-contact">
        <div class="dd-card dd-contact-box">
          <h2>EXECUTE CONTACT PROTOCOL</h2>
          <p>Available for backend, full-stack, and high-performance infrastructure teams.</p>
          <div class="dd-contact-pills">
            ${p.email ? `<a href="mailto:${h.escape(p.email)}" class="dd-pill">${h.escape(p.email)}</a>` : ''}
            ${p.location ? `<span class="dd-pill">${h.escape(p.location)}</span>` : ''}
          </div>
        </div>
      </footer>
    </div>
    `;
  },

  // --------------------------------------------------------------------------
  // 3. LUXE (Premium Editorial)
  // --------------------------------------------------------------------------
  renderLuxe(p) {
    const h = this.helpers;
    const skillGroups = h.getSkillGroups(p.skills);
    const projects = p.projects || [];
    const experience = p.experience || [];
    const education = p.education || [];

    return `
    <div class="tpl-luxe">
      <header class="lx-header">
        <div class="lx-container lx-header-inner">
          <span class="lx-logo-serif">${h.escape(p.name)}</span>
          <span class="lx-issue">FOLIO NO. ${new Date().getFullYear()}</span>
        </div>
      </header>

      <section class="lx-hero lx-container">
        <div class="lx-kicker">PERSONAL MONOGRAPH</div>
        <h1 class="lx-display-title">${h.escape(p.name)}</h1>
        <p class="lx-deck">${h.escape(p.headline)}</p>
        <hr class="lx-divider">
        <div class="lx-bio-cols">
          <div class="lx-bio-text">${h.escape(p.bio)}</div>
          <div class="lx-bio-sidebar">
            <div class="lx-spec-item">
              <span class="lx-spec-lbl">Location</span>
              <span class="lx-spec-val">${h.escape(p.location || 'Global')}</span>
            </div>
            <div class="lx-spec-item">
              <span class="lx-spec-lbl">Direct Correspondence</span>
              <span class="lx-spec-val"><a href="mailto:${h.escape(p.email)}">${h.escape(p.email)}</a></span>
            </div>
            ${p.socials?.linkedin ? `
              <div class="lx-spec-item">
                <span class="lx-spec-lbl">Network</span>
                <span class="lx-spec-val"><a href="${h.escape(p.socials.linkedin)}" target="_blank">LinkedIn &nearr;</a></span>
              </div>
            ` : ''}
          </div>
        </div>
      </section>

      <section class="lx-section lx-container">
        <div class="lx-section-mast">
          <span class="lx-num">I.</span>
          <h2 class="lx-section-heading">Curated Works</h2>
        </div>
        <div class="lx-projects-asym">
          ${projects.map((proj, idx) => `
            <article class="lx-project-item ${idx % 2 === 1 ? 'lx-offset' : ''}">
              <div class="lx-project-index">FEATURED WORK // 0${idx + 1}</div>
              <h3 class="lx-project-name">${h.escape(proj.title)}</h3>
              ${proj.tech ? `<div class="lx-project-materials">${h.escape(proj.tech)}</div>` : ''}
              <ul class="lx-prose-bullets">
                ${(proj.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
              ${proj.link ? `<a href="${proj.link.startsWith('http') ? h.escape(proj.link) : 'https://github.com'}" target="_blank" class="lx-view-link">Inspect Repository &rarr;</a>` : ''}
            </article>
          `).join('')}
        </div>
      </section>

      <section class="lx-section lx-container">
        <div class="lx-section-mast">
          <span class="lx-num">II.</span>
          <h2 class="lx-section-heading">Competencies & Knowledge</h2>
        </div>
        <div class="lx-skills-cols">
          ${skillGroups.map(g => `
            <div class="lx-skill-column">
              <h4>${h.escape(g.category)}</h4>
              <ul>
                ${g.skills.map(s => `<li>${h.escape(s)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>

      ${experience.length ? `
      <section class="lx-section lx-container">
        <div class="lx-section-mast">
          <span class="lx-num">III.</span>
          <h2 class="lx-section-heading">Chronology</h2>
        </div>
        <div class="lx-chronology">
          ${experience.map(exp => `
            <div class="lx-chrono-row">
              <div class="lx-chrono-meta">
                <h4>${h.escape(exp.role)}</h4>
                <span class="lx-chrono-date">${h.escape(exp.period || '')}</span>
              </div>
              <ul class="lx-prose-bullets">
                ${(exp.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <footer class="lx-footer lx-container">
        <div class="lx-footer-inner">
          <div class="lx-monogram">${h.escape(p.name)}</div>
          <p class="lx-colophon">Typeset in Editorial Serif. All credentials verified.</p>
        </div>
      </footer>
    </div>
    `;
  },

  // --------------------------------------------------------------------------
  // 4. BRUTALIST (Bold & Experimental)
  // --------------------------------------------------------------------------
  renderBrutalist(p) {
    const h = this.helpers;
    const skillGroups = h.getSkillGroups(p.skills);
    const projects = p.projects || [];
    const experience = p.experience || [];
    const education = p.education || [];

    return `
    <div class="tpl-brutalist">
      <div class="br-marquee">
        <div class="br-marquee-inner">
          PORTFOLIO ARCHIVE /// ${h.escape(p.name).toUpperCase()} /// ${h.escape(p.headline).toUpperCase()} /// STATUS: AVAILABLE ///
        </div>
      </div>

      <header class="br-header br-container">
        <div class="br-brand-box">${h.escape(p.name).toUpperCase()}</div>
        <div class="br-nav-tags">
          <a href="#br-skills" class="br-nav-tag">SKILLS</a>
          <a href="#br-projects" class="br-nav-tag">PROJECTS</a>
          <a href="#br-contact" class="br-nav-tag">CONTACT</a>
        </div>
      </header>

      <section class="br-hero br-container">
        <div class="br-hero-card">
          <span class="br-sticker">CV / PORTFOLIO</span>
          <h1 class="br-mega-title">${h.escape(p.name)}</h1>
          <div class="br-role-strip">${h.escape(p.headline)}</div>
          <p class="br-bio-prose">${h.escape(p.bio)}</p>
          <div class="br-btn-row">
            <a href="mailto:${h.escape(p.email)}" class="br-btn-solid">HIRE ME NOW!</a>
            ${p.socials?.github ? `<a href="${h.escape(p.socials.github)}" target="_blank" class="br-btn-alt">GITHUB</a>` : ''}
            ${p.socials?.linkedin ? `<a href="${h.escape(p.socials.linkedin)}" target="_blank" class="br-btn-alt">LINKEDIN</a>` : ''}
          </div>
        </div>
      </section>

      <section class="br-section br-container" id="br-skills">
        <div class="br-section-badge">01 // SKILL INVENTORY</div>
        <div class="br-skills-brick">
          ${h.getSkillsList(p.skills).map(s => `
            <div class="br-skill-brick">${h.escape(s)}</div>
          `).join('')}
        </div>
      </section>

      <section class="br-section br-container" id="br-projects">
        <div class="br-section-badge">02 // BUILDS & CASE STUDIES</div>
        <div class="br-projects-grid">
          ${projects.map((proj, idx) => `
            <div class="br-proj-card">
              <div class="br-proj-num">PROJECT #${idx + 1}</div>
              <h3 class="br-proj-title">${h.escape(proj.title)}</h3>
              ${proj.tech ? `<div class="br-proj-tech">${h.escape(proj.tech)}</div>` : ''}
              <ul class="br-proj-bullets">
                ${(proj.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
              ${proj.link ? `
                <a href="${proj.link.startsWith('http') ? h.escape(proj.link) : 'https://github.com'}" target="_blank" class="br-proj-action">
                  LAUNCH REPOSITORY &rarr;
                </a>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </section>

      ${experience.length ? `
      <section class="br-section br-container">
        <div class="br-section-badge">03 // TRACK RECORD</div>
        <div class="br-exp-stack">
          ${experience.map(exp => `
            <div class="br-exp-card">
              <div class="br-exp-top">
                <h3>${h.escape(exp.role)}</h3>
                <span class="br-tag">${h.escape(exp.period || '')}</span>
              </div>
              <ul class="br-proj-bullets">
                ${(exp.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <footer class="br-footer br-container" id="br-contact">
        <div class="br-footer-card">
          <h2>READY TO WORK.</h2>
          <p>Direct contact: ${h.escape(p.email)} | ${h.escape(p.phone || '')}</p>
        </div>
      </footer>
    </div>
    `;
  },

  // --------------------------------------------------------------------------
  // 5. AURORA (Glassmorphism)
  // --------------------------------------------------------------------------
  renderAurora(p) {
    const h = this.helpers;
    const skillGroups = h.getSkillGroups(p.skills);
    const projects = p.projects || [];
    const experience = p.experience || [];
    const education = p.education || [];

    return `
    <div class="tpl-aurora">
      <div class="au-blob au-blob-1"></div>
      <div class="au-blob au-blob-2"></div>
      <div class="au-blob au-blob-3"></div>

      <header class="au-header">
        <div class="au-container au-nav-glass">
          <div class="au-brand">${h.escape(p.name)}</div>
          <nav class="au-nav-links">
            <a href="#au-about">About</a>
            <a href="#au-skills">Skills</a>
            <a href="#au-projects">Projects</a>
            <a href="#au-contact">Contact</a>
          </nav>
        </div>
      </header>

      <section class="au-hero au-container" id="au-about">
        <div class="au-glass-card au-hero-glass">
          <div class="au-avatar-glow">
            <div class="au-initials">${h.escape((p.name || 'P').charAt(0))}</div>
          </div>
          <h1 class="au-title">${h.escape(p.name)}</h1>
          <p class="au-headline">${h.escape(p.headline)}</p>
          <p class="au-bio">${h.escape(p.bio)}</p>

          <div class="au-btn-group">
            <a href="mailto:${h.escape(p.email)}" class="au-btn-glow">Get In Touch</a>
            ${p.socials?.github ? `<a href="${h.escape(p.socials.github)}" target="_blank" class="au-btn-glass">GitHub</a>` : ''}
            ${p.socials?.linkedin ? `<a href="${h.escape(p.socials.linkedin)}" target="_blank" class="au-btn-glass">LinkedIn</a>` : ''}
          </div>
        </div>
      </section>

      <section class="au-section au-container" id="au-skills">
        <h2 class="au-section-title">Core Disciplines</h2>
        <div class="au-skills-grid">
          ${skillGroups.map(g => `
            <div class="au-glass-card au-skill-glass">
              <h3 class="au-cat-title">${h.escape(g.category)}</h3>
              <div class="au-tag-cloud">
                ${g.skills.map(s => `<span class="au-tag">${h.escape(s)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="au-section au-container" id="au-projects">
        <h2 class="au-section-title">Featured Creations</h2>
        <div class="au-projects-grid">
          ${projects.map(proj => `
            <div class="au-glass-card au-project-glass">
              <h3 class="au-proj-name">${h.escape(proj.title)}</h3>
              ${proj.tech ? `<div class="au-proj-tech">${h.escape(proj.tech)}</div>` : ''}
              <ul class="au-bullets">
                ${(proj.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
              ${proj.link ? `
                <div class="au-proj-foot">
                  <a href="${proj.link.startsWith('http') ? h.escape(proj.link) : 'https://github.com'}" target="_blank" class="au-link">Explore Code &rarr;</a>
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </section>

      ${experience.length ? `
      <section class="au-section au-container">
        <h2 class="au-section-title">Experience & History</h2>
        <div class="au-timeline">
          ${experience.map(exp => `
            <div class="au-glass-card au-exp-glass">
              <div class="au-exp-head">
                <h3>${h.escape(exp.role)}</h3>
                <span>${h.escape(exp.period || '')}</span>
              </div>
              <ul class="au-bullets">
                ${(exp.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <footer class="au-footer au-container" id="au-contact">
        <div class="au-glass-card au-footer-glass">
          <h3>Ready to start a project?</h3>
          <p><a href="mailto:${h.escape(p.email)}">${h.escape(p.email)}</a> • ${h.escape(p.location || 'India')}</p>
        </div>
      </footer>
    </div>
    `;
  },

  // --------------------------------------------------------------------------
  // 6. TERMINAL (Hacker / CLI)
  // --------------------------------------------------------------------------
  renderTerminal(p) {
    const h = this.helpers;
    const skillGroups = h.getSkillGroups(p.skills);
    const projects = p.projects || [];
    const experience = p.experience || [];
    const education = p.education || [];

    const userHandle = (p.name || 'user').toLowerCase().replace(/\s+/g, '_');

    return `
    <div class="tpl-terminal">
      <div class="tm-window">
        <div class="tm-titlebar">
          <div class="tm-buttons">
            <span class="tm-btn tm-close"></span>
            <span class="tm-btn tm-min"></span>
            <span class="tm-btn tm-max"></span>
          </div>
          <div class="tm-title">${userHandle}@portfolio-shell: ~ (bash)</div>
        </div>

        <div class="tm-body">
          <div class="tm-cmd-line">
            <span class="tm-prompt">${userHandle}@localhost:~$</span>
            <span class="tm-cmd">whoami</span>
          </div>
          <div class="tm-output">
            <div class="tm-ascii-banner">
=====================================================
  ${h.escape(p.name).toUpperCase()}
  ${h.escape(p.headline)}
=====================================================
            </div>
            <p>${h.escape(p.bio)}</p>
          </div>

          <div class="tm-cmd-line">
            <span class="tm-prompt">${userHandle}@localhost:~$</span>
            <span class="tm-cmd">cat contact_info.json</span>
          </div>
          <div class="tm-output tm-json">
{
  "name": "${h.escape(p.name)}",
  "email": "${h.escape(p.email)}",
  "phone": "${h.escape(p.phone || 'N/A')}",
  "location": "${h.escape(p.location || 'Remote')}",
  "github": "${h.escape(p.socials?.github || 'N/A')}",
  "linkedin": "${h.escape(p.socials?.linkedin || 'N/A')}"
}
          </div>

          <div class="tm-cmd-line">
            <span class="tm-prompt">${userHandle}@localhost:~$</span>
            <span class="tm-cmd">ls -la ./skills</span>
          </div>
          <div class="tm-output">
            ${skillGroups.map(g => `
              <div class="tm-skill-block">
                <span class="tm-cyan">[CATEGORY] ${h.escape(g.category)}</span>
                <div class="tm-skill-items">&gt; ${g.skills.map(s => h.escape(s)).join(' | ')}</div>
              </div>
            `).join('')}
          </div>

          <div class="tm-cmd-line">
            <span class="tm-prompt">${userHandle}@localhost:~$</span>
            <span class="tm-cmd">./run_showcase.sh --projects</span>
          </div>
          <div class="tm-output">
            ${projects.map((proj, idx) => `
              <div class="tm-proj-entry">
                <div class="tm-proj-header">
                  <span class="tm-green">&gt;&gt; [0${idx + 1}] ${h.escape(proj.title)}</span>
                  ${proj.tech ? `<span class="tm-yellow">(${h.escape(proj.tech)})</span>` : ''}
                </div>
                ${proj.link ? `<div class="tm-repo"><a href="${proj.link.startsWith('http') ? h.escape(proj.link) : 'https://github.com'}" target="_blank">${h.escape(proj.link)}</a></div>` : ''}
                <div class="tm-bullets">
                  ${(proj.bullets || []).map(b => `<div>* ${h.escape(b)}</div>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          ${experience.length ? `
          <div class="tm-cmd-line">
            <span class="tm-prompt">${userHandle}@localhost:~$</span>
            <span class="tm-cmd">history --experience</span>
          </div>
          <div class="tm-output">
            ${experience.map(exp => `
              <div class="tm-exp-block">
                <span class="tm-green">${h.escape(exp.role)}</span> [${h.escape(exp.period || '')}]
                ${(exp.bullets || []).map(b => `<div>  &gt; ${h.escape(b)}</div>`).join('')}
              </div>
            `).join('')}
          </div>
          ` : ''}

          <div class="tm-cmd-line">
            <span class="tm-prompt">${userHandle}@localhost:~$</span>
            <span class="tm-cursor">_</span>
          </div>
        </div>
      </div>
    </div>
    `;
  },

  // --------------------------------------------------------------------------
  // 7. POPFOLIO (Colorful & Creative)
  // --------------------------------------------------------------------------
  renderPopfolio(p) {
    const h = this.helpers;
    const skillGroups = h.getSkillGroups(p.skills);
    const projects = p.projects || [];
    const experience = p.experience || [];
    const education = p.education || [];

    return `
    <div class="tpl-popfolio">
      <header class="pop-header pop-container">
        <div class="pop-brand">
          <span class="pop-brand-dot"></span>
          <span>${h.escape(p.name)}</span>
        </div>
        <nav class="pop-nav">
          <a href="#pop-about" class="pop-nav-pill">About</a>
          <a href="#pop-skills" class="pop-nav-pill">Skills</a>
          <a href="#pop-projects" class="pop-nav-pill">Projects</a>
          <a href="#pop-contact" class="pop-nav-pill pop-nav-cta">Say Hi</a>
        </nav>
      </header>

      <section class="pop-hero pop-container" id="pop-about">
        <div class="pop-hero-box">
          <span class="pop-hello-badge">HELLO WORLD!</span>
          <h1 class="pop-title">I'm <span class="pop-gradient-text">${h.escape(p.name)}</span></h1>
          <p class="pop-subtitle">${h.escape(p.headline)}</p>
          <p class="pop-bio">${h.escape(p.bio)}</p>

          <div class="pop-btn-row">
            <a href="mailto:${h.escape(p.email)}" class="pop-btn-rainbow">Let's Build Something</a>
            ${p.socials?.github ? `<a href="${h.escape(p.socials.github)}" target="_blank" class="pop-btn-outline">GitHub</a>` : ''}
            ${p.socials?.linkedin ? `<a href="${h.escape(p.socials.linkedin)}" target="_blank" class="pop-btn-outline">LinkedIn</a>` : ''}
          </div>
        </div>
      </section>

      <section class="pop-section pop-container" id="pop-skills">
        <div class="pop-sec-pill">TOOLKIT & SUPERPOWERS</div>
        <div class="pop-skills-grid">
          ${skillGroups.map((g, idx) => `
            <div class="pop-skill-card pop-color-${(idx % 4) + 1}">
              <h3>${h.escape(g.category)}</h3>
              <div class="pop-tags">
                ${g.skills.map(s => `<span class="pop-tag">${h.escape(s)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="pop-section pop-container" id="pop-projects">
        <div class="pop-sec-pill">CREATIVE WORK & CODE</div>
        <div class="pop-projects-grid">
          ${projects.map((proj, idx) => `
            <div class="pop-proj-card pop-color-${((idx + 2) % 4) + 1}">
              <div class="pop-proj-top">
                <span class="pop-badge">PROJECT ${idx + 1}</span>
                ${proj.link ? `<a href="${proj.link.startsWith('http') ? h.escape(proj.link) : 'https://github.com'}" target="_blank" class="pop-icon-btn">&nearr;</a>` : ''}
              </div>
              <h3 class="pop-proj-title">${h.escape(proj.title)}</h3>
              ${proj.tech ? `<div class="pop-proj-tech">${h.escape(proj.tech)}</div>` : ''}
              <ul class="pop-bullets">
                ${(proj.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>

      ${experience.length ? `
      <section class="pop-section pop-container">
        <div class="pop-sec-pill">ADVENTURES & ROLES</div>
        <div class="pop-exp-grid">
          ${experience.map(exp => `
            <div class="pop-exp-card">
              <div class="pop-exp-head">
                <h3>${h.escape(exp.role)}</h3>
                <span class="pop-date">${h.escape(exp.period || '')}</span>
              </div>
              <ul class="pop-bullets">
                ${(exp.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <footer class="pop-footer pop-container" id="pop-contact">
        <div class="pop-footer-box">
          <h2>Got an exciting challenge?</h2>
          <p>Send an email to <a href="mailto:${h.escape(p.email)}">${h.escape(p.email)}</a></p>
        </div>
      </footer>
    </div>
    `;
  },

  // --------------------------------------------------------------------------
  // 8. SWISS (Grid-Based Professional)
  // --------------------------------------------------------------------------
  renderSwiss(p) {
    const h = this.helpers;
    const skillGroups = h.getSkillGroups(p.skills);
    const projects = p.projects || [];
    const experience = p.experience || [];
    const education = p.education || [];

    return `
    <div class="tpl-swiss">
      <header class="sw-header sw-grid">
        <div class="sw-col-4 sw-brand">${h.escape(p.name).toUpperCase()}</div>
        <div class="sw-col-8 sw-meta-top">
          <span>CURRICULUM VITAE</span>
          <span>${h.escape(p.location || 'GLOBAL')}</span>
          <span>EDITION ${new Date().getFullYear()}</span>
        </div>
      </header>

      <section class="sw-hero sw-grid">
        <div class="sw-col-12 sw-hero-main">
          <div class="sw-red-bar"></div>
          <h1 class="sw-display-name">${h.escape(p.name)}</h1>
          <h2 class="sw-role-statement">${h.escape(p.headline)}</h2>
        </div>
        <div class="sw-col-4 sw-bio-label">
          <span class="sw-section-num">01</span>
          <h3>PROFILE</h3>
        </div>
        <div class="sw-col-8 sw-bio-body">
          <p>${h.escape(p.bio)}</p>
          <div class="sw-contact-line">
            <a href="mailto:${h.escape(p.email)}" class="sw-link-bold">${h.escape(p.email)}</a>
            ${p.phone ? `<span>${h.escape(p.phone)}</span>` : ''}
          </div>
        </div>
      </section>

      <section class="sw-section sw-grid">
        <div class="sw-col-4">
          <span class="sw-section-num">02</span>
          <h3>SYSTEM & SKILLS</h3>
        </div>
        <div class="sw-col-8">
          <div class="sw-skills-table">
            ${skillGroups.map(g => `
              <div class="sw-skill-row">
                <div class="sw-skill-cat">${h.escape(g.category)}</div>
                <div class="sw-skill-list">${g.skills.map(s => h.escape(s)).join(' / ')}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="sw-section sw-grid">
        <div class="sw-col-4">
          <span class="sw-section-num">03</span>
          <h3>APPLIED WORK</h3>
        </div>
        <div class="sw-col-8">
          <div class="sw-projects-column">
            ${projects.map((proj, idx) => `
              <div class="sw-project-entry">
                <div class="sw-proj-header">
                  <span class="sw-idx">N° ${idx + 1}</span>
                  <h4>${h.escape(proj.title)}</h4>
                </div>
                ${proj.tech ? `<div class="sw-tech-stack">${h.escape(proj.tech)}</div>` : ''}
                <ul class="sw-bullets">
                  ${(proj.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
                </ul>
                ${proj.link ? `
                  <div class="sw-proj-link">
                    <a href="${proj.link.startsWith('http') ? h.escape(proj.link) : 'https://github.com'}" target="_blank">SOURCE CODE DOCUMENTATION &rarr;</a>
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      ${experience.length ? `
      <section class="sw-section sw-grid">
        <div class="sw-col-4">
          <span class="sw-section-num">04</span>
          <h3>CHRONOLOGY</h3>
        </div>
        <div class="sw-col-8">
          ${experience.map(exp => `
            <div class="sw-exp-row">
              <div class="sw-exp-head">
                <h4>${h.escape(exp.role)}</h4>
                <span>${h.escape(exp.period || '')}</span>
              </div>
              <ul class="sw-bullets">
                ${(exp.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <footer class="sw-footer sw-grid">
        <div class="sw-col-12 sw-footer-inner">
          <div>INTERNATIONAL TYPOGRAPHIC SYSTEM // ARCHIVAL RECORD</div>
          <div>&copy; ${h.escape(p.name)}</div>
        </div>
      </footer>
    </div>
    `;
  },

  // --------------------------------------------------------------------------
  // 9. ORBIT (3D Interactive)
  // --------------------------------------------------------------------------
  renderOrbit(p) {
    const h = this.helpers;
    const skillGroups = h.getSkillGroups(p.skills);
    const projects = p.projects || [];
    const experience = p.experience || [];
    const education = p.education || [];

    return `
    <div class="tpl-orbit">
      <div class="orb-space-grid"></div>
      <div class="orb-sun-glow"></div>

      <header class="orb-header orb-container">
        <div class="orb-logo">
          <span class="orb-ring"></span>
          <span>${h.escape(p.name)}</span>
        </div>
        <nav class="orb-nav">
          <a href="#orb-skills">Disciplines</a>
          <a href="#orb-projects">Works</a>
          <a href="#orb-contact">Contact</a>
        </nav>
      </header>

      <section class="orb-hero orb-container">
        <div class="orb-3d-card orb-hero-card">
          <div class="orb-tag-pulse">SPATIAL PORTFOLIO</div>
          <h1 class="orb-hero-title">${h.escape(p.name)}</h1>
          <p class="orb-headline">${h.escape(p.headline)}</p>
          <p class="orb-bio">${h.escape(p.bio)}</p>

          <div class="orb-stats-strip">
            <div class="orb-stat-card">
              <span class="orb-num">${projects.length}</span>
              <span class="orb-lbl">BUILDS</span>
            </div>
            <div class="orb-stat-card">
              <span class="orb-num">${h.getSkillsList(p.skills).length}</span>
              <span class="orb-lbl">SKILLS</span>
            </div>
            <div class="orb-stat-card">
              <span class="orb-num">4D</span>
              <span class="orb-lbl">PERSPECTIVE</span>
            </div>
          </div>

          <div class="orb-btn-row">
            <a href="mailto:${h.escape(p.email)}" class="orb-btn-primary">Initiate Comms</a>
            ${p.socials?.github ? `<a href="${h.escape(p.socials.github)}" target="_blank" class="orb-btn-sec">GitHub &nearr;</a>` : ''}
            ${p.socials?.linkedin ? `<a href="${h.escape(p.socials.linkedin)}" target="_blank" class="orb-btn-sec">LinkedIn &nearr;</a>` : ''}
          </div>
        </div>
      </section>

      <section class="orb-section orb-container" id="orb-skills">
        <h2 class="orb-sec-heading">GRAVITY CORE // SKILLS</h2>
        <div class="orb-skills-grid">
          ${skillGroups.map(g => `
            <div class="orb-3d-card orb-skill-card">
              <h3>${h.escape(g.category)}</h3>
              <div class="orb-chips">
                ${g.skills.map(s => `<span class="orb-chip">${h.escape(s)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="orb-section orb-container" id="orb-projects">
        <h2 class="orb-sec-heading">ORBITAL PROJECTS</h2>
        <div class="orb-projects-grid">
          ${projects.map(proj => `
            <div class="orb-3d-card orb-proj-card">
              <div class="orb-proj-top">
                <span class="orb-status-dot"></span>
                <h3 class="orb-proj-title">${h.escape(proj.title)}</h3>
              </div>
              ${proj.tech ? `<div class="orb-proj-tech">${h.escape(proj.tech)}</div>` : ''}
              <ul class="orb-bullets">
                ${(proj.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
              ${proj.link ? `
                <div class="orb-proj-footer">
                  <a href="${proj.link.startsWith('http') ? h.escape(proj.link) : 'https://github.com'}" target="_blank" class="orb-glow-link">Launch Code Repo &rarr;</a>
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </section>

      ${experience.length ? `
      <section class="orb-section orb-container">
        <h2 class="orb-sec-heading">MISSION LOG // EXPERIENCE</h2>
        <div class="orb-exp-list">
          ${experience.map(exp => `
            <div class="orb-3d-card orb-exp-card">
              <div class="orb-exp-head">
                <h3>${h.escape(exp.role)}</h3>
                <span>${h.escape(exp.period || '')}</span>
              </div>
              <ul class="orb-bullets">
                ${(exp.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <footer class="orb-footer orb-container" id="orb-contact">
        <div class="orb-3d-card orb-contact-card">
          <h2>ENTER COMM CHANNEL</h2>
          <p><a href="mailto:${h.escape(p.email)}">${h.escape(p.email)}</a></p>
        </div>
      </footer>
    </div>
    `;
  },

  // --------------------------------------------------------------------------
  // 10. BENTO (Modern Bento Grid)
  // --------------------------------------------------------------------------
  renderBento(p) {
    const h = this.helpers;
    const skillGroups = h.getSkillGroups(p.skills);
    const projects = p.projects || [];
    const experience = p.experience || [];
    const education = p.education || [];
    const allSkills = h.getSkillsList(p.skills);

    return `
    <div class="tpl-bento">
      <header class="bn-header bn-container">
        <div class="bn-brand">
          <div class="bn-avatar-sq">${h.escape((p.name || 'B').charAt(0))}</div>
          <div>
            <div class="bn-name">${h.escape(p.name)}</div>
            <div class="bn-status-tiny"><span class="bn-pulse-dot"></span> Available for projects</div>
          </div>
        </div>
        <div class="bn-nav-pills">
          <a href="mailto:${h.escape(p.email)}" class="bn-btn-hire">Contact Me</a>
        </div>
      </header>

      <main class="bn-container bn-grid">
        <!-- Card 1: Large Intro Card (span 8) -->
        <div class="bn-card bn-col-8 bn-intro-card">
          <div class="bn-card-label">PROFESSIONAL PROFILE</div>
          <h1 class="bn-title">${h.escape(p.name)}</h1>
          <h2 class="bn-headline">${h.escape(p.headline)}</h2>
          <p class="bn-bio">${h.escape(p.bio)}</p>
          <div class="bn-meta-tags">
            ${p.location ? `<span class="bn-tag">${h.escape(p.location)}</span>` : ''}
            ${p.email ? `<span class="bn-tag">${h.escape(p.email)}</span>` : ''}
            ${p.phone ? `<span class="bn-tag">${h.escape(p.phone)}</span>` : ''}
          </div>
        </div>

        <!-- Card 2: Quick Metrics / Stats Card (span 4) -->
        <div class="bn-card bn-col-4 bn-stats-card">
          <div class="bn-card-label">KEY STATS</div>
          <div class="bn-stat-item">
            <span class="bn-stat-big">${projects.length}</span>
            <span class="bn-stat-desc">Featured Projects</span>
          </div>
          <div class="bn-stat-item">
            <span class="bn-stat-big">${allSkills.length}+</span>
            <span class="bn-stat-desc">Technical Skills</span>
          </div>
          <div class="bn-stat-item">
            <span class="bn-stat-big">${education[0] ? h.escape(education[0].institution.split(',')[0]) : 'Degree'}</span>
            <span class="bn-stat-desc">Academic Background</span>
          </div>
        </div>

        <!-- Card 3: Skills Cloud Bento Card (span 6) -->
        <div class="bn-card bn-col-6 bn-skills-card">
          <div class="bn-card-label">TECHNICAL COMPETENCIES</div>
          <div class="bn-skills-categories">
            ${skillGroups.map(g => `
              <div class="bn-cat-group">
                <span class="bn-cat-badge">${h.escape(g.category)}</span>
                <div class="bn-tag-cloud">
                  ${g.skills.map(s => `<span class="bn-chip">${h.escape(s)}</span>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Card 4: Socials & Connect (span 6) -->
        <div class="bn-card bn-col-6 bn-connect-card">
          <div class="bn-card-label">DIRECT CHANNELS</div>
          <div class="bn-social-grid">
            ${p.socials?.github ? `
              <a href="${h.escape(p.socials.github)}" target="_blank" class="bn-social-box">
                <span class="bn-soc-title">GitHub</span>
                <span class="bn-soc-sub">View Repositories &nearr;</span>
              </a>
            ` : ''}
            ${p.socials?.linkedin ? `
              <a href="${h.escape(p.socials.linkedin)}" target="_blank" class="bn-social-box">
                <span class="bn-soc-title">LinkedIn</span>
                <span class="bn-soc-sub">Connect Professionally &nearr;</span>
              </a>
            ` : ''}
            ${p.socials?.leetcode ? `
              <a href="${h.escape(p.socials.leetcode)}" target="_blank" class="bn-social-box">
                <span class="bn-soc-title">LeetCode</span>
                <span class="bn-soc-sub">Problem Solving &nearr;</span>
              </a>
            ` : ''}
            <a href="mailto:${h.escape(p.email)}" class="bn-social-box bn-highlight">
              <span class="bn-soc-title">Direct Email</span>
              <span class="bn-soc-sub">${h.escape(p.email)} &nearr;</span>
            </a>
          </div>
        </div>

        <!-- Card 5: Full Width Projects Showcase (span 12) -->
        <div class="bn-card bn-col-12 bn-projects-card">
          <div class="bn-card-label">FEATURED PROJECTS & CODE</div>
          <div class="bn-proj-grid">
            ${projects.map((proj, idx) => `
              <div class="bn-proj-item">
                <div class="bn-proj-head">
                  <h3>${h.escape(proj.title)}</h3>
                  ${proj.link ? `<a href="${proj.link.startsWith('http') ? h.escape(proj.link) : 'https://github.com'}" target="_blank" class="bn-link-btn">Code &rarr;</a>` : ''}
                </div>
                ${proj.tech ? `<div class="bn-proj-tech">${h.escape(proj.tech)}</div>` : ''}
                <ul class="bn-bullets">
                  ${(proj.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </div>

        ${experience.length ? `
        <!-- Card 6: Experience Bento (span 7) -->
        <div class="bn-card bn-col-7 bn-exp-card">
          <div class="bn-card-label">EXPERIENCE & LEADERSHIP</div>
          <div class="bn-exp-list">
            ${experience.map(exp => `
              <div class="bn-exp-entry">
                <div class="bn-exp-top">
                  <h4>${h.escape(exp.role)}</h4>
                  <span class="bn-period">${h.escape(exp.period || '')}</span>
                </div>
                <ul class="bn-bullets">
                  ${(exp.bullets || []).map(b => `<li>${h.escape(b)}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </div>
        ` : ''}

        ${education.length ? `
        <!-- Card 7: Education Bento (span 5) -->
        <div class="bn-card bn-col-5 bn-edu-card">
          <div class="bn-card-label">ACADEMIC CREDENTIALS</div>
          ${education.map(edu => `
            <div class="bn-edu-entry">
              <h4>${h.escape(edu.degree || 'Degree')}</h4>
              <p class="bn-edu-inst">${h.escape(edu.institution)}</p>
              ${edu.period ? `<span class="bn-period">${h.escape(edu.period)}</span>` : ''}
              ${edu.score ? `<div class="bn-score-pill">${h.escape(edu.score)}</div>` : ''}
              ${edu.details ? `<p class="bn-edu-details">${h.escape(edu.details)}</p>` : ''}
            </div>
          `).join('')}
        </div>
        ` : ''}
      </main>

      <footer class="bn-footer bn-container">
        <div class="bn-footer-inner">
          <div>&copy; ${new Date().getFullYear()} ${h.escape(p.name)}. Designed in Bento Grid.</div>
          <div><a href="mailto:${h.escape(p.email)}">${h.escape(p.email)}</a></div>
        </div>
      </footer>
    </div>
    `;
  },

  // Main render dispatcher
  render(templateId, profile) {
    if (!profile) return '<p>No profile data available.</p>';
    const id = (templateId || 'cleanfolio').toLowerCase();

    switch (id) {
      case 'cleanfolio': return this.renderCleanfolio(profile);
      case 'devdark': return this.renderDevDark(profile);
      case 'luxe': return this.renderLuxe(profile);
      case 'brutalist': return this.renderBrutalist(profile);
      case 'aurora': return this.renderAurora(profile);
      case 'terminal': return this.renderTerminal(profile);
      case 'popfolio': return this.renderPopfolio(profile);
      case 'swiss': return this.renderSwiss(profile);
      case 'orbit': return this.renderOrbit(profile);
      case 'bento': return this.renderBento(profile);
      default: return this.renderCleanfolio(profile);
    }
  }
};
