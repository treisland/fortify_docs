(function () {
  function initVideoCarousels() {
    document.querySelectorAll('.video-carousel-wrap').forEach(function (wrap) {
      if (wrap.dataset.initialized === 'true') return;
      wrap.dataset.initialized = 'true';

      var track = wrap.querySelector('.video-carousel');
      var cards = Array.from(wrap.querySelectorAll('.video-card'));
      var prevBtn = wrap.querySelector('.video-carousel-btn--prev');
      var nextBtn = wrap.querySelector('.video-carousel-btn--next');
      var dotsWrap = wrap.querySelector('.video-carousel-dots');

      if (!track || cards.length === 0) return;

      var activeIndex = 0;

      // Build pagination dots
      var dots = [];
      if (dotsWrap) {
        dotsWrap.innerHTML = '';
        cards.forEach(function (_, idx) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'video-carousel-dot';
          dot.setAttribute('aria-label', 'Go to video ' + (idx + 1));
          dot.addEventListener('click', function () {
            setActive(idx, true);
          });
          dotsWrap.appendChild(dot);
          dots.push(dot);
        });
      }

      function setActive(index, shouldScroll) {
        activeIndex = (index + cards.length) % cards.length;

        cards.forEach(function (card, idx) {
          var isCurrent = idx === activeIndex;
          card.classList.toggle('is-active', isCurrent);
          card.setAttribute('aria-current', isCurrent ? 'true' : 'false');
        });

        dots.forEach(function (dot, idx) {
          dot.classList.toggle('is-active', idx === activeIndex);
        });

        if (shouldScroll) {
          var activeCard = cards[activeIndex];
          var trackRect = track.getBoundingClientRect();
          var cardRect = activeCard.getBoundingClientRect();
          var targetScrollLeft =
            track.scrollLeft +
            (cardRect.left - trackRect.left) -
            (trackRect.width - cardRect.width) / 2;

          track.scrollTo({
            left: targetScrollLeft,
            behavior: 'smooth',
          });
        }
      }

      // Click card to focus it, or play video if already active
      cards.forEach(function (card, idx) {
        card.addEventListener('click', function () {
          if (idx !== activeIndex) {
            setActive(idx, true);
          }
        });

        var playBtn = card.querySelector('.video-thumb');
        if (playBtn) {
          playBtn.addEventListener('click', function (e) {
            if (idx !== activeIndex) {
              e.preventDefault();
              setActive(idx, true);
              return;
            }
            var videoId = card.dataset.videoId;
            if (!videoId || card.querySelector('iframe')) return;

            var iframe = document.createElement('iframe');
            iframe.src =
              'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0';
            iframe.title = playBtn.getAttribute('aria-label') || 'Fortify Video';
            iframe.allow =
              'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            iframe.allowFullscreen = true;
            playBtn.replaceWith(iframe);
          });
        }
      });

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          setActive(activeIndex - 1, true);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          setActive(activeIndex + 1, true);
        });
      }

      // Keyboard navigation (Left / Right arrows)
      wrap.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setActive(activeIndex - 1, true);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setActive(activeIndex + 1, true);
        }
      });

      // Global Left / Right arrow support when not typing in inputs/search
      document.addEventListener('keydown', function (e) {
        if (!document.body.contains(wrap)) return;
        var tag = document.activeElement && document.activeElement.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          (document.activeElement && document.activeElement.isContentEditable)
        ) {
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setActive(activeIndex - 1, true);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setActive(activeIndex + 1, true);
        }
      });

      setActive(0, false);
    });
  }

  if (typeof document$ !== 'undefined') {
    document$.subscribe(initVideoCarousels);
  } else {
    document.addEventListener('DOMContentLoaded', initVideoCarousels);
  }
})();
