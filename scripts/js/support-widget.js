const SUPPORT_BUBBLE_KEY = 'tablefor.one.supportBubbleDismissed.v2';
const SUPPORT_WIDGET_URL = 'https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js';
let supportWidgetLoading = null;

function findAndClickSupportWidget() {
  const widgetButton = document.querySelector('#bmc-wbtn');
  if (!widgetButton) return false;
  widgetButton.click();
  return true;
}

function loadSupportWidget() {
  if (supportWidgetLoading) return supportWidgetLoading;

  supportWidgetLoading = new Promise(resolve => {
    const existing = document.querySelector(`script[src="${SUPPORT_WIDGET_URL}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(true), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = SUPPORT_WIDGET_URL;
    script.defer = true;
    script.dataset.name = 'BMC-Widget';
    script.dataset.cfasync = 'false';
    script.dataset.id = 'liam223';
    script.dataset.description = 'Support me on Buy me a coffee!';
    script.dataset.message = '';
    script.dataset.color = '#BD5FFF';
    script.dataset.position = 'left';
    script.setAttribute('data-x_margin', '18');
    script.setAttribute('data-y_margin', '18');
    script.addEventListener('load', () => resolve(true), { once: true });
    script.addEventListener('error', () => resolve(false), { once: true });
    document.body.appendChild(script);
  });

  return supportWidgetLoading;
}

async function openSupportWidget() {
  if (findAndClickSupportWidget()) return;

  const loaded = await loadSupportWidget();
  if (!loaded) {
    window.open('https://www.buymeacoffee.com/liam223', '_blank', 'noopener,noreferrer');
    return;
  }

  for (let attempt = 0; attempt < 20; attempt += 1) {
    if (findAndClickSupportWidget()) return;
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  window.open('https://www.buymeacoffee.com/liam223', '_blank', 'noopener,noreferrer');
}

function initSupportBubble() {
  const wrapper = document.getElementById('supportBubbleWrapper');
  if (!wrapper) return;

  let dismissed = false;
  try { dismissed = localStorage.getItem(SUPPORT_BUBBLE_KEY) === 'true'; } catch {}
  if (dismissed) {
    wrapper.style.display = 'none';
    return;
  }

  const updateVisibility = () => {
    wrapper.classList.toggle('is-visible', window.scrollY > 420);
  };
  updateVisibility();
  window.addEventListener('scroll', updateVisibility, { passive: true });

  const bubbleButton = document.getElementById('supportBubbleButton');
  const closeButton = document.getElementById('supportBubbleClose');

  if (bubbleButton) {
    bubbleButton.addEventListener('click', event => {
      event.preventDefault();
      openSupportWidget();
    });
  }

  if (!closeButton) return;
  closeButton.addEventListener('click', event => {
    event.stopPropagation();
    wrapper.style.display = 'none';
    try { localStorage.setItem(SUPPORT_BUBBLE_KEY, 'true'); } catch {}
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSupportBubble, { once: true });
} else {
  initSupportBubble();
}
