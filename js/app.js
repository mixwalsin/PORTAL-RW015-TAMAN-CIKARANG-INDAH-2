(function () {
  function ready(callback) {
    if (document.readyState !== 'loading') {
      callback();
      return;
    }
    document.addEventListener('DOMContentLoaded', callback);
  }

  function renderCards(targetId, items, renderItem) {
    var target = document.getElementById(targetId);
    if (!target || !Array.isArray(items)) {
      return;
    }

    target.innerHTML = '';
    items.forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = renderItem(item);
      target.appendChild(card);
    });
  }

  ready(function () {
    var navToggle = document.querySelector('[data-nav-toggle]');
    var navLinks = document.querySelector('[data-nav-links]');
    var yearTarget = document.querySelector('[data-current-year]');
    var data = window.portalData || {};

    if (navToggle && navLinks) {
      navToggle.addEventListener('click', function () {
        navLinks.classList.toggle('open');
      });
    }

    if (yearTarget) {
      yearTarget.textContent = new Date().getFullYear();
    }

    renderCards('announcement-list', data.announcements, function (item) {
      return '<span class="badge">' + item.date + '</span><h3>' + item.title + '</h3><p class="list-muted">' + item.description + '</p>';
    });

    renderCards('rt-list', data.rt, function (item) {
      return '<span class="badge">' + item.code + '</span><h3>' + item.ketua + '</h3><p class="list-muted">Fokus: ' + item.fokus + '</p><p><strong>' + item.warga + '</strong> warga terdata</p>';
    });

    renderCards('finance-list', data.finance, function (item) {
      return '<span class="badge">' + item.status + '</span><h3>' + item.item + '</h3><p><strong>' + item.amount + '</strong></p>';
    });

    if (data.summary) {
      Object.keys(data.summary).forEach(function (key) {
        var target = document.querySelector('[data-summary="' + key + '"]');
        if (target) {
          target.textContent = data.summary[key];
        }
      });
    }
  });
})();
