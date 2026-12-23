const TREE_RECORDS = [
  {
    id: 'zeytin',
    no: 1,
    name: 'Zeytin',
    latin: 'Olea europaea',
    isPrimary: true,
    category: 'high',
    statusLabel: 'Güçlü',
    confidenceLabel: 'Yüksek Güven',
    confidenceLevel: 5,
    badgeClass: 'badge-high',
    photos: [
      { file: 'images/agac9.jpeg', caption: 'agac9.jpeg — Zeytin ağacı ve sağdaki kalın gövdeli komşu ağaç' }
    ],
    summary:
      'Yaprak formu ve dallardaki meyveler sayesinde tür teşhisi yüksek güvenle doğrulanmaktadır.',
    features: [
      'Dar, uzun ve gümüşi gri-yeşil yaprak yapısı belirgin.',
      'Dallarda olgunlaşıp siyahlaşmış zeytin meyveleri açıkça görülüyor.',
      'Sağ tarafta zeytinin hemen yanında ayrı bir kalın gövdeli ağaç daha yer alıyor.'
    ],
    neededPhoto:
      'Zeytinin teşhisi güçlüdür; ancak hemen yanında görünen kalın gövdeli komşu ağacın türü bu açıdan belirlenemediği için onun yaprak ve kabuk fotoğrafı çekilmelidir.'
  },
  {
    id: 'erguvan',
    no: 2,
    name: 'Erguvan',
    latin: 'Cercis siliquastrum (Olma İhtimali)',
    isPrimary: true,
    category: 'estimated',
    statusLabel: 'Tahmini',
    confidenceLabel: 'Orta-Düşük Güven',
    confidenceLevel: 3,
    badgeClass: 'badge-mid',
    photos: [
      { file: 'images/agac2.jpeg', caption: 'agac2.jpeg — Sararmış geniş oval/kalpsi yapraklar' },
      { file: 'images/agac5.jpeg', caption: 'agac5.jpeg — Çok dallı, çalımsı gövde yapısı' }
    ],
    summary:
      'Sonbahar yaprak rengi ve gövde dallanması erguvana benzemekle birlikte kesin teşhis için yakın yaprak detayı gerekir.',
    features: [
      'Yapraklar geniş, ovalimsi ve yer yer kalp biçimini andırıyor.',
      'Çok dallı, çalımsı bir gövde ve taç yapısı gözlemleniyor.',
      'Mevsimsel sararma nedeniyle yaprak kenarı ve damar detayı uzaktan seçilemiyor.'
    ],
    neededPhoto:
      'Yaprağın üst ve alt yüzeyini yakından gösteren, varsa dal üzerindeki kuru meyve baklalarını (legümen) içeren net bir fotoğraf çekilmeli.'
  },
  {
    id: 'citlenbik',
    no: 3,
    name: 'Çitlenbik',
    latin: 'Celtis australis (Muhtemel)',
    isPrimary: true,
    category: 'estimated',
    statusLabel: 'Tahmini',
    confidenceLabel: 'Düşük-Orta Güven',
    confidenceLevel: 2,
    badgeClass: 'badge-low',
    photos: [
      { file: 'images/agac6.jpeg', caption: 'agac6.jpeg — Geniş taç yapısı ve koyu renkli gövde' },
      { file: 'images/agac7.jpeg', caption: 'agac7.jpeg — Duvar kenarındaki diğer açı ve sık yaprak dokusu' }
    ],
    summary:
      'Gövde rengi ve genel taç formu çitlenbik ile uyumlu görünse de yaprakların uzaktan küçük görünmesi kesinleştirmeyi zorlaştırıyor.',
    features: [
      'Geniş taç yapısı ve koyu gri-kahverengi gövde dokusu.',
      'Yapraklar uzaktan küçük, ince dokulu ve sık görünüyor.',
      'Yakın yaprak ve yaprak kenarı dişliliği fotoğrafı olmadan tür kesinleşmiyor.'
    ],
    neededPhoto:
      'Bir daldaki yaprakların üst yüzeyi, alt yüzeyindeki damarlanma/tüylülük ve yaprak kenarındaki testere dişlerini gösteren yakın çekim alınmalı.'
  },
  {
    id: 'cinar',
    no: 4,
    name: 'Doğu Çınarı (Ön Gözlem)',
    latin: 'Platanus orientalis (Tahmini)',
    isPrimary: false,
    category: 'extra',
    statusLabel: 'Ön Gözlem',
    confidenceLabel: 'Görsel Ön Teşhis',
    confidenceLevel: 4,
    badgeClass: 'badge-extra',
    photos: [
      { file: 'images/agac3.jpeg', caption: 'agac3.jpeg — Metal Teknolojisi Alanı önündeki büyük ağaç' }
    ],
    summary:
      'Klasördeki ek fotoğraflardan birinde atölye binası önünde büyük, elsi (loblu) yapraklı bir çınar ağacı görülüyor.',
    features: [
      'Derin loblu, el biçiminde geniş çınar yaprakları.',
      'Kalın, hafif eğimli ana gövde ve geniş tepe tacı.',
      'Ön plandaki yapraklar türün Platanus cinsi olduğunu güçlü biçimde düşündürüyor.'
    ],
    neededPhoto:
      'Gövde kabuğu (pul pul dökülme durumu) ve küresel meyve toplulukları yakından fotoğraflanarak Doğu Çınarı / Londra Çınarı ayrımı yapılabilir.'
  },
  {
    id: 'cam',
    no: 5,
    name: 'Çam Türü (Ön Gözlem)',
    latin: 'Pinus sp. (Tahmini)',
    isPrimary: false,
    category: 'extra',
    statusLabel: 'Ön Gözlem',
    confidenceLabel: 'Görsel Ön Teşhis',
    confidenceLevel: 4,
    badgeClass: 'badge-extra',
    photos: [
      { file: 'images/agac8.jpeg', caption: 'agac8.jpeg — Çatlaklı gövde ve iğne yapraklı taç' }
    ],
    summary:
      'Kızıl-kahverengi derin çatlaklı gövde kabuğu ve üst dallardaki kozalaklarla tipik bir çam ağacı.',
    features: [
      'Kalın, boyuna çatlaklı kızıl-kahve gövde kabuğu.',
      'İğne yapraklı herdemyeşil taç ve kuru dallar arasında kozalaklar.',
      'Fıstık çamı veya kızılçam olma ihtimali yüksek.'
    ],
    neededPhoto:
      'Düşmüş veya dal üzerindeki bir kozalak ile iğne yaprak demetinin (ikili mi üçlü mü olduğu) yakından çekimi kesin tür ayrımını sağlar.'
  },
  {
    id: 'kurtbagri',
    no: 6,
    name: 'Parlak Yapraklı Herdemyeşil',
    latin: 'Ligustrum lucidum (Tahmini)',
    isPrimary: false,
    category: 'extra',
    statusLabel: 'Ön Gözlem',
    confidenceLabel: 'Düşük-Orta Güven',
    confidenceLevel: 2,
    badgeClass: 'badge-extra',
    photos: [
      { file: 'images/agac1.jpeg', caption: 'agac1.jpeg — Parlak yapraklar ve uç salkımlar' }
    ],
    summary:
      'Çöp kutusu ve tel çit yanında yer alan parlak geniş yapraklı, dal uçlarında salkım tomurcuklu herdemyeşil ağaç.',
    features: [
      'Sivri uçlu, parlak koyu yeşil ve karşılıklı dizilimli yapraklar.',
      'Dal uçlarında çok sayıda küçük tomurcuk/meyve salkımı (panikula).',
      'Japon kurtbağrı (Ligustrum lucidum) veya defne/taflan grubuyla benzerlik gösteriyor.'
    ],
    neededPhoto:
      'Salkım ucundaki meyve/tomurcukların ve yaprak sapı diziliminin makro çekimi ile kesinleştirilebilir.'
  },
  {
    id: 'yukka',
    no: 7,
    name: 'Avize Ağacı / Yukka',
    latin: 'Yucca sp. (Görsel Gözlem)',
    isPrimary: false,
    category: 'extra',
    statusLabel: 'Görsel Gözlem',
    confidenceLabel: 'Orta-Yüksek Güven',
    confidenceLevel: 4,
    badgeClass: 'badge-extra',
    photos: [
      { file: 'images/agac4.jpeg', caption: 'agac4.jpeg — Kılıç biçimli rozet yapraklar' }
    ],
    summary:
      'Bahçe kenarında rozet formunda dizilmiş sert, kılıç biçimli yapraklarıyla süs bitkisi olarak dikilen yukka.',
    features: [
      'Sert, dik ve sivri uçlu kılıç şeklinde yapraklar.',
      'Alt kısımlarda kurumuş eski yaprak eteği.',
      'Peyzaj düzenlemesinde sık kullanılan herdemyeşil form.'
    ],
    neededPhoto:
      'Alt gövde yapısı ve varsa çiçek sapı kalıntısı görülürse tam alt tür (Yucca gloriosa / aloifolia) netleşir.'
  }
];

