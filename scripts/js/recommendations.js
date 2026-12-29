(() => {
  const app = window.TableForOne ??= {};

  const recommendations = [
    {
      name: 'QR Code Generator',
      link: 'https://qr.tablefor.one',
      desc: 'Create and download QR codes for links and text.'
    }
  ];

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

      const icon = document.createElement('span');
      icon.className = 'tool-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
          <path d="M14 14h2v2h-2v-2Zm4 0h2v2h-2v-2Zm-4 4h2v2h-2v-2Zm4 0h2v2h-2v-2Z" fill="currentColor"/>
        </svg>`;
      const title = document.createElement('strong');
      title.textContent = tool.name;
      const arrow = document.createElement('span');
      arrow.textContent = '↗';
      arrow.setAttribute('aria-hidden', 'true');
      link.append(icon, title, arrow);

      const description = document.createElement('p');
      description.textContent = tool.desc;
      article.append(link);
      article.append(description);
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
