/**
 * Portfolio Generator Bridge
 * Dispatches profile data to the chosen template renderer inside #portfolioRenderArea.
 */

const PORTFOLIO_GENERATOR = {
  render(profile, templateId = 'cleanfolio') {
    if (!profile) return;

    // Document Title
    document.title = `${profile.name} — Portfolio (${templateId})`;

    const container = document.getElementById('portfolioRenderArea');
    if (!container) return;

    if (typeof PORTFOLIO_TEMPLATES !== 'undefined') {
      container.innerHTML = PORTFOLIO_TEMPLATES.render(templateId, profile);
    } else {
      console.error('PORTFOLIO_TEMPLATES is not loaded.');
      container.innerHTML = '<p class="empty-state">Error: Portfolio template engine not loaded.</p>';
    }
  }
};
