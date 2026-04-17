/*
  OrgFarm - Services.js
  Organic supplier search and display logic.

  Contents:
  1. District lookup data by state
  2. Supplier data (shops)
  3. Services namespace - search, updateDistricts, render
  4. Star rating renderer
  5. Page load initialization
*/

const DISTRICTS_BY_STATE = {
  'Tamil Nadu'     : ['Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Tiruchirappalli', 'Tirunelveli'],
  'Kerala'         : ['Kochi', 'Kozhikode', 'Thiruvananthapuram', 'Thrissur', 'Palakkad'],
  'Karnataka'      : ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubli', 'Dharwad'],
  'Andhra Pradesh' : ['Vijayawada', 'Visakhapatnam', 'Guntur', 'Nellore', 'Kurnool'],
  'Maharashtra'    : ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad'],
};

const HELPLINE_PHONE = '18001801551';
const HELPLINE_HOURS = 'Main helpline: 6:00 AM - 10:00 PM (local language support)';

/*
  Expanded supplier list
  Fields: name, state, district, type, rating, reviews, phone, mapUrl, icon
*/
const SHOPS = [
  {
    name     : 'Green Earth Agro Center',
    state    : 'Tamil Nadu',
    district : 'Coimbatore',
    type     : 'Fertilizer',
    rating   : 4.5,
    reviews  : 214,
    phone    : '9876543210',
    mapUrl   : 'https://maps.google.com/?q=Coimbatore+organic+agro',
    icon     : '🌾',
  },
  {
    name     : 'Organic Seed Store',
    state    : 'Tamil Nadu',
    district : 'Chennai',
    type     : 'Seeds',
    rating   : 4.2,
    reviews  : 98,
    phone    : '9123456780',
    mapUrl   : 'https://maps.google.com/?q=Chennai+organic+seeds',
    icon     : '🌱',
  },
  {
    name     : 'Kisan Organic Inputs',
    state    : 'Tamil Nadu',
    district : 'Chennai',
    type     : 'Fertilizer',
    rating   : 4.0,
    reviews  : 67,
    phone    : '9234567890',
    mapUrl   : 'https://maps.google.com/?q=Chennai+kisan+organic',
    icon     : '🌿',
  },
  {
    name     : 'Namma Farm Tools',
    state    : 'Tamil Nadu',
    district : 'Madurai',
    type     : 'Tools',
    rating   : 4.7,
    reviews  : 145,
    phone    : '8765432190',
    mapUrl   : 'https://maps.google.com/?q=Madurai+farm+tools',
    icon     : '🔧',
  },
  {
    name     : 'Salem Bio Shield',
    state    : 'Tamil Nadu',
    district : 'Salem',
    type     : 'Pesticide',
    rating   : 4.1,
    reviews  : 126,
    phone    : '9345011200',
    mapUrl   : 'https://maps.google.com/?q=Salem+bio+pesticide+store',
    icon     : '🛡️',
  },
  {
    name     : 'Cauvery Organic Mart',
    state    : 'Tamil Nadu',
    district : 'Tiruchirappalli',
    type     : 'Organic',
    rating   : 4.6,
    reviews  : 188,
    phone    : '9362211400',
    mapUrl   : 'https://maps.google.com/?q=Tiruchirappalli+organic+mart',
    icon     : '♻️',
  },
  {
    name     : 'Nellai Green Compost',
    state    : 'Tamil Nadu',
    district : 'Tirunelveli',
    type     : 'Organic',
    rating   : 4.4,
    reviews  : 109,
    phone    : '9380011300',
    mapUrl   : 'https://maps.google.com/?q=Tirunelveli+organic+compost',
    icon     : '🌿',
  },
  {
    name     : 'Kerala Organic Hub',
    state    : 'Kerala',
    district : 'Kochi',
    type     : 'Organic',
    rating   : 4.6,
    reviews  : 321,
    phone    : '9988776655',
    mapUrl   : 'https://maps.google.com/?q=Kochi+organic+hub',
    icon     : '🌿',
  },
  {
    name     : 'Malabar Seed & Soil',
    state    : 'Kerala',
    district : 'Kozhikode',
    type     : 'Seeds',
    rating   : 4.5,
    reviews  : 173,
    phone    : '9447012200',
    mapUrl   : 'https://maps.google.com/?q=Kozhikode+organic+seeds',
    icon     : '🌱',
  },
  {
    name     : 'Travancore Bio Inputs',
    state    : 'Kerala',
    district : 'Thiruvananthapuram',
    type     : 'Fertilizer',
    rating   : 4.3,
    reviews  : 141,
    phone    : '9447023300',
    mapUrl   : 'https://maps.google.com/?q=Thiruvananthapuram+bio+fertilizer',
    icon     : '🌾',
  },
  {
    name     : 'Thrissur Farm Equipments',
    state    : 'Kerala',
    district : 'Thrissur',
    type     : 'Tools',
    rating   : 4.2,
    reviews  : 94,
    phone    : '9447034400',
    mapUrl   : 'https://maps.google.com/?q=Thrissur+farm+tools',
    icon     : '🔧',
  },
  {
    name     : 'Palakkad Neem Protect',
    state    : 'Kerala',
    district : 'Palakkad',
    type     : 'Pesticide',
    rating   : 4.0,
    reviews  : 78,
    phone    : '9447045500',
    mapUrl   : 'https://maps.google.com/?q=Palakkad+bio+pesticide',
    icon     : '🛡️',
  },
  {
    name     : 'Karnataka Organic Mart',
    state    : 'Karnataka',
    district : 'Bengaluru',
    type     : 'Fertilizer',
    rating   : 4.1,
    reviews  : 89,
    phone    : '9654321780',
    mapUrl   : 'https://maps.google.com/?q=Bengaluru+organic+mart',
    icon     : '🌾',
  },
  {
    name     : 'Mysuru Native Seeds',
    state    : 'Karnataka',
    district : 'Mysuru',
    type     : 'Seeds',
    rating   : 4.4,
    reviews  : 134,
    phone    : '9886012200',
    mapUrl   : 'https://maps.google.com/?q=Mysuru+organic+seed+store',
    icon     : '🌱',
  },
  {
    name     : 'Coastal Agro Tools',
    state    : 'Karnataka',
    district : 'Mangaluru',
    type     : 'Tools',
    rating   : 4.3,
    reviews  : 97,
    phone    : '9886023300',
    mapUrl   : 'https://maps.google.com/?q=Mangaluru+farm+tools',
    icon     : '🔧',
  },
  {
    name     : 'Hubli Bio Care',
    state    : 'Karnataka',
    district : 'Hubli',
    type     : 'Pesticide',
    rating   : 4.1,
    reviews  : 92,
    phone    : '9886034400',
    mapUrl   : 'https://maps.google.com/?q=Hubli+bio+pesticide',
    icon     : '🛡️',
  },
  {
    name     : 'Dharwad Compost Point',
    state    : 'Karnataka',
    district : 'Dharwad',
    type     : 'Organic',
    rating   : 4.5,
    reviews  : 116,
    phone    : '9886045500',
    mapUrl   : 'https://maps.google.com/?q=Dharwad+organic+compost',
    icon     : '♻️',
  },
  {
    name     : 'Vijayawada Bio-Pest Control',
    state    : 'Andhra Pradesh',
    district : 'Vijayawada',
    type     : 'Pesticide',
    rating   : 3.9,
    reviews  : 42,
    phone    : '9700123456',
    mapUrl   : 'https://maps.google.com/?q=Vijayawada+bio+pest',
    icon     : '🛡️',
  },
  {
    name     : 'Vizag Green Nutrients',
    state    : 'Andhra Pradesh',
    district : 'Visakhapatnam',
    type     : 'Fertilizer',
    rating   : 4.3,
    reviews  : 154,
    phone    : '9700134500',
    mapUrl   : 'https://maps.google.com/?q=Visakhapatnam+organic+fertilizer',
    icon     : '🌾',
  },
  {
    name     : 'Guntur Seed House',
    state    : 'Andhra Pradesh',
    district : 'Guntur',
    type     : 'Seeds',
    rating   : 4.2,
    reviews  : 111,
    phone    : '9700145600',
    mapUrl   : 'https://maps.google.com/?q=Guntur+organic+seed+house',
    icon     : '🌱',
  },
  {
    name     : 'Nellore Agro Implements',
    state    : 'Andhra Pradesh',
    district : 'Nellore',
    type     : 'Tools',
    rating   : 4.0,
    reviews  : 84,
    phone    : '9700156700',
    mapUrl   : 'https://maps.google.com/?q=Nellore+farm+tools',
    icon     : '🔧',
  },
  {
    name     : 'Kurnool Jeevamruth Center',
    state    : 'Andhra Pradesh',
    district : 'Kurnool',
    type     : 'Organic',
    rating   : 4.4,
    reviews  : 93,
    phone    : '9700167800',
    mapUrl   : 'https://maps.google.com/?q=Kurnool+organic+inputs',
    icon     : '🌿',
  },
  {
    name     : 'Sahayadri Seeds Co.',
    state    : 'Maharashtra',
    district : 'Pune',
    type     : 'Seeds',
    rating   : 4.3,
    reviews  : 178,
    phone    : '9871234560',
    mapUrl   : 'https://maps.google.com/?q=Pune+seeds+organic',
    icon     : '🌱',
  },
  {
    name     : 'Mumbai Organic Supply',
    state    : 'Maharashtra',
    district : 'Mumbai',
    type     : 'Organic',
    rating   : 4.7,
    reviews  : 263,
    phone    : '9820011100',
    mapUrl   : 'https://maps.google.com/?q=Mumbai+organic+supply',
    icon     : '🌿',
  },
  {
    name     : 'Nagpur Soil Health Store',
    state    : 'Maharashtra',
    district : 'Nagpur',
    type     : 'Fertilizer',
    rating   : 4.2,
    reviews  : 121,
    phone    : '9820022200',
    mapUrl   : 'https://maps.google.com/?q=Nagpur+organic+fertilizer',
    icon     : '🌾',
  },
  {
    name     : 'Nashik Farm Utility',
    state    : 'Maharashtra',
    district : 'Nashik',
    type     : 'Tools',
    rating   : 4.1,
    reviews  : 88,
    phone    : '9820033300',
    mapUrl   : 'https://maps.google.com/?q=Nashik+farm+tools',
    icon     : '🔧',
  },
  {
    name     : 'Aurangabad Bio Defend',
    state    : 'Maharashtra',
    district : 'Aurangabad',
    type     : 'Pesticide',
    rating   : 4.0,
    reviews  : 75,
    phone    : '9820044400',
    mapUrl   : 'https://maps.google.com/?q=Aurangabad+bio+pesticide',
    icon     : '🛡️',
  },
];

