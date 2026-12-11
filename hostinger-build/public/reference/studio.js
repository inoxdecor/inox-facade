(() => {
  'use strict';
  const data = JSON.parse(document.getElementById('studio-data').textContent);
  const { collections, finishes } = data;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const collection = slug => collections.find(c => c.slug === slug);
  const finish = slug => finishes.find(f => f.slug === slug);
  const image = f => `/images/finishes/${f.slug}.webp`;
  const text = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  // One native scroll timeline; no wheel interception, scroll locking or animation loop.
  const sequence = $('#drawing-to-building');
  const hero = $('#hero');
  let heroMode = 'scroll', heroFrame = 0;
  hero.onpointermove = null;
  function paintHero() {
    heroFrame = 0;
    const distance = Math.max(1, sequence.offsetHeight - innerHeight);
    const p = heroMode === 'drawing' ? 0 : heroMode === 'built' || reduced.matches ? 1 : Math.max(0, Math.min(1, (scrollY - sequence.offsetTop) / distance));
    hero.style.setProperty('--built', String(p));
    hero.style.setProperty('--photo-edge', `${12 + p * 88}%`);
    sequence.dataset.view = heroMode;
  }
  function scheduleHero() { if (!heroFrame) heroFrame = requestAnimationFrame(paintHero); }
  function configureMotion() {
    heroMode = reduced.matches ? 'built' : 'scroll';
    $$('[data-hero-view]').forEach(button => { button.disabled = reduced.matches && button.dataset.heroView !== 'built'; button.setAttribute('aria-pressed', String(button.dataset.heroView === heroMode)); });
    $('.studio-hero-controls>p').textContent = reduced.matches ? 'Static photographic view' : 'Scroll to reveal the building';
    sequence.classList.toggle('is-enhanced', !reduced.matches);
    hero.classList.toggle('studio-drawing-active', !reduced.matches);
    paintHero();
  }
  $$('[data-hero-view]').forEach(button => button.addEventListener('click', () => {
    heroMode = button.dataset.heroView;
    $$('[data-hero-view]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    paintHero();
  }));
  addEventListener('scroll', scheduleHero, { passive: true });
  addEventListener('resize', scheduleHero, { passive: true });
  reduced.addEventListener('change', configureMotion);
  configureMotion();

  // Specification comparison is generated from the shared catalogue, never inferred.
  function card(c) {
    const rows = [['Material / alloy', c.material], ['Dimensions', c.specs.Sizes || c.specs['Maximum panel size'] || c.specs.Diameters || c.specs.Profiles || c.specs.Dimensions || 'Confirm with INOX'], ['Thickness', c.specs.Thickness || 'Not specified in the brochure'], ['Length', c.specs.Length || 'Not specified in the brochure'], ['Finish systems', c.finishes.join(' · ')], ['Applications', c.applications.join(' · ')]];
    return `<article class="studio-system-card"><div class="studio-system-photo"><img src="${c.image}" alt="${c.name} brochure application" loading="lazy"><span>Brochure / page ${c.page}</span></div><div class="studio-system-copy"><h3>${c.name}</h3><p>${text(c.short)}</p><dl>${rows.map(([k,v]) => `<dt>${k}</dt><dd>${text(v)}</dd>`).join('')}</dl>${c.note ? `<p class="studio-note">${text(c.note)}</p>` : ''}<a class="studio-text-link" href="/collections/${c.slug}">Explore full system</a></div></article>`;
  }
  function alignComparison() {
    const cards = $$('.studio-system-card');
    if (cards.length !== 2) return;
    const groups = [['.studio-system-copy h3'], ['.studio-system-copy>p:first-of-type'], ...Array.from({ length: 6 }, (_, i) => [`.studio-system-copy dt:nth-of-type(${i+1})`, `.studio-system-copy dd:nth-of-type(${i+1})`])];
    cards.forEach(c => c.querySelectorAll('h3, .studio-system-copy>p:first-of-type, dt, dd').forEach(el => { el.style.minHeight = ''; }));
    for (const selectors of groups) {
      const sets = innerWidth > 1050 ? [selectors] : selectors.map(selector => [selector]);
      for (const set of sets) {
        const elements = cards.flatMap(c => set.map(selector => c.querySelector(selector))).filter(Boolean);
        const height = Math.ceil(Math.max(...elements.map(el => el.getBoundingClientRect().height)));
        elements.forEach(el => { el.style.minHeight = `${height}px`; });
      }
    }
  }
  function compare() { $('#system-comparison').innerHTML = card(collection($('#compare-a').value)) + card(collection($('#compare-b').value)); alignComparison(); }
  let comparisonFrame = 0;
  addEventListener('resize', () => { if (!comparisonFrame) comparisonFrame = requestAnimationFrame(() => { comparisonFrame = 0; alignComparison(); }); }, { passive: true });
  document.fonts.ready.then(alignComparison);
  $('#compare-a').addEventListener('change', compare);
  $('#compare-b').addEventListener('change', compare);
  $('#compare-swap').addEventListener('click', () => { const a = $('#compare-a').value; $('#compare-a').value = $('#compare-b').value; $('#compare-b').value = a; compare(); });
  function wipeFinishes() {
    ['left', 'right'].forEach(side => { const f = finish($(`#wipe-${side}`).value); $(`#wipe-${side}-image`).src = image(f); $(`#wipe-${side}-image`).alt = `${f.name} original brochure swatch`; $(`#wipe-${side}-name`).textContent = f.name; });
    $('#wipe-availability').textContent = ['left', 'right'].map(side => { const f = finish($(`#wipe-${side}`).value); return `${f.name}: ${f.collections.map(slug => collection(slug).name).join(', ')} (brochure page ${f.sourcePage}).`; }).join(' ');
  }
  ['#wipe-left', '#wipe-right'].forEach(id => $(id).addEventListener('change', wipeFinishes));
  $('#finish-divider').addEventListener('input', e => { const n = Number(e.target.value); $('#finish-wipe').style.setProperty('--split', `${n}%`); $('#finish-divider-value').textContent = `${n} / ${100-n}`; });
  wipeFinishes();

  // Source photography to original drawing, without inventing a section or physical scale.
  let detailStage = 'building';
  const detailSources = {
    'fluting-series': '/images/products/fluting-series.webp',
    'box-profiles': '/images/products/box-profiles.webp',
    'perforated-panels': '/images/products/perforated-panels.webp',
    'designer-panels': '/images/applications/designer-detail.webp',
    'aluminium-bamboo': '/images/products/aluminium-bamboo.webp',
  };
  function detail() {
    const c = collection($('#detail-system').value);
    const src = detailStage === 'building' ? c.image : detailStage === 'surface' ? detailSources[c.slug] : `/images/technical/${c.drawing}.webp`;
    const labels = { building: 'Building', surface: 'Product / surface detail', drawing: c.slug === 'designer-panels' || c.slug === 'perforated-panels' ? 'Original pattern reference' : 'Original profile reference' };
    const panel = $('#detail-panel');
    panel.dataset.stage = detailStage;
    $('#detail-image').src = src;
    $('#detail-image').alt = `${c.name}: ${labels[detailStage]}, source brochure page ${c.page}`;
    $('#detail-phase').textContent = `${labels[detailStage]} / ${c.name}`;
    $('#detail-caption').textContent = `${detailStage === 'drawing' ? 'Original geometry preserved from the brochure.' : 'Source brochure photograph.'} Page ${c.page}.`;
    $('#detail-original').href = `/images/technical/${c.drawing}.webp`;
    $('#detail-original').textContent = c.slug === 'designer-panels' || c.slug === 'perforated-panels' ? 'Open original pattern reference' : 'Open original profile reference';
    $$('#detail-tabs button').forEach(button => { const selected = button.dataset.detailStage === detailStage; button.setAttribute('aria-selected', String(selected)); button.tabIndex = selected ? 0 : -1; });
    panel.setAttribute('aria-labelledby', `detail-tab-${detailStage}`);
  }
  $('#detail-system').addEventListener('change', detail);
  $$('#detail-tabs button').forEach(button => button.addEventListener('click', () => { detailStage = button.dataset.detailStage; detail(); }));
  $('#detail-tabs').addEventListener('keydown', e => {
    const buttons = $$('#detail-tabs button'); const i = buttons.indexOf(document.activeElement);
    if (i < 0) return;
    const next = e.key === 'ArrowRight' ? (i+1)%3 : e.key === 'ArrowLeft' ? (i+2)%3 : e.key === 'Home' ? 0 : e.key === 'End' ? 2 : -1;
    if (next < 0) return; e.preventDefault(); buttons[next].click(); buttons[next].focus();
  });
  $('#detail-enlarge').addEventListener('click', () => { const dialog = $('#z'); dialog.querySelector('img').src = $('#detail-image').src; dialog.querySelector('img').alt = $('#detail-image').alt; dialog.showModal(); });
  detail();

  // Deliberately photographic ambience, not a light-output or engineering model.
  let originalLighting = false;
  function lighting() {
    const c = collection($('#lighting-system').value), value = Number($('#lighting-time').value), direction = Number($('#lighting-direction').value);
    const label = value < 25 ? 'Daylight' : value < 80 ? 'Dusk' : 'Evening';
    const stage = $('#lighting-stage');
    stage.style.setProperty('--night', originalLighting ? '0' : String(value/100));
    stage.style.setProperty('--beam', `${direction + 100}deg`);
    stage.classList.toggle('show-original', originalLighting);
    $('#lighting-image').src = c.slug === 'designer-panels' ? '/images/applications/designer-detail.webp' : '/images/applications/perforated-facade.webp';
    $('#lighting-image').alt = `${c.name} source photograph: ${originalLighting ? 'original' : 'illustrative '+label.toLowerCase()+' treatment'}`;
    $('#lighting-scene-name').textContent = originalLighting ? 'ORIGINAL PHOTOGRAPH' : label.toUpperCase();
    $('#lighting-collection').textContent = c.name.toUpperCase();
    $('#lighting-time-value').textContent = label;
    $('#lighting-direction-value').textContent = `${direction}°`;
    $$('[data-light-preset]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.lightPreset) === value && !originalLighting)));
    $('#lighting-original').setAttribute('aria-pressed', String(originalLighting));
    $('#lighting-original').textContent = originalLighting ? 'Return to the lighting study' : 'Compare original photograph';
  }
  ['#lighting-time', '#lighting-direction'].forEach(id => $(id).addEventListener('input', () => { originalLighting = false; lighting(); }));
  $('#lighting-system').addEventListener('change', lighting);
  $$('[data-light-preset]').forEach(button => button.addEventListener('click', () => { $('#lighting-time').value = button.dataset.lightPreset; originalLighting = false; lighting(); }));
  $('#lighting-original').addEventListener('click', () => { originalLighting = !originalLighting; lighting(); });
  lighting();

  // Persist only validated material IDs, never names, email or project descriptions.
  const storageKey = 'inox-facade-sample-board-v1';
  const validItem = item => item && typeof item === 'object' && item.finish !== 'custom-ral' && finish(item.finish)?.collections.includes(item.collection);
  let board = [];
  try { const saved = JSON.parse(localStorage.getItem(storageKey) || '[]'); if (Array.isArray(saved)) board = saved.filter(validItem).filter((item,i,all) => all.findIndex(other => item.finish === other.finish && item.collection === other.collection) === i).slice(0,6); } catch { /* Storage can be unavailable; the board still works in memory. */ }
  function saveBoard() { try { localStorage.setItem(storageKey, JSON.stringify(board)); } catch { /* Optional persistence. */ } }
  function invalidateDraft() { $('#sample-email-link').hidden = true; $('#sample-email-link').removeAttribute('href'); $('#sample-request-status').textContent = ''; }
  function setKitStatus(message) { $('#sample-status').textContent = message; }
  function samplePicker() {
    const slug = $('#sample-collection').value;
    const available = finishes.filter(f => f.slug !== 'custom-ral' && f.collections.includes(slug));
    $('#sample-swatches').innerHTML = available.length ? available.map(f => { const selected = board.some(item => item.finish === f.slug && item.collection === slug); return `<button type="button" data-add-sample="${f.slug}" aria-pressed="${selected}"><img src="${image(f)}" alt="" loading="lazy"><span>${f.name}</span><i aria-hidden="true">${selected ? '✓' : '+'}</i></button>`; }).join('') : `<p class="studio-no-samples">The brochure lists finish systems for ${collection(slug).name}, but does not document named colour samples for this collection. <a href="/contact?collection=${slug}">Ask INOX for the physical sample options.</a></p>`;
    $('#sample-availability').textContent = available.length ? `Named samples documented for ${collection(slug).name}. Select a finish to add it to your board.` : 'Finish systems are documented; named colour availability requires confirmation.';
  }
  function drawBoard() {
    $('#sample-board-grid').innerHTML = board.length ? board.map((item,index) => { const f = finish(item.finish), c = collection(item.collection); return `<article class="studio-board-sample"><div class="studio-sample-tile"><img src="${image(f)}" alt="${f.name} original brochure sample"><span>${String(index+1).padStart(2,'0')}</span></div><div><h4>${f.name}</h4><p>${c.name}</p><span>Brochure p. ${f.sourcePage}</span></div><button type="button" data-remove-sample="${index}" aria-label="Remove ${f.name} for ${c.name}">×</button></article>`; }).join('') : '<div class="studio-board-empty"><span>Begin with a surface.</span><p>Select a finish to start your material conversation.</p></div>';
    $('#sample-count').textContent = `${String(board.length).padStart(2,'0')} / 06`;
    $('#sample-print').disabled = !board.length;
    $('#sample-clear').disabled = !board.length;
    samplePicker(); saveBoard(); invalidateDraft();
  }
  $('#sample-collection').addEventListener('change', samplePicker);
  $('#sample-swatches').addEventListener('click', e => {
    const button = e.target.closest('[data-add-sample]'); if (!button) return;
    const item = { finish: button.dataset.addSample, collection: $('#sample-collection').value };
    if (board.some(existing => existing.finish === item.finish && existing.collection === item.collection)) { setKitStatus('This finish and collection are already on your board.'); return; }
    if (board.length === 6) { setKitStatus('Your six-sample board is full. Remove a sample to add another.'); return; }
    board.push(item); drawBoard(); setKitStatus(`${finish(item.finish).name} added for ${collection(item.collection).name}. ${board.length} of 6 samples selected.`);
  });
  $('#sample-board-grid').addEventListener('click', e => {
    const button = e.target.closest('[data-remove-sample]'); if (!button) return;
    const at = Number(button.dataset.removeSample), removed = board[at]; board.splice(at,1); drawBoard();
    setKitStatus(`${finish(removed.finish).name} removed. ${board.length} of 6 samples selected.`);
    ($('#sample-board-grid [data-remove-sample]') || $('#sample-collection')).focus();
  });
  $('#sample-clear').addEventListener('click', () => { board = []; drawBoard(); setKitStatus('Board cleared. Choose a finish to begin again.'); $('#sample-collection').focus(); });
  $('#sample-print').addEventListener('click', () => { if (!board.length) return; document.body.classList.add('studio-print-board'); window.print(); document.body.classList.remove('studio-print-board'); });
  addEventListener('afterprint', () => document.body.classList.remove('studio-print-board'));
  $('#sample-request-form').addEventListener('input', invalidateDraft);
  $('#sample-request-form').addEventListener('submit', e => {
    e.preventDefault();
    if (!board.length) { $('#sample-request-status').textContent = 'Add at least one finish sample to your board before preparing a request.'; $('#sample-collection').focus(); return; }
    const fields = new FormData(e.currentTarget);
    const entries = board.map((item,i) => `${i+1}. ${finish(item.finish).name} — ${collection(item.collection).name} (brochure page ${finish(item.finish).sourcePage})`);
    const message = [`ARCHITECTURAL SAMPLE REQUEST`, `Name: ${String(fields.get('sampleName')).trim()}`, `Email: ${String(fields.get('sampleEmail')).trim()}`, `Company / firm: ${String(fields.get('sampleCompany')).trim()}`, `Project location: ${String(fields.get('sampleLocation')).trim()}`, `Requested finish samples:\n${entries.join('\n')}`, `Project notes: ${String(fields.get('sampleNotes') || '').trim()}`, 'Please confirm physical sample availability and the appropriate coating specification for this project.'].join('\n\n');
    const href = `mailto:info@inoxdecor.com?subject=${encodeURIComponent('Architectural sample request — '+String(fields.get('sampleCompany')).trim())}&body=${encodeURIComponent(message)}`;
    const link = $('#sample-email-link'); link.href = href; link.hidden = false;
    $('#sample-request-status').textContent = 'Sample request draft prepared. Send it from your email application to complete the request; no samples or delivery have been confirmed.';
    location.href = href;
  });
  drawBoard();
  if (board.length) setKitStatus(`Your saved board is ready: ${board.length} of 6 samples.`);

  // Contextual paths from the original product explorer into the new tools.
  const explorer = $('#xp');
  function explorerLinks() {
    if (explorer.querySelector('.studio-explorer-tools')) return;
    const current = Number($('#tabs [aria-selected="true"]')?.dataset.k || 0);
    const c = collections[current];
    const links = document.createElement('div'); links.className = 'studio-explorer-tools';
    links.innerHTML = `<a href="#detail-mode" data-open-detail="${c.slug}">Explore the detail</a><a href="#material-desk" data-open-compare="${c.slug}">Compare this system</a><a href="#sample-kit" data-open-kit="${c.slug}">Find finish samples</a>`;
    explorer.append(links);
  }
  new MutationObserver(explorerLinks).observe(explorer, { childList: true }); explorerLinks();
  document.addEventListener('click', e => {
    const detailLink = e.target.closest('[data-open-detail]'); if (detailLink) { $('#detail-system').value = detailLink.dataset.openDetail; detailStage = 'building'; detail(); }
    const compareLink = e.target.closest('[data-open-compare]'); if (compareLink) { $('#compare-a').value = compareLink.dataset.openCompare; compare(); }
    const kitLink = e.target.closest('[data-open-kit]'); if (kitLink) { $('#sample-collection').value = kitLink.dataset.openKit; samplePicker(); }
  });
})();
