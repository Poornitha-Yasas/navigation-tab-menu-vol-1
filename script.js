document.addEventListener('DOMContentLoaded', () => {
  const navBtns = Array.from(document.querySelectorAll('.nav-btn'));
  const navTrack = document.querySelector('.nav-track');
  const activePill = document.getElementById('activePill');
  const scanLine = document.getElementById('scanLine');
  const notifBadge = document.getElementById('notifBadge');

  if (!navBtns.length || !activePill) return;

  let currentIndex = 0;
  let hasUnreadAlerts = true;

  function updateBadge() {
    if (notifBadge) notifBadge.classList.toggle('is-hidden', !hasUnreadAlerts);
  }

  function positionPill(btn) {
    if (!navTrack) return;
    const trackRect = navTrack.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const x = btnRect.left - trackRect.left;
    activePill.style.width = `${btnRect.width}px`;
    activePill.style.transform = `translateX(${x}px)`;
  }

  function triggerScan() {
    if (!scanLine) return;
    scanLine.classList.remove('is-scanning');
    void scanLine.offsetWidth;
    scanLine.classList.add('is-scanning');
  }

  function activateTab(index, { focusBtn = false } = {}) {
    const nextIdx = ((index % navBtns.length) + navBtns.length) % navBtns.length;
    const btn = navBtns[nextIdx];
    const tabKey = btn.dataset.tab;

    navBtns.forEach((b, i) => {
      const active = i === nextIdx;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
      b.setAttribute('tabindex', active ? '0' : '-1');
    });

    currentIndex = nextIdx;
    document.body.dataset.accent = tabKey;

    if (tabKey === 'bell' && hasUnreadAlerts) {
      hasUnreadAlerts = false;
      updateBadge();
    }

    positionPill(btn);
    triggerScan();

    if (focusBtn) {
      btn.focus({ preventScroll: true });
    }
  }

  navBtns.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      activateTab(index);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      activateTab(currentIndex + 1, { focusBtn: true });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      activateTab(currentIndex - 1, { focusBtn: true });
    } else if (e.key === 'Home') {
      e.preventDefault();
      activateTab(0, { focusBtn: true });
    } else if (e.key === 'End') {
      e.preventDefault();
      activateTab(navBtns.length - 1, { focusBtn: true });
    } else {
      const num = Number(e.key);
      if (num >= 1 && num <= navBtns.length) {
        activateTab(num - 1);
      }
    }
  });

  window.addEventListener('resize', () => {
    positionPill(navBtns[currentIndex]);
  });

  updateBadge();
  activateTab(0);
  // Ensure accurate measurement after font paint
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => positionPill(navBtns[currentIndex]));
  }
});
