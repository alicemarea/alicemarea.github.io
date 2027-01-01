(function () {
 var imgs = Array.prototype.slice.call(document.querySelectorAll('.row img, .commission img, .sheet img'));
  if (!imgs.length) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Image viewer');
  box.hidden = true;
  box.innerHTML =
    '<button class="lb-close" type="button" aria-label="Close">×</button>' +
    '<button class="lb-prev" type="button" aria-label="Previous">‹</button>' +
    '<button class="lb-next" type="button" aria-label="Next">›</button>' +
    '<img class="lb-img" alt="">' +
    '<p class="lb-cap"></p>';
  document.body.appendChild(box);

  var big = box.querySelector('.lb-img');
  var cap = box.querySelector('.lb-cap');
  var current = 0;
  var lastFocus = null;

  function captionOf(img) {
    var fig = img.closest('figure');
    var c = fig && fig.querySelector('figcaption');
    return c ? c.textContent.replace(/\s+/g, ' ').trim() : '';
  }

  function show(i) {
    current = (i + imgs.length) % imgs.length;
    big.src = imgs[current].currentSrc || imgs[current].src;
    big.alt = imgs[current].alt;
    cap.textContent = captionOf(imgs[current]);
    var many = imgs.length > 1;
    box.querySelector('.lb-prev').hidden = !many;
    box.querySelector('.lb-next').hidden = !many;
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.classList.add('lb-open');
    box.querySelector('.lb-close').focus();
  }

  function close() {
    box.hidden = true;
    document.body.classList.remove('lb-open');
    big.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }

  imgs.forEach(function (img, i) {
    img.classList.add('zoomable');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', function () { open(i); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
    });
  });

  box.addEventListener('click', function (e) {
    if (e.target === box || e.target === big || e.target.classList.contains('lb-close')) close();
    else if (e.target.classList.contains('lb-prev')) show(current - 1);
    else if (e.target.classList.contains('lb-next')) show(current + 1);
  });

  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
  });
})();