const Services = {

  toDialPhone(rawPhone) {
    const raw = String(rawPhone || '').trim();
    const digits = raw.replace(/\D/g, '');

    if (!digits) return HELPLINE_PHONE;
    if (digits.length <= 5) return digits;
    if (digits.length === 11 && digits.startsWith('1800')) return digits;
    if (digits.length === 11 && digits.startsWith('0')) return digits;
    if (raw.startsWith('+') && digits.length >= 10) return raw;
    if (digits.length === 10) return `+91${digits}`;
    if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
    return digits;
  },

  formatPhone(rawPhone) {
    const dial = Services.toDialPhone(rawPhone);
    const digits = dial.replace(/\D/g, '');

    if (digits.length === 11 && digits.startsWith('1800')) {
      return `${digits.slice(0, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
    }

    if (digits.length === 11 && digits.startsWith('0')) {
      return `${digits.slice(0, 4)}-${digits.slice(4)}`;
    }

    if (digits.length <= 5) {
      return digits;
    }

    if (digits.length === 12 && digits.startsWith('91')) {
      return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
    }

    if (digits.length === 10) {
      return `${digits.slice(0, 5)} ${digits.slice(5)}`;
    }

    return dial;
  },

  updateDistricts() {
    const state = document.getElementById('state').value;
    const districtSelect = document.getElementById('district');

    districtSelect.innerHTML = '<option value="">All Districts</option>';

    const districts = DISTRICTS_BY_STATE[state] || [];
    districts.forEach((district) => {
      const option = document.createElement('option');
      option.value = district;
      option.textContent = district;
      districtSelect.appendChild(option);
    });
  },

  search() {
    const state = document.getElementById('state').value;
    const district = document.getElementById('district').value;
    const item = document.getElementById('item').value;

    const filtered = SHOPS.filter((shop) => {
      const matchState = !state || shop.state === state;
      const matchDistrict = !district || shop.district === district;
      const matchItem = !item || shop.type === item;
      return matchState && matchDistrict && matchItem;
    });

    Services.renderResults(filtered);
  },

  renderResults(list) {
    const resultsEl = document.getElementById('results');
    const headerEl = document.getElementById('results-header');

    if (headerEl) {
      headerEl.innerHTML = `
        <div class="results-title">
          ${list.length > 0 ? 'Available Suppliers' : ''}
        </div>
        <div class="results-count">
          ${list.length} result${list.length !== 1 ? 's' : ''} found
        </div>
      `;
    }

    if (list.length === 0) {
      resultsEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🌾</div>
          <h3>No suppliers found</h3>
          <p>Try adjusting your filters or broaden the search to see all available listings.</p>
        </div>
      `;
      return;
    }

    resultsEl.innerHTML = `
      <div class="cards-grid">
        ${list.map((shop, i) => Services.buildCard(shop, i)).join('')}
      </div>
    `;
  },

  buildCard(shop, index) {
    const stripeClass = {
      Seeds: 'seeds',
      Tools: 'tools',
      Pesticide: 'pesticide',
      Organic: 'organic',
    }[shop.type] || '';

    const badgeClass = `badge-${shop.type.replace(/\s+/g, '')}`;
    const dialPhone = Services.toDialPhone(shop.phone || HELPLINE_PHONE);
    const displayPhone = Services.formatPhone(shop.phone || HELPLINE_PHONE);
    const callHours = shop.callHours || HELPLINE_HOURS;

    return `
      <div class="service-card" style="animation-delay: ${index * 0.06}s">
        <div class="card-stripe ${stripeClass}"></div>

        <div class="card-body">
          <div class="card-top">
            <div class="card-icon-circle">${shop.icon}</div>
            <div class="card-name-wrap">
              <div class="shop-name">${shop.name}</div>
              <span class="type-badge ${badgeClass}">🏷 ${shop.type}</span>
            </div>
          </div>

          <div class="card-info">
            <div class="info-row">
              <span class="info-icon">📍</span>
              <span>${shop.district}, ${shop.state}</span>
            </div>
            <div class="info-row">
              <span class="info-icon">📞</span>
              <span><a href="tel:${dialPhone}">${displayPhone}</a></span>
            </div>
            <div class="info-row info-call-status">
              <span class="info-icon">⏰</span>
              <span>${callHours}</span>
            </div>
          </div>

          <div class="rating-row">
            <div class="stars-wrap">${Services.renderStars(shop.rating)}</div>
            <span class="rating-num">${shop.rating}</span>
            <span class="review-count">(${shop.reviews} reviews)</span>
          </div>

          <div class="card-actions">
            <a
              href="${shop.mapUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-map-link"
            >
              🗺 View on Map
            </a>
            <a href="tel:${dialPhone}" class="btn-call-link">
              📞 Call Now
            </a>
          </div>

        </div>
      </div>
    `;
  },

  renderStars(rating) {
    let html = '';

    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        html += '<span class="star filled">★</span>';
      } else if (i - rating < 1 && i - rating > 0) {
        html += '<span class="star half">★</span>';
      } else {
        html += '<span class="star">★</span>';
      }
    }

    return html;
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');

  fetch('https://orgfarm-backend.onrender.com/api/services', {
    headers: {
      'Authorization': token,
    },
  })
    .then((res) => {
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      return res.json();
    })
    .then((data) => {
      // Backend returned suppliers — use them if array is non-empty,
      // otherwise fall back to built-in static list
      const list = Array.isArray(data) && data.length > 0 ? data : SHOPS;
      Services.renderResults(list);
    })
    .catch((err) => {
      // Network error or server offline — silently fall back to static data
      console.warn('[OrgFarm] /api/services fetch failed, using static data.', err);
      Services.renderResults(SHOPS);
    });
});