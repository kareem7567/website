(function () {
  'use strict';

  // ============================================================
  // DATA
  // ============================================================
  var SNIPPETS = window.SNIPPETS_DATA || [];
  var PAGE_SIZE = 24;
  var FAVORITES_KEY = 'kh-snippet-favorites';

  var state = {
    filter: 'all',
    query: '',
    sort: 'default',
    favoritesOnly: false,
    visibleCount: PAGE_SIZE
  };

  // ============================================================
  // DOM REFS
  // ============================================================
  var grid = document.getElementById('snippetsGrid');
  var countEl = document.getElementById('snippetCount');
  var showingEl = document.getElementById('snippetsShowing');
  var loadMoreBtn = document.getElementById('loadMoreBtn');
  var searchInput = document.getElementById('voiceSearchInput');
  var tabs = document.querySelectorAll('.filter-tab');
  var favoritesToggle = document.getElementById('favoritesToggle');
  var favoritesCountEl = document.getElementById('favoritesCount');
  var randomBtn = document.getElementById('randomSnippetBtn');
  var sortSelect = document.getElementById('sortSelect');
  var downloadBtn = document.getElementById('downloadVisibleBtn');
  var toastEl = document.getElementById('copyToast');
  var voiceBtn = document.getElementById('voiceSearchBtn');
  var voiceStatus = document.getElementById('voiceSearchStatus');

  function currentLang() {
    return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  }

  var STR = {
    en: {
      copy: 'Copy', copied: 'Copied!', noResults: 'No snippets found. Try another search or filter.',
      showing: function (shown, total) { return 'Showing ' + shown + ' of ' + total + ' snippets'; },
      linkCopied: 'Link copied to clipboard', favAdded: 'Added to favorites', favRemoved: 'Removed from favorites',
      downloaded: 'File downloaded', listening: '🎤 Listening...', searched: function (tr) { return '✅ Searched: "' + tr + '"'; },
      voiceError: '❌ Error, try again', noFavorites: 'No favorites yet — tap the star on any snippet to save it.'
    },
    ar: {
      copy: 'نسخ', copied: 'تم النسخ!', noResults: 'لا توجد أكواد. جرّب بحثًا أو فلترة مختلفة.',
      showing: function (shown, total) { return 'عرض ' + shown + ' من ' + total + ' كود'; },
      linkCopied: 'تم نسخ الرابط', favAdded: 'أُضيف إلى المفضلة', favRemoved: 'أُزيل من المفضلة',
      downloaded: 'تم تحميل الملف', listening: '🎤 جارٍ الاستماع...', searched: function (tr) { return '✅ تم البحث عن: "' + tr + '"'; },
      voiceError: '❌ خطأ، حاول مرة أخرى', noFavorites: 'لا توجد مفضلات بعد — اضغط على النجمة بجانب أي كود لحفظه.'
    }
  };

  function t(key) { return STR[currentLang()][key]; }

  // ============================================================
  // FAVORITES (localStorage)
  // ============================================================
  function getFavorites() {
    try {
      return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function setFavorites(list) {
    try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function isFavorite(id) {
    return getFavorites().indexOf(id) !== -1;
  }

  function toggleFavorite(id) {
    var favs = getFavorites();
    var idx = favs.indexOf(id);
    var added;
    if (idx === -1) {
      favs.push(id);
      added = true;
    } else {
      favs.splice(idx, 1);
      added = false;
    }
    setFavorites(favs);
    updateFavoritesCount();
    return added;
  }

  function updateFavoritesCount() {
    var count = getFavorites().length;
    if (favoritesCountEl) favoritesCountEl.textContent = count > 0 ? '(' + count + ')' : '';
  }

  // ============================================================
  // TOAST
  // ============================================================
  var toastTimer;
  function showToast(message, type) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.className = 'copy-toast show ' + (type || 'success');
    toastTimer = setTimeout(function () {
      toastEl.className = 'copy-toast';
    }, 2400);
  }

  // ============================================================
  // ESCAPE HELPERS
  // ============================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // ============================================================
  // FILTER + SORT
  // ============================================================
  function getFullList() {
    var list = SNIPPETS;

    if (state.favoritesOnly) {
      var favs = getFavorites();
      list = list.filter(function (s) { return favs.indexOf(s.id) !== -1; });
    }

    if (state.filter !== 'all') {
      list = list.filter(function (s) { return s.category === state.filter; });
    }

    if (state.query) {
      var q = state.query.toLowerCase();
      list = list.filter(function (s) {
        var haystack = (s.title + ' ' + s.category + ' ' + s.id + ' ' + s.code).toLowerCase();
        return haystack.indexOf(q) !== -1;
      });
    }

    var sorted = list.slice();
    if (state.sort === 'az') {
      sorted.sort(function (a, b) { return a.title.localeCompare(b.title); });
    } else if (state.sort === 'za') {
      sorted.sort(function (a, b) { return b.title.localeCompare(a.title); });
    } else if (state.sort === 'category') {
      sorted.sort(function (a, b) {
        return a.category === b.category
          ? a.title.localeCompare(b.title)
          : a.category.localeCompare(b.category);
      });
    }

    return sorted;
  }

  // ============================================================
  // RENDER
  // ============================================================
  function buildCard(s) {
    var codeHtml = escapeHtml(s.code);
    var fav = isFavorite(s.id);
    var copyLabel = t('copy');

    return (
      '<div class="snippet-card" data-category="' + s.category + '" data-id="' + s.id + '">' +
        '<div class="snippet-header">' +
          '<div class="snippet-meta">' +
            '<span class="snippet-category">' + s.category + '</span>' +
            '<span class="snippet-title">' + escapeHtml(s.title) + '</span>' +
          '</div>' +
          '<div class="snippet-actions">' +
            '<button class="snippet-favorite' + (fav ? ' active' : '') + '" data-id="' + s.id + '" aria-label="Toggle favorite" aria-pressed="' + fav + '">' +
              '<svg viewBox="0 0 24 24" width="16" height="16"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' +
            '</button>' +
            '<button class="snippet-expand" data-id="' + s.id + '" aria-label="Expand snippet">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="6 9 12 15 18 9"/></svg>' +
            '</button>' +
            '<button class="snippet-copy" data-id="' + s.id + '">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">' +
                '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>' +
                '<path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>' +
              '</svg>' +
              '<span class="copy-text">' + copyLabel + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="snippet-body">' +
          '<pre><code id="code-' + s.id + '">' + codeHtml + '</code></pre>' +
        '</div>' +
      '</div>'
    );
  }

  function render() {
    if (!grid) return;

    var full = getFullList();
    var visible = full.slice(0, state.visibleCount);

    if (visible.length === 0) {
      grid.innerHTML = '<p class="snippets-empty">' + t('noResults') + '</p>';
    } else {
      grid.innerHTML = visible.map(buildCard).join('');
    }

    if (countEl) countEl.textContent = SNIPPETS.length + '+';

    if (showingEl) {
      showingEl.textContent = full.length ? t('showing')(visible.length, full.length) : '';
    }

    if (loadMoreBtn) {
      loadMoreBtn.style.display = visible.length < full.length ? 'inline-flex' : 'none';
    }
  }

  function resetPaging() {
    state.visibleCount = PAGE_SIZE;
  }

  function updateTabCounts() {
    var counts = { all: SNIPPETS.length };
    SNIPPETS.forEach(function (s) {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    document.querySelectorAll('.tab-count').forEach(function (el) {
      var key = el.getAttribute('data-count-for');
      el.textContent = counts[key] ? counts[key] : '';
    });
  }

  // ============================================================
  // INIT
  // ============================================================
  console.log('🚀 Loading ' + SNIPPETS.length + ' snippets...');
  updateTabCounts();
  updateFavoritesCount();
  render();

  // ============================================================
  // FILTER TABS
  // ============================================================
  for (var i = 0; i < tabs.length; i++) {
    (function (tab) {
      tab.addEventListener('click', function () {
        for (var x = 0; x < tabs.length; x++) tabs[x].classList.remove('active');
        tab.classList.add('active');
        state.filter = tab.getAttribute('data-filter');
        resetPaging();
        render();
      });
    })(tabs[i]);
  }

  // ============================================================
  // SEARCH (debounced)
  // ============================================================
  var searchTimer;
  if (searchInput) {
    searchInput.addEventListener('input', function (e) {
      var value = e.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        state.query = value.trim();
        resetPaging();
        render();
      }, 200);
    });
  }

  // ============================================================
  // SORT
  // ============================================================
  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      resetPaging();
      render();
    });
  }

  // ============================================================
  // FAVORITES TOGGLE
  // ============================================================
  if (favoritesToggle) {
    favoritesToggle.addEventListener('click', function () {
      state.favoritesOnly = !state.favoritesOnly;
      favoritesToggle.classList.toggle('active', state.favoritesOnly);
      favoritesToggle.setAttribute('aria-pressed', String(state.favoritesOnly));
      resetPaging();
      render();
      if (state.favoritesOnly && getFavorites().length === 0) {
        showToast(t('noFavorites'), 'success');
      }
    });
  }

  // ============================================================
  // LOAD MORE
  // ============================================================
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function () {
      state.visibleCount += PAGE_SIZE;
      render();
    });
  }

  // ============================================================
  // RANDOM SNIPPET ("Surprise Me")
  // ============================================================
  if (randomBtn) {
    randomBtn.addEventListener('click', function () {
      if (!SNIPPETS.length) return;
      var pick = SNIPPETS[Math.floor(Math.random() * SNIPPETS.length)];

      state.filter = 'all';
      state.favoritesOnly = false;
      state.query = pick.id;
      state.sort = 'default';
      resetPaging();

      for (var x = 0; x < tabs.length; x++) {
        tabs[x].classList.toggle('active', tabs[x].getAttribute('data-filter') === 'all');
      }
      if (favoritesToggle) {
        favoritesToggle.classList.remove('active');
        favoritesToggle.setAttribute('aria-pressed', 'false');
      }
      if (searchInput) searchInput.value = pick.title;
      if (sortSelect) sortSelect.value = 'default';

      render();

      var card = grid.querySelector('[data-id="' + pick.id + '"]');
      if (card) {
        card.classList.add('highlight-pulse');
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function () { card.classList.remove('highlight-pulse'); }, 1600);
      }
    });
  }

  // ============================================================
  // DOWNLOAD VISIBLE SNIPPETS AS FILE
  // ============================================================
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      var list = getFullList();
      if (!list.length) return;

      var separator = '\n// ' + new Array(57).join('-') + '\n\n';
      var content = list.map(function (s) {
        return '// ' + s.title + ' [' + s.category + ']\n\n' + s.code + '\n';
      }).join(separator);

      var blob = new Blob([content], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'kareem-hany-snippets.txt';
      a.click();
      URL.revokeObjectURL(url);

      showToast(t('downloaded'), 'success');
    });
  }

  // ============================================================
  // CARD CLICK DELEGATION (copy / favorite / expand)
  // ============================================================
  if (grid) {
    grid.addEventListener('click', function (e) {
      var copyBtn = e.target.closest('.snippet-copy');
      var favBtn = e.target.closest('.snippet-favorite');
      var expandBtn = e.target.closest('.snippet-expand');

      if (copyBtn) {
        var id = copyBtn.getAttribute('data-id');
        var codeEl = document.getElementById('code-' + id);
        if (!codeEl) return;
        var text = codeEl.textContent;

        var markCopied = function () {
          copyBtn.classList.add('copied');
          var textSpan = copyBtn.querySelector('.copy-text');
          if (textSpan) textSpan.textContent = t('copied');
          setTimeout(function () {
            copyBtn.classList.remove('copied');
            if (textSpan) textSpan.textContent = t('copy');
          }, 2000);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(markCopied);
        } else {
          var ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          markCopied();
        }
        return;
      }

      if (favBtn) {
        var favId = favBtn.getAttribute('data-id');
        var added = toggleFavorite(favId);
        favBtn.classList.toggle('active', added);
        favBtn.setAttribute('aria-pressed', String(added));
        showToast(added ? t('favAdded') : t('favRemoved'), 'success');
        if (state.favoritesOnly && !added) render();
        return;
      }

      if (expandBtn) {
        var card = expandBtn.closest('.snippet-card');
        var body = card && card.querySelector('.snippet-body');
        if (body) {
          body.classList.toggle('expanded');
          expandBtn.classList.toggle('expanded');
        }
      }
    });
  }

  // ============================================================
  // VOICE SEARCH (locale-aware)
  // ============================================================
  if (voiceBtn && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    var recognition = new SpeechRecognition();
    recognition.interimResults = false;

    voiceBtn.addEventListener('click', function () {
      recognition.lang = currentLang() === 'ar' ? 'ar-EG' : 'en-US';
      recognition.start();
      if (voiceStatus) {
        voiceStatus.textContent = t('listening');
        voiceStatus.className = 'voice-search-status listening';
      }
      voiceBtn.classList.add('listening');
    });

    recognition.onresult = function (event) {
      var transcript = event.results[0][0].transcript;
      if (searchInput) searchInput.value = transcript;
      state.query = transcript.trim();
      resetPaging();
      render();

      if (voiceStatus) {
        voiceStatus.textContent = t('searched')(transcript);
        voiceStatus.className = 'voice-search-status success';
        setTimeout(function () {
          if (voiceStatus) {
            voiceStatus.textContent = '';
            voiceStatus.className = 'voice-search-status';
          }
        }, 3000);
      }
      voiceBtn.classList.remove('listening');
    };

    recognition.onerror = function () {
      if (voiceStatus) {
        voiceStatus.textContent = t('voiceError');
        voiceStatus.className = 'voice-search-status error';
        setTimeout(function () {
          if (voiceStatus) {
            voiceStatus.textContent = '';
            voiceStatus.className = 'voice-search-status';
          }
        }, 3000);
      }
      voiceBtn.classList.remove('listening');
    };

    recognition.onend = function () {
      voiceBtn.classList.remove('listening');
    };
  } else if (voiceBtn) {
    voiceBtn.style.display = 'none';
  }

  // ============================================================
  // SHARE BUTTONS
  // ============================================================
  var shareBtns = document.querySelectorAll('.share-btn');
  var pageUrl = encodeURIComponent(window.location.href);
  var pageTitle = encodeURIComponent(document.title);

  for (var b = 0; b < shareBtns.length; b++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        var type = btn.getAttribute('data-share');
        var shareUrl = '';

        switch (type) {
          case 'twitter':
            shareUrl = 'https://twitter.com/intent/tweet?text=' + pageTitle + '&url=' + pageUrl;
            break;
          case 'linkedin':
            shareUrl = 'https://www.linkedin.com/sharing/share-offscreen/?url=' + pageUrl;
            break;
          case 'github':
            shareUrl = 'https://github.com/share?url=' + pageUrl + '&text=' + pageTitle;
            break;
          case 'facebook':
            shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + pageUrl;
            break;
          case 'whatsapp':
            shareUrl = 'https://api.whatsapp.com/send?text=' + pageTitle + '%20' + pageUrl;
            break;
          case 'email':
            shareUrl = 'mailto:?subject=' + pageTitle + '&body=Check%20this%20out:%20' + pageUrl;
            break;
          case 'copy':
            var doCopyLink = function () { showToast(t('linkCopied'), 'success'); };
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(window.location.href).then(doCopyLink);
            } else {
              var ta = document.createElement('textarea');
              ta.value = window.location.href;
              document.body.appendChild(ta);
              ta.select();
              document.execCommand('copy');
              document.body.removeChild(ta);
              doCopyLink();
            }
            return;
          default:
            return;
        }

        if (shareUrl) window.open(shareUrl, '_blank', 'width=600,height=400');
      });
    })(shareBtns[b]);
  }

  // ============================================================
  // KEYBOARD SHORTCUTS ("/" focus search, "Esc" clear)
  // ============================================================
  document.addEventListener('keydown', function (e) {
    var tag = document.activeElement && document.activeElement.tagName;
    var isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if (e.key === '/' && !isTyping) {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    } else if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.value = '';
      state.query = '';
      resetPaging();
      render();
      searchInput.blur();
    }
  });

  // ============================================================
  // RE-RENDER ON LANGUAGE CHANGE (copy labels, empty state, etc.)
  // ============================================================
  var langObserver = new MutationObserver(function () {
    render();
  });
  langObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });

})();