const GALLERY_PHOTOS = [
  { file: 'images/agac1.jpeg', label: 'agac1.jpeg', title: 'Parlak Yapraklı Herdemyeşil', treeId: 'kurtbagri' },
  { file: 'images/agac2.jpeg', label: 'agac2.jpeg', title: 'Erguvan (Tahmini)', treeId: 'erguvan' },
  { file: 'images/agac3.jpeg', label: 'agac3.jpeg', title: 'Doğu Çınarı (Ön Gözlem)', treeId: 'cinar' },
  { file: 'images/agac4.jpeg', label: 'agac4.jpeg', title: 'Avize Ağacı / Yukka', treeId: 'yukka' },
  { file: 'images/agac5.jpeg', label: 'agac5.jpeg', title: 'Çok Dallı Gövde (Erguvan İhtimali)', treeId: 'erguvan' },
  { file: 'images/agac6.jpeg', label: 'agac6.jpeg', title: 'Çitlenbik (Tahmini)', treeId: 'citlenbik' },
  { file: 'images/agac7.jpeg', label: 'agac7.jpeg', title: 'Duvar Kenarı Taç (Çitlenbik İhtimali)', treeId: 'citlenbik' },
  { file: 'images/agac8.jpeg', label: 'agac8.jpeg', title: 'Çam Türü (Ön Gözlem)', treeId: 'cam' },
  { file: 'images/agac9.jpeg', label: 'agac9.jpeg', title: 'Zeytin & Kalın Gövdeli Komşu Ağaç', treeId: 'zeytin' }
];

