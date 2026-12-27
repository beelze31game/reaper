(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const categoryDefs = [
    {id:'all', label:'✦ Tout'},
    {id:'provocation', label:'😈 Provocation'},
    {id:'seduction', label:'🔥 Séduction'},
    {id:'dark', label:'💀 Dark'},
    {id:'trash', label:'🎮 Trash talk'},
    {id:'doublesens', label:'🌶️ Double sens'}
  ];
  const intensityDefs = [
    {id:'all', label:'Tout'},
    {id:'soft', label:'Soft'},
    {id:'spicy', label:'Spicy'},
    {id:'savage', label:'Savage'}
  ];
  const storageKey = 'reap-after-dark-favorites-v1';
  const decks = new Map();
  let catalogue = [], byId = new Map(), favorites = new Set(), category = 'all', intensity = 'all', current = null, toastTimer, clearing = false, storageAvailable = true;
  const catLabel = id => categoryDefs.find(c => c.id === id)?.label || id;
  const intensityLabel = id => intensityDefs.find(c => c.id === id)?.label || id;
  function validCatalogue(data) {
    return Array.isArray(data) && data.length > 0 && data.every(q =>
      q && typeof q.id === 'string' && categoryDefs.slice(1).some(c => c.id === q.category) &&
      intensityDefs.slice(1).some(i => i.id === q.intensity) && typeof q.text === 'string' && q.text.trim()
    ) && new Set(data.map(q => q.id)).size === data.length;
  }
  async function loadCatalogue() {
    // Serve the easily editable JSON when hosted; use the bundled JS when opened directly.
    if (location.protocol !== 'file:') {
      try {
        const response = await fetch('./phrases.json', {cache:'no-cache'});
        if (response.ok) {
          const data = await response.json();
          if (validCatalogue(data)) return data;
        }
      } catch (_) { /* offline: fallback */ }
    }
    return validCatalogue(window.REAP_PHRASES) ? window.REAP_PHRASES : [];
  }
  function showToast(message) {
    const toast = $('toast');
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2300);
    if ($('favorites-dialog').open) $('drawer-message').textContent = message;
  }
  function readFavorites() {
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey) || '[]');
      favorites = new Set(Array.isArray(raw) ? raw.filter(id => byId.has(id)) : []);
    } catch (_) {
      storageAvailable = false;
      favorites = new Set();
    }
  }
  function persistFavorites() {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...favorites]));
      storageAvailable = true;
    } catch (_) { storageAvailable = false; }
  }
  function shuffle(items) {
    const copy = items.slice();
    for(let i=copy.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [copy[i],copy[j]] = [copy[j],copy[i]];
    }
    return copy;
  }
  function pool() {
    return catalogue.filter(q => (category === 'all' || q.category === category) && (intensity === 'all' || q.intensity === intensity));
  }
  function deckForFilter() {
    const key = category + ':' + intensity;
    if(!decks.has(key)){
      const items = pool();
      decks.set(key,{items, queue:shuffle(items), drawn:0, last:null});
    }
    return decks.get(key);
  }
  function draw() {
    const deck = deckForFilter();
    if (!deck.items.length) {
      current = null;
      $('quote').textContent = 'Aucune phrase ne correspond à ces filtres.';
      $('quote-tag').textContent = 'Essaie une autre ambiance';
      $('rating').textContent = '';
      $('cycle').textContent = '0 / 0 dans ce cycle';
      $('remaining').textContent = '0 à découvrir';
      $('progress-bar').style.width = '0%';
      for(const id of ['next','copy','save','share']) $(id).disabled = true;
      return;
    }
    if (!deck.queue.length) {
      deck.queue = shuffle(deck.items);
      deck.drawn = 0;
      // Do not immediately repeat the last quote at the cycle boundary.
      if(deck.queue.length > 1 && deck.queue[0].id === deck.last) [deck.queue[0],deck.queue[1]] = [deck.queue[1],deck.queue[0]];
    }
    // Avoid an immediate repeat when changing filters, where possible.
    if (deck.queue.length > 1 && current && deck.queue[0].id === current.id) [deck.queue[0],deck.queue[1]] = [deck.queue[1],deck.queue[0]];
    current = deck.queue.shift();
    deck.last = current.id;
    deck.drawn++;
    $('quote').textContent = current.text;
    $('quote-tag').textContent = catLabel(current.category);
    const strength = {soft:1,spicy:2,savage:3}[current.intensity];
    const rating = $('rating');
    rating.textContent = '◆'.repeat(strength);
    const empty = document.createElement('span');
    empty.textContent = '◇'.repeat(3-strength);
    rating.append(empty);
    rating.setAttribute('aria-label','Intensité : ' + intensityLabel(current.intensity));
    rating.title = intensityLabel(current.intensity);
    $('cycle').textContent = deck.drawn + ' / ' + deck.items.length + ' dans ce cycle';
    $('remaining').textContent = deck.queue.length ? deck.queue.length + ' à découvrir' : 'Cycle terminé !';
    $('progress-bar').style.width = (deck.drawn / deck.items.length * 100) + '%';
    for(const id of ['next','copy','save','share']) $(id).disabled = false;
    updateFavoriteUI();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches && $('quote').animate){
      $('quote').animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:270,easing:'ease-out'});
    }
  }
  function renderFilters(container, defs, selected, onSelect) {
    $(container).replaceChildren();
    for (const def of defs) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-btn';
      button.textContent = def.label;
      button.dataset.value = def.id;
      button.setAttribute('aria-pressed',String(selected() === def.id));
      button.addEventListener('click',() => {
        if(selected() === def.id) return;
        onSelect(def.id);
        for(const candidate of $(container).children) candidate.setAttribute('aria-pressed', String(candidate.dataset.value === selected()));
        draw();
      });
      $(container).append(button);
    }
  }
  function updateFavoriteUI() {
    $('favorite-count').textContent = favorites.size;
    $('drawer-count').textContent = favorites.size;
    const saved = current && favorites.has(current.id);
    const button = $('save');
    button.setAttribute('aria-pressed',String(!!saved));
    button.setAttribute('aria-label',saved ? 'Retirer des favoris' : 'Ajouter aux favoris');
    button.title = button.getAttribute('aria-label');
    button.firstElementChild.textContent = saved ? '♥' : '♡';
    if($('favorites-dialog').open) renderFavorites();
  }
  function toggleFavorite() {
    if(!current) return;
    const saved = favorites.has(current.id);
    if(saved) favorites.delete(current.id); else favorites.add(current.id);
    persistFavorites();
    updateFavoriteUI();
    showToast((saved?'Retirée des favoris.':'Ajoutée aux favoris.') + (storageAvailable?'':' (Session uniquement.)'));
  }
  async function copyText(text) {
    try {
      if(navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) { /* fallback */ }
    const active = document.activeElement;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly','');
    textarea.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0';
    ($('favorites-dialog').open ? $('favorites-dialog') : document.body).append(textarea);
    textarea.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) {}
    textarea.remove();
    active?.focus();
    return ok;
  }
  async function copyPhrase(q) {
    if(!q) return;
    if(await copyText(q.text)) showToast('Punchline copiée !');
    else showToast('Copie indisponible : sélectionne le texte pour le copier.');
  }
  async function sharePhrase() {
    if(!current) return;
    if(navigator.share) {
      try { await navigator.share({text:current.text + '\n— REAP // AFTER DARK'}); return; }
      catch(e) { if(e.name === 'AbortError') return; }
    }
    if(await copyText(current.text + '\n— REAP // AFTER DARK')) showToast('Phrase prête à partager : copiée !');
    else showToast('Partage indisponible sur ce navigateur.');
  }
  function renderFavorites() {
    const list = $('favorites-list');
    list.replaceChildren();
    $('export-favorites').disabled = $('clear-favorites').disabled = favorites.size === 0;
    if (!favorites.size) {
      const empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = 'Aucune punchline sauvegardée. Appuie sur ♡ pour commencer ta collection.';
      list.append(empty);
    }
    for (const id of [...favorites].reverse()) {
      const q = byId.get(id);
      if(!q) continue;
      const item = document.createElement('article');
      item.className = 'favorite-item';
      const text = document.createElement('p');
      text.textContent = q.text;
      const meta = document.createElement('div');
      meta.className = 'favorite-item-meta';
      const label = document.createElement('span');
      label.textContent = catLabel(q.category) + ' · ' + intensityLabel(q.intensity);
      const controls = document.createElement('div');
      const copyButton = document.createElement('button');
      copyButton.type = 'button'; copyButton.textContent = 'Copier';
      copyButton.addEventListener('click',() => copyPhrase(q));
      const removeButton = document.createElement('button');
      removeButton.type = 'button'; removeButton.textContent = 'Retirer';
      removeButton.addEventListener('click',() => {favorites.delete(id);persistFavorites();updateFavoriteUI();showToast('Retirée des favoris.');$('close-favorites').focus();});
      controls.append(copyButton,removeButton); meta.append(label,controls); item.append(text,meta);list.append(item);
    }
  }
  function resetConfirmation() {
    clearing = false;
    $('clear-favorites').textContent = 'Tout supprimer';
  }
  function openFavorites(){
    resetConfirmation();
    $('drawer-message').textContent = storageAvailable ? '' : 'Stockage local indisponible : favoris conservés pour cette session seulement.';
    renderFavorites();
    $('favorites-dialog').showModal();
  }
  function exportFavorites(){
    const lines = [...favorites].map(id => byId.get(id)).filter(Boolean)
      .map(q => '« ' + q.text + ' »\n' + catLabel(q.category) + ' · ' + intensityLabel(q.intensity));
    if(!lines.length) return;
    const blob = new Blob(['REAP // AFTER DARK — Mes favoris\n\n' + lines.join('\n\n')],{type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href=url; a.download='reap-favoris.txt'; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url),2000);
    showToast('Export des favoris lancé.');
  }
  async function init(){
    catalogue = await loadCatalogue();
    byId = new Map(catalogue.map(q => [q.id,q]));
    $('total-count').textContent = catalogue.length;
    readFavorites();
    renderFilters('categories',categoryDefs,()=>category,id=>category=id);
    renderFilters('intensities',intensityDefs,()=>intensity,id=>intensity=id);
    $('next').addEventListener('click',draw);
    $('copy').addEventListener('click',()=>copyPhrase(current));
    $('save').addEventListener('click',toggleFavorite);
    $('share').addEventListener('click',sharePhrase);
    $('open-favorites').addEventListener('click',openFavorites);
    $('close-favorites').addEventListener('click',()=>$('favorites-dialog').close());
    $('favorites-dialog').addEventListener('click',e=>{if(e.target === $('favorites-dialog')) {
      const rect=e.target.getBoundingClientRect();
      if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) e.target.close();
    }});
    $('favorites-dialog').addEventListener('close',()=>{$('open-favorites').focus();resetConfirmation();});
    $('export-favorites').addEventListener('click',exportFavorites);
    $('clear-favorites').addEventListener('click',()=>{
      if(!clearing){clearing=true;$('clear-favorites').textContent='Confirmer la suppression';$('drawer-message').textContent='Cette action supprimera tous tes favoris locaux.';return;}
      favorites.clear();persistFavorites();resetConfirmation();updateFavoriteUI();showToast('Collection effacée.');
    });
    document.addEventListener('keydown',e=>{
      if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||$('favorites-dialog').open||e.target.closest('button,a,input,textarea,select,[contenteditable]')) return;
      if(e.code==='Space'){e.preventDefault();draw();}
      if(e.key.toLowerCase()==='c') copyPhrase(current);
      if(e.key.toLowerCase()==='f') toggleFavorite();
    });
    window.addEventListener('storage',e=>{if(e.key===storageKey){readFavorites();updateFavoriteUI();}});
    updateFavoriteUI();
    draw();
  }
  init();
})();
