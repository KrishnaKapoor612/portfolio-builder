/**
 * Main Application Controller
 * Handles Upload, Parsing, 10-Template Selection, Live Editing Studio, Persistence & Export.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Application State
  let currentProfile = null;
  let selectedTemplateId = localStorage.getItem('r2p_active_template') || 'cleanfolio';

  // Restore saved profile if available
  try {
    const saved = localStorage.getItem('r2p_saved_profile');
    if (saved) {
      currentProfile = JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Could not parse saved profile from localStorage', e);
  }

  // DOM Elements - Shell & Navigation
  const htmlRoot = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const printResumeBtn = document.getElementById('printResumeBtn');
  const landingSection = document.getElementById('landingSection');
  const templateSelectionSection = document.getElementById('templateSelectionSection');
  const portfolioSection = document.getElementById('portfolioSection');
  const studioFloatingBar = document.getElementById('studioFloatingBar');
  const activeStyleIndicator = document.getElementById('activeStyleIndicator');
  const selectedTemplateBadge = document.getElementById('selectedTemplateBadge');
  const openTemplateSwitcherBtn = document.getElementById('openTemplateSwitcherBtn');
  const continueToPortfolioBtn = document.getElementById('continueToPortfolioBtn');
  const templatesGrid = document.getElementById('templatesGrid');
  const uploadAnotherBtn = document.getElementById('uploadAnotherBtn');
  const exportAwsZipBtn = document.getElementById('exportAwsZipBtn');
  const toastMsg = document.getElementById('toastMsg');

  // Upload & Drag-and-Drop Elements
  const dropzone = document.getElementById('mainDropzone');
  const fileInput = document.getElementById('pdfFileInput');
  const browseFilesBtn = document.getElementById('browseFilesBtn');
  const trySampleBtn = document.getElementById('trySampleBtn');
  const openPasteModalBtn = document.getElementById('openPasteModalBtn');
  const parseStatusLoader = document.getElementById('parseStatusLoader');
  const parseStatusText = document.getElementById('parseStatusText');

  // Modals
  const pasteModal = document.getElementById('pasteModal');
  const closePasteModalBtn = document.getElementById('closePasteModalBtn');
  const pasteResumeText = document.getElementById('pasteResumeText');
  const parsePastedTextBtn = document.getElementById('parsePastedTextBtn');

  const templatePreviewModal = document.getElementById('templatePreviewModal');
  const closePreviewModalBtn = document.getElementById('closePreviewModalBtn');
  const previewModalTitle = document.getElementById('previewModalTitle');
  const previewModalCategory = document.getElementById('previewModalCategory');
  const previewModalBody = document.getElementById('previewModalBody');
  const selectFromPreviewBtn = document.getElementById('selectFromPreviewBtn');
  let previewingTemplateId = 'cleanfolio';

  const editModal = document.getElementById('editModal');
  const openEditModalBtn = document.getElementById('openEditModalBtn');
  const closeEditModalBtn = document.getElementById('closeEditModalBtn');
  const cancelEditModalBtn = document.getElementById('cancelEditModalBtn');
  const editProfileForm = document.getElementById('editProfileForm');

  // Dynamic Repeater Containers & Buttons in Edit Studio
  const skillsEditorContainer = document.getElementById('skillsEditorContainer');
  const btnAddSkillCategory = document.getElementById('btnAddSkillCategory');
  const projectsEditorContainer = document.getElementById('projectsEditorContainer');
  const btnAddProject = document.getElementById('btnAddProject');
  const experienceEditorContainer = document.getElementById('experienceEditorContainer');
  const btnAddExperience = document.getElementById('btnAddExperience');
  const educationEditorContainer = document.getElementById('educationEditorContainer');
  const btnAddEducation = document.getElementById('btnAddEducation');

  // --- 1. Theme Management ---
  const savedTheme = localStorage.getItem('r2p_theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const active = htmlRoot.getAttribute('data-theme') || 'dark';
      setTheme(active === 'dark' ? 'light' : 'dark');
    });
  }

  function setTheme(t) {
    htmlRoot.setAttribute('data-theme', t);
    localStorage.setItem('r2p_theme', t);
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = t === 'dark' 
        ? `<svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`
        : `<svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>`;
    }
  }

  // --- 2. Drag & Drop and File Selection ---
  if (browseFilesBtn && fileInput) {
    browseFilesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput.click();
    });
  }

  if (dropzone && fileInput) {
    dropzone.addEventListener('click', () => fileInput.click());

    ['dragenter', 'dragover'].forEach(name => {
      dropzone.addEventListener(name, (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach(name => {
      dropzone.addEventListener(name, (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
      });
    });

    dropzone.addEventListener('drop', (e) => {
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFile(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFile(e.target.files[0]);
      }
    });
  }

  // Sample Resume 1-Click Test
  if (trySampleBtn) {
    trySampleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      processResumeText(SAMPLE_RESUME_TEXT, "Sample Tech Resume");
    });
  }

  // Paste Text Modal Triggers
  if (openPasteModalBtn) {
    openPasteModalBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(pasteModal);
    });
  }

  if (closePasteModalBtn) {
    closePasteModalBtn.addEventListener('click', () => closeModal(pasteModal));
  }

  if (parsePastedTextBtn && pasteResumeText) {
    parsePastedTextBtn.addEventListener('click', () => {
      const text = pasteResumeText.value.trim();
      if (!text) {
        alert("Please paste your resume text first.");
        return;
      }
      closeModal(pasteModal);
      processResumeText(text, "Pasted Resume");
    });
  }

  // --- 3. Processing & Parsing Engine ---
  async function handleFile(file) {
    showLoader(true, `Reading "${file.name}"...`);
    try {
      let text = "";
      if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        text = await RESUME_PARSER.extractTextFromPDF(file);
      } else {
        text = await file.text();
      }

      if (!text || text.trim().length < 20) {
        throw new Error("Unable to extract readable text. Ensure your PDF has selectable text (not a scanned flat image).");
      }

      processResumeText(text, file.name);
    } catch (err) {
      console.error(err);
      showLoader(false);
      alert("Error parsing resume: " + err.message);
    }
  }

  function processResumeText(rawText, sourceName) {
    showLoader(true, "Extracting skills, experience, and projects...");
    setTimeout(() => {
      try {
        currentProfile = RESUME_PARSER.parse(rawText);
        saveProfileState();

        showLoader(false);
        renderTemplateSelector();
        showTemplateSelectionView();
        showToast(`Resume parsed for ${currentProfile.name}. Choose your portfolio style!`);
      } catch (err) {
        showLoader(false);
        console.error(err);
        alert("Parsing failed: " + err.message);
      }
    }, 500);
  }

  function showLoader(show, text = "") {
    if (!parseStatusLoader) return;
    if (show) {
      parseStatusLoader.classList.add('active');
      if (parseStatusText) parseStatusText.textContent = text;
      if (dropzone) dropzone.style.opacity = '0.4';
    } else {
      parseStatusLoader.classList.remove('active');
      if (dropzone) dropzone.style.opacity = '1';
    }
  }

  function saveProfileState() {
    if (!currentProfile) return;
    try {
      localStorage.setItem('r2p_saved_profile', JSON.stringify(currentProfile));
    } catch (e) {
      console.warn('Could not save profile to localStorage', e);
    }
  }

  // --- 4. View Switching System ---
  function showLandingView() {
    if (landingSection) landingSection.style.display = 'block';
    if (templateSelectionSection) templateSelectionSection.style.display = 'none';
    if (portfolioSection) portfolioSection.style.display = 'none';
    if (studioFloatingBar) studioFloatingBar.style.display = 'none';
    document.body.classList.remove('portfolio-active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showTemplateSelectionView() {
    if (landingSection) landingSection.style.display = 'none';
    if (templateSelectionSection) templateSelectionSection.style.display = 'block';
    if (portfolioSection) portfolioSection.style.display = 'none';
    if (studioFloatingBar) studioFloatingBar.style.display = 'none';
    document.body.classList.remove('portfolio-active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showPortfolioView() {
    if (landingSection) landingSection.style.display = 'none';
    if (templateSelectionSection) templateSelectionSection.style.display = 'none';
    if (portfolioSection) portfolioSection.style.display = 'block';
    if (studioFloatingBar) studioFloatingBar.style.display = 'flex';
    document.body.classList.add('portfolio-active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (uploadAnotherBtn) {
    uploadAnotherBtn.addEventListener('click', () => {
      showLandingView();
      if (fileInput) fileInput.value = '';
    });
  }

  if (openTemplateSwitcherBtn) {
    openTemplateSwitcherBtn.addEventListener('click', () => {
      renderTemplateSelector();
      showTemplateSelectionView();
    });
  }

  // --- 5. Template Selection Grid & Preview ---
  function renderTemplateSelector() {
    if (!templatesGrid || typeof PORTFOLIO_TEMPLATES === 'undefined') return;

    templatesGrid.innerHTML = PORTFOLIO_TEMPLATES.list.map(tpl => {
      const isSelected = tpl.id === selectedTemplateId;
      return `
        <div class="tpl-card ${isSelected ? 'selected' : ''}" data-template-id="${tpl.id}">
          <div class="tpl-card-badge-active">
            <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
            <span>Selected</span>
          </div>
          
          <div class="tpl-thumb thumb-${tpl.id}">
            <div class="th-bar"></div>
            <div class="th-block"></div>
            <div class="th-mini-grid">
              <div class="th-box"></div>
              <div class="th-box"></div>
            </div>
          </div>

          <div class="tpl-info">
            <div class="tpl-top-meta">
              <span class="tpl-name">${tpl.name}</span>
              <span class="tpl-cat">${tpl.category}</span>
            </div>
            <p class="tpl-desc">${tpl.description}</p>
            
            <div class="tpl-tags">
              ${tpl.tags.map(t => `<span class="tpl-tag-pill">${t}</span>`).join('')}
            </div>

            <div class="tpl-actions-row">
              <button type="button" class="btn-tpl-preview" data-preview-id="${tpl.id}">
                Preview
              </button>
              <button type="button" class="btn-tpl-select" data-select-id="${tpl.id}">
                ${isSelected ? 'Selected' : 'Select Style'}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    updateSelectedTemplateUI();
  }

  // Event Delegation for Template Cards Grid
  if (templatesGrid) {
    templatesGrid.addEventListener('click', (e) => {
      const previewBtn = e.target.closest('[data-preview-id]');
      if (previewBtn) {
        e.stopPropagation();
        const id = previewBtn.getAttribute('data-preview-id');
        openTemplatePreview(id);
        return;
      }

      const selectBtn = e.target.closest('[data-select-id]');
      if (selectBtn) {
        e.stopPropagation();
        const id = selectBtn.getAttribute('data-select-id');
        selectTemplate(id);
        return;
      }

      const card = e.target.closest('.tpl-card');
      if (card) {
        const id = card.getAttribute('data-template-id');
        selectTemplate(id);
      }
    });
  }

  function selectTemplate(tplId) {
    selectedTemplateId = tplId;
    localStorage.setItem('r2p_active_template', selectedTemplateId);
    updateSelectedTemplateUI();
    showToast(`Selected "${getTemplateName(tplId)}" style`);
  }

  function getTemplateName(tplId) {
    const tpl = PORTFOLIO_TEMPLATES.list.find(t => t.id === tplId);
    return tpl ? tpl.name : tplId;
  }

  function updateSelectedTemplateUI() {
    const cards = document.querySelectorAll('.tpl-card');
    cards.forEach(c => {
      const id = c.getAttribute('data-template-id');
      const isSelected = id === selectedTemplateId;
      c.classList.toggle('selected', isSelected);
      const btn = c.querySelector('.btn-tpl-select');
      if (btn) btn.textContent = isSelected ? 'Selected' : 'Select Style';
    });

    const name = getTemplateName(selectedTemplateId);
    if (selectedTemplateBadge) selectedTemplateBadge.textContent = name;
    if (activeStyleIndicator) activeStyleIndicator.textContent = `Style: ${name}`;
  }

  if (continueToPortfolioBtn) {
    continueToPortfolioBtn.addEventListener('click', () => {
      if (!currentProfile) {
        alert("Please upload a resume first.");
        showLandingView();
        return;
      }
      renderActivePortfolio();
      showPortfolioView();
    });
  }

  function renderActivePortfolio() {
    if (!currentProfile) return;
    PORTFOLIO_GENERATOR.render(currentProfile, selectedTemplateId);
    updateSelectedTemplateUI();
  }

  // --- 6. Template Preview Modal ---
  function openTemplatePreview(tplId) {
    previewingTemplateId = tplId;
    const tpl = PORTFOLIO_TEMPLATES.list.find(t => t.id === tplId);
    if (!tpl) return;

    if (previewModalTitle) previewModalTitle.textContent = `${tpl.name} — Preview`;
    if (previewModalCategory) previewModalCategory.textContent = tpl.category;

    // Use currentProfile or dummy sample if none loaded yet
    const profileToRender = currentProfile || RESUME_PARSER.parse(SAMPLE_RESUME_TEXT);
    if (previewModalBody) {
      previewModalBody.innerHTML = PORTFOLIO_TEMPLATES.render(tplId, profileToRender);
    }

    openModal(templatePreviewModal);
  }

  if (closePreviewModalBtn) {
    closePreviewModalBtn.addEventListener('click', () => closeModal(templatePreviewModal));
  }

  if (selectFromPreviewBtn) {
    selectFromPreviewBtn.addEventListener('click', () => {
      selectTemplate(previewingTemplateId);
      closeModal(templatePreviewModal);
      renderActivePortfolio();
      showPortfolioView();
    });
  }

  // --- 7. Comprehensive Profile Edit Studio ---
  if (openEditModalBtn) {
    openEditModalBtn.addEventListener('click', () => {
      if (!currentProfile) return;
      populateEditForm(currentProfile);
      openModal(editModal);
    });
  }

  if (closeEditModalBtn) {
    closeEditModalBtn.addEventListener('click', () => closeModal(editModal));
  }

  if (cancelEditModalBtn) {
    cancelEditModalBtn.addEventListener('click', () => closeModal(editModal));
  }

  // Tab switching in Edit Studio
  const tabButtons = document.querySelectorAll('.studio-tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.studio-tab-pane').forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const paneId = btn.getAttribute('data-tab');
      const pane = document.getElementById(paneId);
      if (pane) pane.classList.add('active');
    });
  });

  // Populate form with existing data
  function populateEditForm(p) {
    // Tab 1: Personal & Contact
    setVal('editName', p.name);
    setVal('editHeadline', p.headline);
    setVal('editBio', p.bio);
    setVal('editEmail', p.email);
    setVal('editPhone', p.phone);
    setVal('editLocation', p.location);

    // Tab 2: Social Links
    setVal('editSocialGithub', p.socials?.github);
    setVal('editSocialLinkedin', p.socials?.linkedin);
    setVal('editSocialLeetcode', p.socials?.leetcode);
    setVal('editSocialWebsite', p.socials?.website);

    // Tab 3: Skills
    renderSkillsEditor(p.skills || {});

    // Tab 4: Projects
    renderProjectsEditor(p.projects || []);

    // Tab 5: Experience & Education
    renderExperienceEditor(p.experience || []);
    renderEducationEditor(p.education || []);
  }

  // Skills Editor Repeater
  function renderSkillsEditor(skillsMap) {
    if (!skillsEditorContainer) return;
    const groups = PORTFOLIO_TEMPLATES.helpers.getSkillGroups(skillsMap);
    
    if (groups.length === 0) {
      groups.push({ category: 'Technical Skills', skills: [] });
    }

    skillsEditorContainer.innerHTML = groups.map((g, idx) => `
      <div class="repeater-card skill-group-item" data-skill-idx="${idx}">
        <div class="repeater-top">
          <span class="repeater-num">Skill Category #${idx + 1}</span>
          <button type="button" class="btn-remove-item btn-remove-skill-cat">&times; Remove Category</button>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 12px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label>Category Name</label>
            <input type="text" class="form-control skill-cat-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(g.category)}" required>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label>Skills (Comma-separated)</label>
            <input type="text" class="form-control skill-items-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(g.skills.join(', '))}" placeholder="e.g. Python, SQL, AWS, Docker">
          </div>
        </div>
      </div>
    `).join('');
  }

  if (btnAddSkillCategory && skillsEditorContainer) {
    btnAddSkillCategory.addEventListener('click', () => {
      const idx = skillsEditorContainer.children.length;
      const div = document.createElement('div');
      div.className = 'repeater-card skill-group-item';
      div.setAttribute('data-skill-idx', idx);
      div.innerHTML = `
        <div class="repeater-top">
          <span class="repeater-num">Skill Category #${idx + 1}</span>
          <button type="button" class="btn-remove-item btn-remove-skill-cat">&times; Remove Category</button>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 12px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label>Category Name</label>
            <input type="text" class="form-control skill-cat-input" placeholder="e.g. Cloud &amp; DevOps" required>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label>Skills (Comma-separated)</label>
            <input type="text" class="form-control skill-items-input" placeholder="e.g. AWS, Docker, Kubernetes">
          </div>
        </div>
      `;
      skillsEditorContainer.appendChild(div);
    });

    skillsEditorContainer.addEventListener('click', (e) => {
      if (e.target.closest('.btn-remove-skill-cat')) {
        const item = e.target.closest('.skill-group-item');
        if (item) item.remove();
      }
    });
  }

  // Projects Editor Repeater
  function renderProjectsEditor(projects) {
    if (!projectsEditorContainer) return;
    
    projectsEditorContainer.innerHTML = projects.map((p, idx) => `
      <div class="repeater-card project-item" data-proj-idx="${idx}">
        <div class="repeater-top">
          <span class="repeater-num">Project #${idx + 1}</span>
          <button type="button" class="btn-remove-item btn-remove-proj">&times; Remove Project</button>
        </div>
        <div style="display: grid; grid-template-columns: 2fr 1.5fr; gap: 12px; margin-bottom: 12px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label>Project Title *</label>
            <input type="text" class="form-control proj-title-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(p.title)}" required>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label>Technologies Used</label>
            <input type="text" class="form-control proj-tech-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(p.tech || '')}" placeholder="e.g. Python, SQL, Power BI">
          </div>
        </div>
        <div class="form-group" style="margin-bottom: 12px;">
          <label>Repository / Live URL</label>
          <input type="text" class="form-control proj-link-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(p.link || '')}" placeholder="https://github.com/username/project">
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label>Bullet Points (One bullet per line)</label>
          <textarea class="form-control proj-bullets-input" rows="4" placeholder="Enter achievements, impact, and engineering contributions...">${(p.bullets || []).join('\n')}</textarea>
        </div>
      </div>
    `).join('');
  }

  if (btnAddProject && projectsEditorContainer) {
    btnAddProject.addEventListener('click', () => {
      const idx = projectsEditorContainer.children.length;
      const div = document.createElement('div');
      div.className = 'repeater-card project-item';
      div.setAttribute('data-proj-idx', idx);
      div.innerHTML = `
        <div class="repeater-top">
          <span class="repeater-num">Project #${idx + 1}</span>
          <button type="button" class="btn-remove-item btn-remove-proj">&times; Remove Project</button>
        </div>
        <div style="display: grid; grid-template-columns: 2fr 1.5fr; gap: 12px; margin-bottom: 12px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label>Project Title *</label>
            <input type="text" class="form-control proj-title-input" placeholder="e.g. Distributed Cache Engine" required>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label>Technologies Used</label>
            <input type="text" class="form-control proj-tech-input" placeholder="e.g. Go, Redis, Docker">
          </div>
        </div>
        <div class="form-group" style="margin-bottom: 12px;">
          <label>Repository / Live URL</label>
          <input type="text" class="form-control proj-link-input" placeholder="https://github.com/username/project">
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label>Bullet Points (One bullet per line)</label>
          <textarea class="form-control proj-bullets-input" rows="3" placeholder="Enter achievements and contributions..."></textarea>
        </div>
      `;
      projectsEditorContainer.appendChild(div);
    });

    projectsEditorContainer.addEventListener('click', (e) => {
      if (e.target.closest('.btn-remove-proj')) {
        const item = e.target.closest('.project-item');
        if (item) item.remove();
      }
    });
  }

  // Experience & Education Editor Repeaters
  function renderExperienceEditor(expList) {
    if (!experienceEditorContainer) return;
    
    experienceEditorContainer.innerHTML = expList.map((e, idx) => `
      <div class="repeater-card exp-item" data-exp-idx="${idx}">
        <div class="repeater-top">
          <span class="repeater-num">Role #${idx + 1}</span>
          <button type="button" class="btn-remove-item btn-remove-exp">&times; Remove Role</button>
        </div>
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 12px; margin-bottom: 12px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label>Role &amp; Organization *</label>
            <input type="text" class="form-control exp-role-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(e.role)}" required>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label>Period / Dates</label>
            <input type="text" class="form-control exp-period-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(e.period || '')}" placeholder="e.g. 2024 – Present">
          </div>
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label>Role Responsibilities (One bullet per line)</label>
          <textarea class="form-control exp-bullets-input" rows="3">${(e.bullets || []).join('\n')}</textarea>
        </div>
      </div>
    `).join('');
  }

  if (btnAddExperience && experienceEditorContainer) {
    btnAddExperience.addEventListener('click', () => {
      const idx = experienceEditorContainer.children.length;
      const div = document.createElement('div');
      div.className = 'repeater-card exp-item';
      div.innerHTML = `
        <div class="repeater-top">
          <span class="repeater-num">Role #${idx + 1}</span>
          <button type="button" class="btn-remove-item btn-remove-exp">&times; Remove Role</button>
        </div>
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 12px; margin-bottom: 12px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label>Role &amp; Organization *</label>
            <input type="text" class="form-control exp-role-input" placeholder="e.g. Software Engineer at Company" required>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label>Period / Dates</label>
            <input type="text" class="form-control exp-period-input" placeholder="e.g. Jun 2024 – Present">
          </div>
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label>Role Responsibilities (One bullet per line)</label>
          <textarea class="form-control exp-bullets-input" rows="3" placeholder="Enter key deliverables..."></textarea>
        </div>
      `;
      experienceEditorContainer.appendChild(div);
    });

    experienceEditorContainer.addEventListener('click', (e) => {
      if (e.target.closest('.btn-remove-exp')) {
        const item = e.target.closest('.exp-item');
        if (item) item.remove();
      }
    });
  }

  function renderEducationEditor(eduList) {
    if (!educationEditorContainer) return;
    
    educationEditorContainer.innerHTML = eduList.map((edu, idx) => `
      <div class="repeater-card edu-item" data-edu-idx="${idx}">
        <div class="repeater-top">
          <span class="repeater-num">Education #${idx + 1}</span>
          <button type="button" class="btn-remove-item btn-remove-edu">&times; Remove Record</button>
        </div>
        <div style="display: grid; grid-template-columns: 1.5fr 1.5fr; gap: 12px; margin-bottom: 12px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label>Degree / Program *</label>
            <input type="text" class="form-control edu-degree-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(edu.degree || '')}" required>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label>Institution / University *</label>
            <input type="text" class="form-control edu-inst-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(edu.institution || '')}" required>
          </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label>Period</label>
            <input type="text" class="form-control edu-period-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(edu.period || '')}" placeholder="e.g. 2024 – 2028">
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label>CGPA / Score</label>
            <input type="text" class="form-control edu-score-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(edu.score || '')}" placeholder="e.g. CGPA: 8.44 / 10">
          </div>
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label>Coursework / Focus</label>
          <input type="text" class="form-control edu-details-input" value="${PORTFOLIO_TEMPLATES.helpers.escape(edu.details || '')}" placeholder="e.g. Data Structures, Cloud Computing">
        </div>
      </div>
    `).join('');
  }

  if (btnAddEducation && educationEditorContainer) {
    btnAddEducation.addEventListener('click', () => {
      const idx = educationEditorContainer.children.length;
      const div = document.createElement('div');
      div.className = 'repeater-card edu-item';
      div.innerHTML = `
        <div class="repeater-top">
          <span class="repeater-num">Education #${idx + 1}</span>
          <button type="button" class="btn-remove-item btn-remove-edu">&times; Remove Record</button>
        </div>
        <div style="display: grid; grid-template-columns: 1.5fr 1.5fr; gap: 12px; margin-bottom: 12px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label>Degree / Program *</label>
            <input type="text" class="form-control edu-degree-input" placeholder="e.g. B.Tech Computer Science" required>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label>Institution / University *</label>
            <input type="text" class="form-control edu-inst-input" placeholder="e.g. University Name" required>
          </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
          <div class="form-group" style="margin-bottom: 0;">
            <label>Period</label>
            <input type="text" class="form-control edu-period-input" placeholder="e.g. 2024 – 2028">
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label>CGPA / Score</label>
            <input type="text" class="form-control edu-score-input" placeholder="e.g. CGPA: 8.5 / 10">
          </div>
        </div>
      `;
      educationEditorContainer.appendChild(div);
    });

    educationEditorContainer.addEventListener('click', (e) => {
      if (e.target.closest('.btn-remove-edu')) {
        const item = e.target.closest('.edu-item');
        if (item) item.remove();
      }
    });
  }

  // Submit Handler for Profile Studio Form
  if (editProfileForm) {
    editProfileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!currentProfile) return;

      // 1. Personal & Contact
      currentProfile.name = getVal('editName') || currentProfile.name;
      currentProfile.headline = getVal('editHeadline') || currentProfile.headline;
      currentProfile.bio = getVal('editBio') || currentProfile.bio;
      currentProfile.email = getVal('editEmail') || currentProfile.email;
      currentProfile.phone = getVal('editPhone') || currentProfile.phone;
      currentProfile.location = getVal('editLocation') || currentProfile.location;

      // 2. Socials
      currentProfile.socials = currentProfile.socials || {};
      currentProfile.socials.github = getVal('editSocialGithub');
      currentProfile.socials.linkedin = getVal('editSocialLinkedin');
      currentProfile.socials.leetcode = getVal('editSocialLeetcode');
      currentProfile.socials.website = getVal('editSocialWebsite');

      // 3. Skills
      const updatedSkills = {};
      const skillCards = document.querySelectorAll('.skill-group-item');
      skillCards.forEach(card => {
        const catName = card.querySelector('.skill-cat-input')?.value.trim();
        const rawSkills = card.querySelector('.skill-items-input')?.value.trim();
        if (catName) {
          const items = rawSkills ? rawSkills.split(',').map(s => s.trim()).filter(Boolean) : [];
          updatedSkills[catName] = {
            category: catName,
            skills: items
          };
        }
      });
      if (Object.keys(updatedSkills).length > 0) {
        currentProfile.skills = updatedSkills;
      }

      // 4. Projects
      const updatedProjects = [];
      const projCards = document.querySelectorAll('.project-item');
      projCards.forEach(card => {
        const title = card.querySelector('.proj-title-input')?.value.trim();
        const tech = card.querySelector('.proj-tech-input')?.value.trim();
        const link = card.querySelector('.proj-link-input')?.value.trim();
        const rawBullets = card.querySelector('.proj-bullets-input')?.value || '';
        const bullets = rawBullets.split('\n').map(b => b.trim()).filter(Boolean);

        if (title) {
          updatedProjects.push({
            title,
            tech: tech || '',
            link: link || 'GitHub',
            bullets
          });
        }
      });
      currentProfile.projects = updatedProjects;

      // 5. Experience
      const updatedExp = [];
      const expCards = document.querySelectorAll('.exp-item');
      expCards.forEach(card => {
        const role = card.querySelector('.exp-role-input')?.value.trim();
        const period = card.querySelector('.exp-period-input')?.value.trim();
        const rawBullets = card.querySelector('.exp-bullets-input')?.value || '';
        const bullets = rawBullets.split('\n').map(b => b.trim()).filter(Boolean);

        if (role) {
          updatedExp.push({
            role,
            period: period || '',
            bullets
          });
        }
      });
      currentProfile.experience = updatedExp;

      // 6. Education
      const updatedEdu = [];
      const eduCards = document.querySelectorAll('.edu-item');
      eduCards.forEach(card => {
        const degree = card.querySelector('.edu-degree-input')?.value.trim();
        const institution = card.querySelector('.edu-inst-input')?.value.trim();
        const period = card.querySelector('.edu-period-input')?.value.trim();
        const score = card.querySelector('.edu-score-input')?.value.trim();
        const details = card.querySelector('.edu-details-input')?.value.trim();

        if (degree || institution) {
          updatedEdu.push({
            degree: degree || 'Degree',
            institution: institution || 'Institution',
            period: period || '',
            score: score || '',
            details: details || ''
          });
        }
      });
      currentProfile.education = updatedEdu;

      // Persist and re-render
      saveProfileState();
      renderActivePortfolio();
      closeModal(editModal);
      showToast("Profile credentials updated successfully!");
    });
  }

  // --- 8. Standalone Export ZIP for AWS S3 ---
  if (exportAwsZipBtn) {
    exportAwsZipBtn.addEventListener('click', async () => {
      if (!currentProfile) return;
      showToast(`Packaging standalone "${getTemplateName(selectedTemplateId)}" bundle for AWS S3...`);
      await PORTFOLIO_EXPORTER.downloadZip(currentProfile, selectedTemplateId);
      showToast("Downloaded portfolio ZIP! Ready for AWS S3 bucket hosting.");
    });
  }

  // --- 9. Print / PDF Export ---
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => window.print());
  }

  // --- 10. Modal Helpers ---
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  [pasteModal, templatePreviewModal, editModal].forEach(m => {
    if (m) {
      m.addEventListener('click', (e) => {
        if (e.target === m) closeModal(m);
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [pasteModal, templatePreviewModal, editModal].forEach(m => closeModal(m));
    }
  });

  function setVal(id, v) {
    const el = document.getElementById(id);
    if (el) el.value = v || '';
  }

  function getVal(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }

  function showToast(msg) {
    if (!toastMsg) return;
    toastMsg.textContent = msg;
    toastMsg.classList.add('show');
    setTimeout(() => toastMsg.classList.remove('show'), 3500);
  }

  // Auto-init: If user had an active session, render directly
  if (currentProfile) {
    renderTemplateSelector();
    renderActivePortfolio();
    showPortfolioView();
  }
});