const CHECKLIST_TASKS = [
  {
    id: 'chk-erguvan-top',
    text: '2. Ağaç (Erguvan tahmini): Yaprağın üst yüzeyini ve damar yapısını yakından çek.'
  },
  {
    id: 'chk-erguvan-bottom',
    text: '2. Ağaç (Erguvan tahmini): Yaprağın alt yüzeyini ve gövde/dal detayını çek.'
  },
  {
    id: 'chk-citlenbik-leaf',
    text: '3. Ağaç (Çitlenbik tahmini): Yaprağın üst-alt yüzeyi ve kenar dişlerini net çek.'
  },
  {
    id: 'chk-olive-neighbor',
    text: 'Zeytinin (agac9) sağındaki kalın gövdeli ağacın yaprak ve kabuğunu ayrıca fotoğrafla.'
  },
  {
    id: 'chk-extra-cones',
    text: 'Ek türler için çam kozalağı ve kurtbağrı salkım uçlarının yakın çekimini ekle.'
  }
];

const STORAGE_KEY = 'agaclar-saha-checklist-v1';

// State
let activeFilter = 'all';
let searchTerm = '';
let showAllInTable = false;
let currentModalTreeIndex = 0;

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const filterPills = document.getElementById('filterPills');
const searchInput = document.getElementById('searchInput');
const cardsGrid = document.getElementById('cardsGrid');
const emptyState = document.getElementById('emptyState');
const speciesTableBody = document.getElementById('speciesTableBody');
const toggleAllTable = document.getElementById('toggleAllTable');
const galleryGrid = document.getElementById('galleryGrid');
const checklistItemsEl = document.getElementById('checklistItems');
const checklistProgressEl = document.getElementById('checklistProgress');
const progressFillEl = document.getElementById('progressFill');
const resetChecklistBtn = document.getElementById('resetChecklist');

