/* ===== جامعة روافد - السكربت الرئيسي ===== */

// ---------- 1) قائمة الجوال ----------
var menuBtn = document.getElementById('menu-btn');
var menu = document.getElementById('menu');

if (menuBtn && menu) {
  menuBtn.addEventListener('click', function () {
    menu.classList.toggle('open');
    menuBtn.textContent = menu.classList.contains('open') ? '✕' : '☰';
  });
}

// ---------- 2) الوضع الداكن ----------
var themeBtn = document.getElementById('theme-btn');
var savedTheme = localStorage.getItem('rawafed-theme');

if (savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
}

function updateThemeBtn() {
  var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  themeBtn.textContent = isDark ? 'الوضع الفاتح' : 'الوضع الداكن';
}

if (themeBtn) {
  updateThemeBtn();
  themeBtn.addEventListener('click', function () {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('rawafed-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('rawafed-theme', 'dark');
    }
    updateThemeBtn();
  });
}

// ---------- 3) سلايدر الصور ----------
var slider = document.getElementById('slider');

if (slider) {
  var slides = slider.querySelectorAll('.slide');
  var dotsWrap = slider.querySelector('.slider-dots');
  var current = 0;
  var timer = null;

  // إنشاء النقاط
  slides.forEach(function (_, i) {
    var dot = document.createElement('button');
    dot.setAttribute('aria-label', 'شريحة ' + (i + 1));
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', function () {
      goTo(i);
      restartAuto();
    });
    dotsWrap.appendChild(dot);
  });

  var dots = dotsWrap.querySelectorAll('button');

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  slider.querySelector('.next').addEventListener('click', function () {
    goTo(current + 1);
    restartAuto();
  });
  slider.querySelector('.prev').addEventListener('click', function () {
    goTo(current - 1);
    restartAuto();
  });

  function restartAuto() {
    clearInterval(timer);
    timer = setInterval(function () { goTo(current + 1); }, 5000);
  }
  restartAuto();
}

// ---------- 4) عدادات الأرقام ----------
var counters = document.querySelectorAll('.counter');

if (counters.length) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var target = parseInt(el.getAttribute('data-target'), 10);
      var duration = 1600;
      var start = null;

      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        el.textContent = Math.floor(progress * target).toLocaleString('ar-EG');
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(function (c) { observer.observe(c); });
}

// ---------- 5) زر اقرأ المزيد ----------
var readMoreBtn = document.getElementById('read-more-btn');
var readMore = document.getElementById('read-more');

if (readMoreBtn && readMore) {
  readMoreBtn.addEventListener('click', function () {
    var isOpen = readMore.classList.toggle('open');
    readMoreBtn.textContent = isOpen ? 'اقرأ أقل' : 'اقرأ المزيد';
  });
}

// ---------- 6) التحقق من نموذج التواصل ----------
var form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('name');
    var email = document.getElementById('email');
    var message = document.getElementById('message');
    var success = document.getElementById('form-success');
    var valid = true;

    function setError(input, errorId, msg) {
      document.getElementById(errorId).textContent = msg;
      input.classList.toggle('invalid', msg !== '');
      if (msg !== '') valid = false;
    }

    // الاسم: مطلوب
    if (name.value.trim() === '') {
      setError(name, 'name-error', 'من فضلك اكتب الاسم');
    } else {
      setError(name, 'name-error', '');
    }

    // البريد: مطلوب وبصيغة صحيحة
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '') {
      setError(email, 'email-error', 'من فضلك اكتب البريد الإلكتروني');
    } else if (!emailPattern.test(email.value.trim())) {
      setError(email, 'email-error', 'صيغة البريد الإلكتروني غير صحيحة');
    } else {
      setError(email, 'email-error', '');
    }

    // الرسالة: مطلوبة
    if (message.value.trim() === '') {
      setError(message, 'message-error', 'من فضلك اكتب الرسالة');
    } else {
      setError(message, 'message-error', '');
    }

    if (valid) {
      success.textContent = 'تم إرسال رسالتك بنجاح، سنرد عليك قريباً.';
      form.reset();
      setTimeout(function () { success.textContent = ''; }, 5000);
    } else {
      success.textContent = '';
    }
  });
}

// ---------- 7) زر العودة للأعلى ----------
var toTop = document.getElementById('to-top');

if (toTop) {
  window.addEventListener('scroll', function () {
    toTop.classList.toggle('show', window.scrollY > 400);
  });
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
