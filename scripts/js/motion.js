(() => {
  const app = window.TableForOne ??= {};

  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const motionAnimations = new Set();

  function trackAnimation(animation) {
    motionAnimations.add(animation);
    const remove = () => motionAnimations.delete(animation);
    animation.finished.then(remove, remove);
  }

  function animateElement(element, delay = 0, keyframes, easing = 'cubic-bezier(.16,1,.3,1)') {
    if (!element || motionPreference.matches || !element.animate) return;
    const frames = keyframes || [
      { opacity: 0, transform: 'translateY(22px)', filter: 'blur(2px)' },
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' }
    ];
    const finalFrame = { ...frames[frames.length - 1] };
    const staticStyle = getComputedStyle(element);
    ['opacity', 'transform', 'filter'].forEach(property => {
      if (property in finalFrame) finalFrame[property] = staticStyle[property];
    });
    const animation = element.animate(
      [...frames.slice(0, -1), finalFrame],
      { duration: 1050, delay, easing, fill: 'both' }
    );
    trackAnimation(animation);
    animation.addEventListener('finish', () => animation.cancel(), { once: true });
  }
  function initMotion() {
    document.documentElement.classList.remove('motion-stuff');
    document.querySelectorAll('.site-header nav .nav-link, #theme-toggle').forEach((element, index) => {
      animateElement(element, index * 55, [
        { opacity: 0, transform: 'translateY(-10px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ]);
    });
    document.querySelectorAll('#hero-title > .title-line').forEach((element, index) => {
      animateElement(element, index * 150, [
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0 0 0)' }
      ], 'cubic-bezier(.65,0,.35,1)');
    });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          animateElement(entry.target);
          observer.unobserve(entry.target);
        });
      }, { threshold: .12 });
      document.querySelectorAll('.category-disclosure').forEach(element => observer.observe(element));
    }
    motionPreference.addEventListener('change', () => {
      if (motionPreference.matches) motionAnimations.forEach(animation => animation.cancel());
    });
  }

  function initHeroLogo() {
    const button = document.querySelector('.hero-logo-button');
    if (!button) return;
    const title = document.getElementById('hero-title');
    const wordText = document.getElementById('hero-word-text');
    const wordPeriod = document.getElementById('hero-word-period');

    let switching = false;
    const reduceMotion = motionPreference;

    function syncVisibleLogo() {
      const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'white';
      const brand = button.dataset.logo;
      button.querySelectorAll('.hero-logo').forEach(logo => {
        logo.classList.toggle('is-active',
          logo.dataset.brand === brand && logo.dataset.tone === theme
        );
      });
      title?.setAttribute('data-brand', brand);
    }

    syncVisibleLogo();
    new MutationObserver(syncVisibleLogo).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    button.addEventListener('click', () => {
      if (switching) return;
      switching = true;

      const next = button.dataset.logo === 'tfo' ? 'tfa' : 'tfo';
      const outgoing = button.querySelector('.hero-logo.is-active');
      const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'white';
      const incoming = button.querySelector(`.hero-logo[data-brand="${next}"][data-tone="${theme}"]`);

      if (!outgoing || !incoming) {
        button.dataset.logo = next;
        syncVisibleLogo();
        if (wordText) wordText.textContent = next === 'tfo' ? 'one' : 'all';
        if (wordPeriod) wordPeriod.textContent = '.';
        switching = false;
        button.setAttribute(
          'aria-label',
          next === 'tfo' ? 'Switch to TableForAll logo' : 'Switch to TableForOne logo'
        );
        return;
      }

      if (reduceMotion.matches) {
        outgoing?.classList.remove('is-active');
        incoming?.classList.add('is-active');
        button.dataset.logo = next;
        syncVisibleLogo();
        if (wordText) wordText.textContent = next === 'tfo' ? 'one' : 'all';
        if (wordPeriod) wordPeriod.textContent = '.';
        switching = false;
      } else if (outgoing && incoming) {
        const tfaStyle = getComputedStyle(button);
        const tfaX = tfaStyle.getPropertyValue('--tfa-x').trim();
        const tfaY = tfaStyle.getPropertyValue('--tfa-y').trim();
        const tfaScale = tfaStyle.getPropertyValue('--tfa-scale').trim();
        const outgoingTransform = outgoing.dataset.brand === 'tfa'
          ? `translate(${tfaX}, ${tfaY}) scale(${tfaScale}) rotateY(0deg)`
          : 'translate(0, 0) scale(1) rotateY(0deg)';
        const outgoingExitTransform = outgoing.dataset.brand === 'tfa'
          ? `translate(${tfaX}, ${tfaY}) scale(${tfaScale}) rotateY(90deg)`
          : 'translate(0, 0) scale(.92) rotateY(90deg)';
        const incomingTransform = incoming.dataset.brand === 'tfa'
          ? `translate(${tfaX}, ${tfaY}) scale(${tfaScale}) rotateY(0deg)`
          : 'translate(0, 0) scale(1) rotateY(0deg)';

        outgoing.animate([
          { opacity: .35, transform: outgoingTransform, filter: 'blur(0)' },
          { opacity: 0, transform: outgoingExitTransform, filter: 'blur(2px)' }
        ], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
        incoming.animate([
          { opacity: 0, transform: incoming.dataset.brand === 'tfa'
            ? `translate(${tfaX}, ${tfaY}) scale(${tfaScale}) rotateY(-90deg)`
            : 'translate(0, 0) scale(.92) rotateY(-90deg)',
            filter: 'blur(2px)' },
          { opacity: .35, transform: incomingTransform, filter: 'blur(0)' }
        ], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });

        incoming.classList.add('is-active');

        const eraseStages = next === 'tfa'
          ? ['one', 'on', 'o', '']
          : ['all', 'al', 'a', ''];
        const writeStages = next === 'tfa'
          ? ['a', 'al', 'all', 'all']
          : ['o', 'on', 'one', 'one'];

        let stage = 0;
        function eraseNext() {
          if (!wordText) return;
          wordText.textContent = eraseStages[stage] ?? '';
          if (wordPeriod) wordPeriod.textContent =
            stage === 0 && eraseStages.length && wordText.textContent === eraseStages[0]
              ? '.'
              : '';
          stage += 1;

          if (stage < eraseStages.length) {
            window.setTimeout(eraseNext, 55);
          } else {
            window.setTimeout(writeNext, 55);
          }
        }

        let writeIndex = 0;
        function writeNext() {
          if (!wordText) return;
          wordText.textContent = writeStages[writeIndex] ?? '';
          if (wordPeriod) wordPeriod.textContent =
            writeIndex === writeStages.length - 1 ? '.' : '';
          writeIndex += 1;

          if (writeIndex < writeStages.length) {
            window.setTimeout(writeNext, 55);
          } else {
            button.dataset.logo = next;
            syncVisibleLogo();
            switching = false;
          }
        }

        if (wordPeriod) wordPeriod.textContent = '.';
        eraseNext();
      }
      button.setAttribute(
        'aria-label',
        next === 'tfo' ? 'Switch to TableForAll logo' : 'Switch to TableForOne logo'
      );
    });
  }

  app.motionPreference = motionPreference;
  app.trackAnimation = trackAnimation;
  app.initMotion = initMotion;
  app.initHeroLogo = initHeroLogo;
})();