// Modal elements
const detailModal = document.getElementById('detailModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalThumbs = document.getElementById('modalThumbs');
const modalBadges = document.getElementById('modalBadges');
const modalTitle = document.getElementById('modalTitle');
const modalLatin = document.getElementById('modalLatin');
const modalSummary = document.getElementById('modalSummary');
const modalFeatures = document.getElementById('modalFeatures');
const modalNeeded = document.getElementById('modalNeeded');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');

// Mobile navigation
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Helper: confidence dots
function renderConfidenceDots(level) {
  let html = '<span class="confidence-dots" aria-hidden="true">';
  for (let i = 1; i <= 5; i += 1) {
    html += `<span class="${i <= level ? 'on' : ''}"></span>`;
  }
  html += '</span>';
  return html;
}

// Render cards
function getFilteredTrees() {
  const q = searchTerm.trim().toLocaleLowerCase('tr');
  return TREE_RECORDS.filter((tree) => {
    const matchesFilter =
      activeFilter === 'all' ||
      (activeFilter === 'primary' && tree.isPrimary) ||
      (activeFilter === 'high' && tree.category === 'high') ||
      (activeFilter === 'estimated' && tree.category === 'estimated') ||
      (activeFilter === 'extra' && tree.category === 'extra');

    if (!matchesFilter) return false;
    if (!q) return true;

    const haystack = [
      tree.name,
      tree.latin,
      tree.summary,
      tree.statusLabel,
      tree.confidenceLabel,
      ...tree.features
    ]
      .join(' ')
      .toLocaleLowerCase('tr');

    return haystack.includes(q);
  });
}

function renderCards() {
  const list = getFilteredTrees();
  cardsGrid.innerHTML = '';

  if (list.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  list.forEach((tree) => {
    const card = document.createElement('article');
    card.className = 'tree-card';

    const photoCountText =
      tree.photos.length > 1 ? `${tree.photos.length} fotoğraf` : '1 fotoğraf';

    card.innerHTML = `
      <div class="card-media" data-open-id="${tree.id}">
        <img src="${tree.photos[0].file}" alt="${tree.name} (${tree.latin})" loading="lazy" />
        <span class="photo-tag">${tree.isPrimary ? `${tree.no}. Ana Fotoğraf` : `Ek Kayıt #${tree.no}`}</span>
      </div>
      <div class="card-content">
        <div class="card-top">
          <span class="badge ${tree.badgeClass}">${tree.confidenceLabel}</span>
          ${renderConfidenceDots(tree.confidenceLevel)}
        </div>
        <h3>${tree.name}</h3>
        <p class="latin-name">${tree.latin}</p>
        <ul class="feature-list">
          ${tree.features.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        <div class="card-footer">
          <span class="photo-count">${photoCountText}</span>
          <button type="button" class="btn-card" data-open-id="${tree.id}">Detayı Aç</button>
        </div>
      </div>
    `;
    cardsGrid.appendChild(card);
  });
}

// Render summary table
function renderTable() {
  const rows = showAllInTable ? TREE_RECORDS : TREE_RECORDS.filter((t) => t.isPrimary);
  speciesTableBody.innerHTML = rows
    .map(
      (tree) => `
      <tr data-open-id="${tree.id}" tabindex="0">
        <td><strong>${tree.no}</strong></td>
        <td><strong>${tree.name}</strong></td>
        <td><em>${tree.latin}</em></td>
        <td><span class="badge ${tree.badgeClass}">${tree.statusLabel}</span></td>
        <td>${tree.confidenceLabel}</td>
        <td><img class="table-thumb" src="${tree.photos[0].file}" alt="${tree.name}" loading="lazy" /></td>
      </tr>
    `
    )
    .join('');
}

// Render 9-photo gallery
function renderGallery() {
  galleryGrid.innerHTML = GALLERY_PHOTOS.map(
    (item) => `
    <figure class="gallery-item" data-open-id="${item.treeId}" data-photo="${item.file}" tabindex="0">
      <img src="${item.file}" alt="${item.title}" loading="lazy" />
      <figcaption>
        <div>
          <strong>${item.title}</strong>
          <small>${item.label}</small>
        </div>
      </figcaption>
    </figure>
  `
  ).join('');
}

// Checklist logic with localStorage
function loadChecklistState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveChecklistState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable in private browsing; ignore safely
  }
}

function renderChecklist() {
  const state = loadChecklistState();
  let doneCount = 0;

  checklistItemsEl.innerHTML = '';

  CHECKLIST_TASKS.forEach((task) => {
    const checked = Boolean(state[task.id]);
    if (checked) doneCount += 1;

    const li = document.createElement('li');
    const label = document.createElement('label');
    if (checked) label.classList.add('done');

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = checked;
    input.addEventListener('change', () => {
      const nextState = loadChecklistState();
      nextState[task.id] = input.checked;
      saveChecklistState(nextState);
      renderChecklist();
    });

    const span = document.createElement('span');
    span.textContent = task.text;

    label.appendChild(input);
    label.appendChild(span);
    li.appendChild(label);
    checklistItemsEl.appendChild(li);
  });

  const total = CHECKLIST_TASKS.length;
  checklistProgressEl.textContent = `${doneCount} / ${total} tamamlandı`;
  progressFillEl.style.width = `${Math.round((doneCount / total) * 100)}%`;
}

resetChecklistBtn.addEventListener('click', () => {
  saveChecklistState({});
  renderChecklist();
});

// Modal logic
function setModalPhoto(photoObj) {
  modalImage.src = photoObj.file;
  modalImage.alt = photoObj.caption;

  modalThumbs.querySelectorAll('.modal-thumb-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.file === photoObj.file);
  });
}

function openModalById(treeId, preferredPhotoFile = null) {
  const idx = TREE_RECORDS.findIndex((t) => t.id === treeId);
  if (idx === -1) return;

  currentModalTreeIndex = idx;
  const tree = TREE_RECORDS[idx];

  modalBadges.innerHTML = `
    <span class="badge ${tree.badgeClass}">${tree.statusLabel} • ${tree.confidenceLabel}</span>
    <span class="badge badge-extra">${tree.isPrimary ? 'Ana Teşhis Listesi' : 'Klasördeki Ek Gözlem'}</span>
  `;

  modalTitle.textContent = tree.name;
  modalLatin.textContent = tree.latin;
  modalSummary.textContent = tree.summary;
  modalFeatures.innerHTML = tree.features.map((f) => `<li>${f}</li>`).join('');
  modalNeeded.textContent = tree.neededPhoto;

  modalThumbs.innerHTML = '';
  if (tree.photos.length > 1) {
    tree.photos.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal-thumb-btn';
      btn.dataset.file = p.file;
      btn.innerHTML = `<img src="${p.file}" alt="${p.caption}" />`;
      btn.addEventListener('click', () => setModalPhoto(p));
      modalThumbs.appendChild(btn);
    });
  }

  const startPhoto =
    tree.photos.find((p) => p.file === preferredPhotoFile) || tree.photos[0];
  setModalPhoto(startPhoto);

  detailModal.hidden = false;
  detailModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  detailModal.hidden = true;
  detailModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function stepModal(delta) {
  const total = TREE_RECORDS.length;
  const nextIndex = (currentModalTreeIndex + delta + total) % total;
  openModalById(TREE_RECORDS[nextIndex].id);
}

modalClose.addEventListener('click', closeModal);
modalPrev.addEventListener('click', () => stepModal(-1));
modalNext.addEventListener('click', () => stepModal(1));

detailModal.addEventListener('click', (e) => {
  if (e.target === detailModal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (detailModal.hidden) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') stepModal(-1);
  if (e.key === 'ArrowRight') stepModal(1);
});

// Touch swipe support on modal image for mobile
let touchStartX = 0;
modalImage.addEventListener(
  'touchstart',
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true }
);
modalImage.addEventListener(
  'touchend',
  (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 45) {
      stepModal(diff > 0 ? -1 : 1);
    }
  },
  { passive: true }
);

// Global delegated click / keyboard handler for opening tree details
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-id]');
  if (!trigger) return;
  openModalById(trigger.dataset.openId, trigger.dataset.photo || null);
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const trigger = e.target.closest('[data-open-id]');
  if (trigger && trigger.tagName !== 'BUTTON') {
    openModalById(trigger.dataset.openId, trigger.dataset.photo || null);
  }
});

// Filter & search events
filterPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  activeFilter = btn.dataset.filter;
  filterPills.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
  btn.classList.add('active');
  renderCards();
});

searchInput.addEventListener('input', (e) => {
  searchTerm = e.target.value;
  renderCards();
});

toggleAllTable.addEventListener('change', (e) => {
  showAllInTable = e.target.checked;
  renderTable();
});

// Initial render
renderCards();
renderTable();
renderGallery();
renderChecklist();
