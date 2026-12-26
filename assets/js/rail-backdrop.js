/* ==========================================================================
   RailBackdrop — Reusable animated Bezier payment-rail backdrop component
   Usage: <div class="rf-rail-backdrop" data-rail-backdrop="hero|subtle" aria-hidden="true"></div>
   Densities:
     - "hero"   : 5 sweeping rails across the top hero region (Homepage)
     - "subtle" : 4 rails at lighter density & compact height (Work, About, Blog)
   ========================================================================== */
(function () {
  'use strict';

  var RAILS = [
    {
      d: 'M -80 230 C 420 140, 820 350, 1240 210 C 1540 110, 1780 240, 2000 148',
      grad: 'a',
      dur: '8.5s',
      delay: '-2.1s'
    },
    {
      d: 'M -80 140 C 390 250, 860 95, 1290 255 C 1580 360, 1800 140, 2000 220',
      grad: 'b',
      dur: '11s',
      delay: '-5.6s'
    },
    {
      d: 'M -80 350 C 460 280, 790 430, 1260 315 C 1570 238, 1790 345, 2000 280',
      grad: 'a',
      dur: '13.5s',
      delay: '-9.2s'
    },
    {
      d: 'M -80 96 C 450 75, 920 185, 1340 124 C 1610 84, 1820 165, 2000 106',
      grad: 'b',
      dur: '15.5s',
      delay: '-4.4s'
    },
    {
      d: 'M -80 510 C 410 420, 840 610, 1280 465 C 1590 365, 1810 495, 2000 410',
      grad: 'a',
      dur: '9.5s',
      delay: '-6.8s'
    }
  ];

  function buildSvgMarkup(density, index) {
    var isSubtle = density === 'subtle';
    var activeRails = isSubtle ? RAILS.slice(0, 4) : RAILS;
    var gradA = 'rf-rb-grad-a-' + index;
    var gradB = 'rf-rb-grad-b-' + index;

    var basePaths = activeRails
      .map(function (rail) {
        return '<path class="rf-rail-base" pathLength="1000" d="' + rail.d + '" />';
      })
      .join('');

    var pulsePaths = activeRails
      .map(function (rail) {
        var gradId = rail.grad === 'a' ? gradA : gradB;
        return (
          '<path class="rf-rail-pulse" pathLength="1000" stroke="url(#' +
          gradId +
          ')" style="--rail-dur:' +
          rail.dur +
          ';--rail-delay:' +
          rail.delay +
          ';" d="' +
          rail.d +
          '" />'
        );
      })
      .join('');

    return (
      '<svg class="rf-rail-backdrop-svg" viewBox="0 0 1920 880" fill="none" preserveAspectRatio="xMidYMin slice">' +
      '<defs>' +
      '<linearGradient id="' + gradA + '" x1="0%" y1="0%" x2="100%" y2="0%">' +
      '<stop offset="0%" stop-color="#006EFF" stop-opacity="0" />' +
      '<stop offset="24%" stop-color="#006EFF" stop-opacity="0.46" />' +
      '<stop offset="68%" stop-color="#60A5FA" stop-opacity="0.56" />' +
      '<stop offset="100%" stop-color="#60A5FA" stop-opacity="0" />' +
      '</linearGradient>' +
      '<linearGradient id="' + gradB + '" x1="0%" y1="0%" x2="100%" y2="0%">' +
      '<stop offset="0%" stop-color="#60A5FA" stop-opacity="0" />' +
      '<stop offset="30%" stop-color="#006EFF" stop-opacity="0.44" />' +
      '<stop offset="74%" stop-color="#60A5FA" stop-opacity="0.52" />' +
      '<stop offset="100%" stop-color="#006EFF" stop-opacity="0" />' +
      '</linearGradient>' +
      '</defs>' +
      basePaths +
      pulsePaths +
      '</svg>'
    );
  }

  function mountAll(root) {
    var nodes = (root || document).querySelectorAll('[data-rail-backdrop]');
    Array.prototype.forEach.call(nodes, function (el, idx) {
      if (el.dataset.railMounted === '1') return;
      var raw = el.getAttribute('data-rail-backdrop');
      var density = raw === 'subtle' ? 'subtle' : 'hero';
      el.classList.add('rf-rail-backdrop', 'rf-rail-backdrop--' + density);
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = buildSvgMarkup(density, idx);
      el.dataset.railMounted = '1';
    });
  }

  window.RailBackdrop = { mountAll: mountAll };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      mountAll(document);
    }, { once: true });
  } else {
    mountAll(document);
  }
})();
