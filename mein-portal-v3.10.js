/* ═══════════════════════════════════════════════════════════════════════
 * Einheitskraft Therapeuten-Portal — Custom-Code-JS für /mein-portal
 * Version: 3.10a
 * Stand: 2026-05-02
 *
 * Wird via Wix Custom Code (Settings → Advanced → Custom Code) eingebunden:
 *   <script src="https://cdn.jsdelivr.net/gh/office519/einheitskraft-assets@main/mein-portal-v3.10.js"></script>
 *
 * Aufgabe:
 *   + body.ek-portal-page Anchor setzen
 *   + Sections via H1/H2/Body-Text-Match annotieren (data-class)
 *   + MutationObserver für Wix-Re-Renders
 *   + Diagnose-Log nach 4s in Browser-Console
 * ═══════════════════════════════════════════════════════════════════════ */

(function() {
  'use strict';

  function setAnchor() {
    try {
      if (document.body && !document.body.classList.contains('ek-portal-page')) {
        document.body.classList.add('ek-portal-page');
      }
    } catch (e) { /* silent */ }
  }

  function annotate(section, classes) {
    if (!section) return false;
    var existing = section.getAttribute('data-class') || '';
    if (existing.indexOf(classes.split(' ')[0]) !== -1) return false;
    section.setAttribute('data-class', (existing + ' ' + classes).trim());
    return true;
  }

  function annotateSections() {
    try {
      var sections = document.querySelectorAll('section[data-testid="section-container"]');

      // Hero via H1.font_0
      var heroH1 = document.querySelector('h1.font_0');
      if (heroH1) {
        var heroSec = heroH1.closest('section[data-testid="section-container"]');
        if (heroSec) annotate(heroSec, 'ek-section-hero');
      }

      // Übrige Sections: Match via H2-Text + V3.10 Body-Text-Match für leere H2
      sections.forEach(function(s) {
        if (s.getAttribute('data-class')) return; // schon annotiert

        var h2 = s.querySelector('h2');
        var allText = (s.innerText || '').toLowerCase();
        var h2Text = h2 ? (h2.innerText || h2.textContent || '').toLowerCase() : '';

        // Empty-State (height < 10px) skip — z.B. Pro-User UpgradeTeaser
        if (s.getBoundingClientRect().height < 10) return;

        // Body-Text-Match (V3.10 NEU)
        if (allText.indexOf('affiliate einrichten') !== -1 || allText.indexOf('partner werden') !== -1) {
          annotate(s, 'ek-section-affiliate-cta');
          return;
        }
        if (allText.indexOf('profil') !== -1 && allText.indexOf('shop') !== -1) {
          annotate(s, 'ek-section-heading ek-section-profil-shop');
          return;
        }
        if (allText.indexOf('witsch') !== -1 || allText.indexOf('moosburg') !== -1 ||
            allText.indexOf('@einheitskraft.com') !== -1 || allText.indexOf('impressum') !== -1) {
          annotate(s, 'ek-section-footer');
          return;
        }
        if (allText.indexOf('mein portal') !== -1 && allText.indexOf('elixiere') !== -1) {
          annotate(s, 'ek-section-header');
          return;
        }

        // H2-Text-Match (V3.9-Pattern)
        if (h2Text.indexOf('lernressource') !== -1) {
          annotate(s, 'ek-section-heading ek-section-lernressourcen');
        } else if (h2Text.indexOf('video-lektion') !== -1 || h2Text.indexOf('praxis im bewegtbild') !== -1) {
          annotate(s, 'ek-section-heading ek-section-video-lektionen');
        } else if (h2Text.indexOf('miasmatisch') !== -1 || h2Text.indexOf('frequenzarbeit') !== -1 ||
                   h2Text.indexOf('neuer kurs') !== -1) {
          annotate(s, 'ek-section-heading ek-section-promotions');
        } else if (h2Text.indexOf('elixier-grundlagen') !== -1 || h2Text.indexOf('grundlagen') !== -1) {
          annotate(s, 'ek-section-heading ek-section-courses');
        } else if (h2Text.indexOf('upsell') !== -1 || h2Text.indexOf('demnächst') !== -1) {
          annotate(s, 'ek-section-heading ek-section-upsell');
        } else if (h2Text.indexOf('chakra-blüten') !== -1 || h2Text.indexOf('protokoll-generator') !== -1 ||
                   h2Text.indexOf('werkzeug') !== -1) {
          annotate(s, 'ek-section-heading ek-section-werkzeuge');
        } else if (h2Text.indexOf('onboarding') !== -1 || h2Text.indexOf('einführungsvideo') !== -1 ||
                   h2Text.indexOf('ressourc') !== -1) {
          annotate(s, 'ek-section-heading ek-section-ressourcen');
        } else if (h2Text.indexOf('klienten') !== -1 || h2Text.indexOf('einnahmen') !== -1 ||
                   h2Text.indexOf('auszahlung') !== -1) {
          annotate(s, 'ek-section-heading ek-section-affiliate');
        } else if (h2Text.indexOf('zertifikat') !== -1) {
          annotate(s, 'ek-section-heading ek-section-zertifikate');
        } else if (h2Text.indexOf('upgrade') !== -1) {
          annotate(s, 'ek-section-heading ek-section-upgrade');
        }
      });
    } catch (e) { /* silent */ }
  }

  function applyAll() {
    setAnchor();
    annotateSections();
  }

  applyAll();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyAll);
  }
  window.addEventListener('load', applyAll);

  // Wix lädt asynchron — mehrere Retries
  setTimeout(applyAll, 500);
  setTimeout(applyAll, 1500);
  setTimeout(applyAll, 3000);

  // MutationObserver für Wix-Re-Renders
  if (typeof MutationObserver !== 'undefined') {
    try {
      var observer = new MutationObserver(function(mutations) {
        var needRe = false;
        mutations.forEach(function(m) {
          if (m.type === 'attributes' && m.attributeName === 'class' && m.target === document.body) {
            needRe = true;
          }
          if (m.type === 'childList' && m.addedNodes.length > 0) {
            needRe = true;
          }
        });
        if (needRe) applyAll();
      });
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class']
      });
    } catch (e) { /* silent */ }
  }

  // Diagnose-Log nach 4 Sekunden
  setTimeout(function() {
    try {
      var anchor = document.body.classList.contains('ek-portal-page');
      var sectionsAnnotated = document.querySelectorAll('section[data-class]').length;
      var h1 = document.querySelector('h1.font_0');
      var h1Size = h1 ? window.getComputedStyle(h1).fontSize : 'no-h1';

      // Card-Layout-Fix-Verify
      var lernSec = document.querySelector('section[data-class~="ek-section-lernressourcen"]');
      var cardLayoutFix = false;
      if (lernSec) {
        var firstItem = lernSec.querySelector('.wixui-repeater__item');
        if (firstItem) {
          var display = window.getComputedStyle(firstItem).display;
          var flexDir = window.getComputedStyle(firstItem).flexDirection;
          cardLayoutFix = (display === 'flex' && flexDir === 'column');
        }
      }

      console.log('[EK Custom Code v3.10a CDN] anchor:', anchor,
                  '| annotated:', sectionsAnnotated,
                  '| h1Size:', h1Size,
                  '| cardLayoutFix:', cardLayoutFix);
    } catch (e) { /* silent */ }
  }, 4000);

})();
