(() => {
  const root = document.documentElement;
  const button = document.getElementById('toggleTheme');
  const hint = document.getElementById('themeHint');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  button.addEventListener('click', () => {
    const isNight = root.dataset.theme !== 'dark';
    root.dataset.theme = isNight ? 'dark' : 'light';
    hint.textContent = isNight ? 'Night' : 'Light';
    button.setAttribute('aria-label', isNight ? 'Switch to Light theme' : 'Switch to Night theme');
    themeColor.content = isNight ? '#0b0e14' : '#ffffff';
  });

  document.getElementById('mainVideo').addEventListener('error', () => {
    document.getElementById('videoError').hidden = false;
  });

  const chart = document.getElementById('libero-plus-chart');
  if (!chart || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    return;
  }

  const bars = Array.from(chart.querySelectorAll('.benchmark-bar'), (bar) => {
    const score = bar.querySelector('.benchmark-score');
    const value = bar.dataset.value;
    const decimals = value.split('.')[1]?.length ?? 0;
    bar.style.width = '0%';
    score.textContent = `${(0).toFixed(decimals)}%`;
    return { bar, score, target: Number(value), decimals };
  });

  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) {
      return;
    }
    observer.unobserve(chart);
    const start = performance.now();
    const duration = 1800;

    function animate(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      for (const { bar, score, target, decimals } of bars) {
        const value = target * eased;
        bar.style.width = `${value}%`;
        score.textContent = `${value.toFixed(decimals)}%`;
      }
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }
    requestAnimationFrame(animate);
  }, { threshold: 0.35 });

  observer.observe(chart);
})();
