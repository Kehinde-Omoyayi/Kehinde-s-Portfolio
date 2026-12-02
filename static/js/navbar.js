(function () {
  "use strict";
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  if (!searchInput) return;

  let debounceTimer;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    const query = e.target.value.trim();

    if (query.length < 2) {
      searchResults.innerHTML = '';
      return;
    }

    debounceTimer = setTimeout(() => {
      const scope = document.body.dataset.searchScope || 'all';
      fetch(`/search/?q=${encodeURIComponent(query)}&scope=${scope}`)
        .then(res => res.json())
        .then(data => {
          if (data.results && data.results.length > 0) {
            searchResults.innerHTML = data.results.map(item => `
              <li class="search-result-item">
                <a href="${item.url}">
                  <span class="sr-type">${item.type}</span>
                  <span class="sr-title">${item.title}</span>
                  ${item.meta ? `<span class="sr-meta">${item.meta.substring(0, 80)}...</span>` : ''}
                </a>
              </li>
            `).join('');
          } else {
            searchResults.innerHTML = `<li class="search-result-item"><span class="sr-title">No results found for "${query}"</span></li>`;
          }
        })
        .catch(err => console.error('Search error:', err));
    }, 300);
  });
})();

(function () {
  "use strict";
  const bar = document.querySelector(".scroll-progress");
  if (!bar) return;

  function onScroll() {
    const el = document.documentElement;
    const max = el.scrollHeight - el.clientHeight;
    const pct = max > 0 ? (el.scrollTop / max) * 100 : 0;
    bar.style.width = pct + "%";
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
})();