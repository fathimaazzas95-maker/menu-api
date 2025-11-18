// script.js
const output = document.getElementById('output');
const btnFull = document.getElementById('btn-full');
const btnVeg = document.getElementById('btn-veg');
const btnCats = document.getElementById('btn-cats');

function showError(err) {
  output.innerHTML = `<div class="card"><div class="info"><p class="name">Error</p><p class="meta">${err}</p></div></div>`;
}

function formatPrice(p) {
  return `₹${p.toFixed ? p.toFixed(0) : p}`;
}

function renderMenu(items) {
  if (!items.length) {
    output.innerHTML = `<p class="hint">No items to show.</p>`;
    return;
  }

  output.innerHTML = '';
  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';

    const info = document.createElement('div');
    info.className = 'info';

    const name = document.createElement('p');
    name.className = 'name';
    name.textContent = item.name;

    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.innerHTML = `${item.category} • ${formatPrice(item.price)} ${item.isVegetarian ? '<span class="badge">VEG</span>' : ''}`;

    const desc = document.createElement('p');
    desc.className = 'meta';
    desc.style.marginTop = '8px';
    desc.textContent = item.description;

    info.appendChild(name);
    info.appendChild(meta);
    info.appendChild(desc);

    const price = document.createElement('div');
    price.className = 'price';
    price.textContent = formatPrice(item.price);

    card.appendChild(info);
    card.appendChild(price);

    output.appendChild(card);
  });
}

function renderCategories(categoriesObj) {
  const cats = categoriesObj.categories || [];
  if (!cats.length) {
    output.innerHTML = `<p class="hint">No categories to show.</p>`;
    return;
  }
  output.innerHTML = '';
  cats.forEach(c => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<div class="info"><p class="name">${c.name}</p><p class="meta">${c.itemCount} item(s)</p></div><div class="price"> </div>`;
    output.appendChild(card);
  });
}

// Fetch helpers
async function fetchJson(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    return await res.json();
  } catch (err) {
    throw err;
  }
}

// Button handlers
btnFull.addEventListener('click', async () => {
  output.innerHTML = `<p class="hint">Loading full menu…</p>`;
  try {
    const items = await fetchJson('/menu');
    renderMenu(items);
  } catch (err) {
    showError(err.message);
  }
});

btnVeg.addEventListener('click', async () => {
  output.innerHTML = `<p class="hint">Loading vegetarian options…</p>`;
  try {
    const items = await fetchJson('/menu/vegetarian');
    renderMenu(items);
  } catch (err) {
    showError(err.message);
  }
});

btnCats.addEventListener('click', async () => {
  output.innerHTML = `<p class="hint">Loading categories…</p>`;
  try {
    const cats = await fetchJson('/menu/categories');
    renderCategories(cats);
  } catch (err) {
    showError(err.message);
  }
});
