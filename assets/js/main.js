(function () {
  document.documentElement.classList.add('js-anim');

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var bar = document.querySelector('.scroll-progress');
  var header = document.querySelector('.site-header');
  var topBtn = document.querySelector('.fab-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 16);
    if (topBtn) topBtn.classList.toggle('is-show', y > 360);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, Math.max(0, (y / h) * 100)) : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // Scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      var vh = window.innerHeight || 800;
      reveals.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.width > 0 && r.top < vh * 1.05) el.classList.add('is-visible');
      });
    }, 80);
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Interactive 5-star review form ("شاركنا رأيك وقيّم خدماتنا")
  var ratingTexts = {
    1: 'تقييمك: نجمة واحدة — نسعد بملاحظتك لتحسين خدمتنا',
    2: 'تقييمك: نجمتان — أخبرنا كيف نقدّم لك خدمة أفضل',
    3: 'تقييمك: 3 نجوم — شكراً لمشاركتك رأيك',
    4: 'تقييمك: 4 نجوم — سعداء بثقتك بمؤسسة القيمة الذكية',
    5: 'تقييمك: 5 نجوم ممتاز! — شرف لنا مشاركتك هذا التقييم على قوقل ماب'
  };
  document.querySelectorAll('.review-card').forEach(function (card) {
    var stars = card.querySelectorAll('.star-btn');
    var label = card.querySelector('.star-label');
    var form = card.querySelector('.review-form');
    var status = card.querySelector('.review-status');
    var selected = 0;

    function paint(n) {
      stars.forEach(function (btn) {
        var v = parseInt(btn.getAttribute('data-star'), 10);
        btn.classList.toggle('is-active', v <= n);
        btn.setAttribute('aria-pressed', v === selected ? 'true' : 'false');
      });
    }

    stars.forEach(function (btn) {
      var v = parseInt(btn.getAttribute('data-star'), 10);
      btn.addEventListener('mouseenter', function () { paint(v); });
      btn.addEventListener('mouseleave', function () { paint(selected); });
      btn.addEventListener('click', function () {
        selected = v;
        paint(selected);
        if (label) label.textContent = ratingTexts[selected] || '';
      });
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = ((form.querySelector('[name="r_name"]') || {}).value || '').trim();
        var comment = ((form.querySelector('[name="r_comment"]') || {}).value || '').trim();
        if (!selected) {
          if (status) status.textContent = 'فضلاً اختر عدد النجوم أولاً قبل الإرسال.';
          return;
        }
        if (!name || !comment) {
          if (status) status.textContent = 'فضلاً اكتب اسمك وتعليقك المختصر.';
          return;
        }
        var msg = 'تقييم جديد لمؤسسة القيمة الذكية:\nالاسم: ' + name + '\nالتقييم: ' + selected + ' من 5 نجوم\nالتعليق: ' + comment;
        if (status) {
          status.textContent = 'شكراً لك يا ' + name + '! تم تجهيز رأيك، ويمكنك أيضاً نشره مباشرة على خرائط جوجل من الزر المجاور.';
        }
        window.open('https://wa.me/966559623005?text=' + encodeURIComponent(msg), '_blank', 'noopener');
        form.reset();
      });
    }
  });

  // Contact inspection request form -> WhatsApp
  document.querySelectorAll('form.quote-form').forEach(function (form) {
    var status = form.querySelector('.quote-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = ((form.querySelector('[name="name"]') || {}).value || '').trim();
      var phone = ((form.querySelector('[name="phone"]') || {}).value || '').trim();
      var service = ((form.querySelector('[name="service"]') || {}).value || '').trim();
      var details = ((form.querySelector('[name="details"]') || {}).value || '').trim();
      if (!name || !phone || !service) {
        if (status) status.textContent = 'فضلاً أكمل الاسم ورقم الجوال ونوع الخدمة المطلوبة.';
        return;
      }
      var msg = 'طلب معاينة سريعة — موقع القيمة الذكية:\nالاسم: ' + name + '\nالجوال: ' + phone + '\nالخدمة: ' + service + (details ? '\nالتفاصيل: ' + details : '');
      if (status) status.textContent = 'جاري فتح واتساب بتفاصيل طلبك...';
      window.open('https://wa.me/966559623005?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
  });

  // Lightbox
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('.lightbox-cap');
    var lbClose = lb.querySelector('.lightbox-close');
    function closeLb() {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    document.querySelectorAll('.media-box img').forEach(function (img) {
      img.addEventListener('click', function () {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || '';
        var fig = img.closest('figure');
        var cap = fig ? fig.querySelector('figcaption') : null;
        lbCap.textContent = cap ? cap.textContent : img.alt || '';
        lb.classList.add('is-open');
        lb.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });
    if (lbClose) lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
  }
})();

// Projects category filter
(function () {
  var btns = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.media-card[data-cat]');
  if (!btns.length || !cards.length) return;
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      btns.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      cards.forEach(function (c) {
        var show = f === 'all' || c.getAttribute('data-cat') === f;
        c.hidden = !show;
        if (show) c.classList.add('is-visible');
      });
    });
  });
})();
