/**
 * ============================================================
 *  main.js — LinguaAI Shared JavaScript
 * ============================================================
 *  This file is included on every page (index, services, contact).
 *  It handles:
 *    1. Page Loader        — hides the loading screen after page loads
 *    2. Custom Cursor      — animated dot + ring that follow the mouse
 *    3. Navbar Toggle      — hamburger menu for mobile screens
 *    4. Scroll Reveal      — animates elements as they enter the viewport
 *    5. Dropdown Helper    — reusable language dropdown logic
 * ============================================================
 */


/* ─────────────────────────────────────────────
   1. PAGE LOADER
   Hides the fullscreen loading overlay after
   the page finishes loading (with a small delay
   so the animation completes gracefully).
───────────────────────────────────────────── */
window.addEventListener('load', () => {
  // Wait 1.9s so the CSS progress bar animation finishes
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      // Adding "done" class triggers CSS opacity:0 + visibility:hidden
      loader.classList.add('done');
    }
  }, 1900);
});


/* ─────────────────────────────────────────────
   2. CUSTOM CURSOR
   Replaces the default browser cursor with:
     - A small glowing dot  (id="cur")
     - A larger ring        (id="cur-ring")
   The ring follows with a slight delay to
   create a smooth trailing effect.
   On hover over links/buttons, both elements
   scale up to give a "magnetic" feel.
   Hidden on mobile via CSS (cursor:auto).
───────────────────────────────────────────── */
const cur     = document.getElementById('cur');
const curRing = document.getElementById('cur-ring');

if (cur && curRing) {
  // Update cursor position on every mouse move
  document.addEventListener('mousemove', e => {
    // Dot snaps directly to mouse
    cur.style.left = e.clientX + 'px';
    cur.style.top  = e.clientY + 'px';

    // Ring lags behind slightly (handled via CSS transition)
    curRing.style.left = e.clientX + 'px';
    curRing.style.top  = e.clientY + 'px';
  });

  // Scale up cursor when hovering interactive elements
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cur.style.width     = '16px';
      cur.style.height    = '16px';
      curRing.style.width  = '52px';
      curRing.style.height = '52px';
    });
    el.addEventListener('mouseleave', () => {
      cur.style.width     = '10px';
      cur.style.height    = '10px';
      curRing.style.width  = '36px';
      curRing.style.height = '36px';
    });
  });
}


/* ─────────────────────────────────────────────
   3. NAVBAR TOGGLE (Mobile hamburger menu)
   Called by onclick="toggleNav()" in HTML.
   Adds/removes the "open" class on the nav
   links <ul> — CSS handles showing/hiding.
───────────────────────────────────────────── */
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}


/* ─────────────────────────────────────────────
   4. SCROLL REVEAL ANIMATION
   Any element with class="reveal" starts
   invisible (opacity:0, translateY:28px).
   When it enters the viewport, the "visible"
   class is added → CSS transitions it in.
   Delay classes: d1 = 0.1s, d2 = 0.2s, d3 = 0.3s
───────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      // Only trigger once — when element becomes visible
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 } // Trigger when 10% of element is visible
);

// Observe every element that has the "reveal" class
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ─────────────────────────────────────────────
   5. DROPDOWN HELPER
   Used by all 3 translator tool pages.
   Each language selector (.dd) has:
     - .dd-sel  → the visible selected option
     - .dd-list → the hidden dropdown list
   This function wires up:
     - Click to open/close the dropdown
     - Click on option to select it
     - Click outside to close all dropdowns
   Called as initDropdowns() inside each tool page.
───────────────────────────────────────────── */
function initDropdowns() {
  // Loop over every dropdown on the page
  document.querySelectorAll('.dd').forEach(dd => {

    // Toggle open/close when clicking the dropdown header
    dd.addEventListener('click', e => {
      e.stopPropagation(); // Prevent the document click from immediately closing it
      dd.classList.toggle('open');
    });

    // Handle selecting an option from the list
    dd.querySelectorAll('.dd-list li').forEach(item => {
      item.addEventListener('click', e => {
        e.stopPropagation();

        // Remove "sel" highlight from all options in this dropdown
        dd.querySelectorAll('.dd-list li').forEach(i => i.classList.remove('sel'));

        // Highlight the clicked option
        item.classList.add('sel');

        // Update the visible selected label and its data-value attribute
        const sel = dd.querySelector('.dd-sel');
        sel.textContent    = item.textContent;
        sel.dataset.value  = item.dataset.value;

        // Close the dropdown after selection
        dd.classList.remove('open');
      });
    });
  });

  // Close all dropdowns when clicking anywhere outside them
  document.addEventListener('click', () => {
    document.querySelectorAll('.dd').forEach(d => d.classList.remove('open'));
  });
}
