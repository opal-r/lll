(function () {
    'use strict';
  
    /* ---------- 滚动淡入：IntersectionObserver ---------- */
    var revealEls = document.querySelectorAll('.reveal');
  
    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('show');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16, rootMargin: '0px 0px -60px 0px' }
      );
  
      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('show');
      });
    }
  
    /* ---------- 数字滚动计数 ---------- */
    var statNumbers = document.querySelectorAll('.stat-number');
  
    function animateCount(el) {
      var target = parseInt(el.getAttribute('data-target'), 10) || 0;
      var duration = 1400;
      var start = null;
  
      function step(timestamp) {
        if (start === null) start = timestamp;
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toString();
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target.toString();
        }
      }
  
      requestAnimationFrame(step);
    }
  
    if ('IntersectionObserver' in window && statNumbers.length) {
      var statObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              statObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
  
      statNumbers.forEach(function (el) {
        statObserver.observe(el);
      });
    } else {
      statNumbers.forEach(function (el) {
        el.textContent = el.getAttribute('data-target') || '0';
      });
    }
  
    /* ---------- 首屏按钮平滑滚动兜底 ---------- */
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
  
    anchorLinks.forEach(function (link) {
      link.addEventListener('click', function (event) {
        var id = link.getAttribute('href');
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        event.preventDefault();
        var headerOffset = 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  })();
  /* ---------- 返回顶部按钮 ---------- */
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
  // 往下滚超过 400px 就显示，回到顶部就藏起来
  toTop.classList.toggle('show', window.scrollY > 400);
});

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});