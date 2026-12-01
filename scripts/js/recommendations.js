(() => {
  const app = window.TableForOne ??= {};

  const recommendations = [];

  function renderRecommendations() {
    const toolsRoot = document.getElementById('tools-root');
    if (!toolsRoot) return;
    toolsRoot.replaceChildren();
    if (recommendations.length === 0) {
      const wip = document.createElement('p');
      wip.className = 'tools-wip';
      wip.textContent = 'WIP';
      toolsRoot.appendChild(wip);
      return;
    }
    recommendations.forEach(tool => {
      const article = document.createElement('article');
      article.className = 'tool-item';
      const link = document.createElement('a');
      link.href = tool.link;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = tool.name;
      const arrow = document.createElement('span');
      arrow.textContent = '↗';
      arrow.setAttribute('aria-hidden', 'true');
      link.appendChild(arrow);
      const description = document.createElement('p');
      description.textContent = tool.desc;
      article.append(link, description);
      if (tool.referral) {
        const referral = document.createElement('a');
        referral.className = 'referral';
        referral.href = tool.referral;
        referral.target = '_blank';
        referral.rel = 'noopener noreferrer';
        referral.textContent = 'My referral link ↗';
        article.appendChild(referral);
      }
      toolsRoot.appendChild(article);
    });
  }

  app.renderRecommendations = renderRecommendations;
})();
