/* ============================================
   ARIS PLANT OPS — APP LOGIC
   Navigation, Timer, Data, Interactions
   ============================================ */

// --- DATA ---
const plantsData = [
  {
    id: 'andheri',
    name: 'Andheri East Plant',
    location: 'Mumbai',
    totalOrders: 47,
    inTransit: 17,
    delivered: 23,
    batching: 4,
    weighing: 3,
    criticalCount: 2
  },
  {
    id: 'thane',
    name: 'Thane West Plant',
    location: 'Thane',
    totalOrders: 32,
    inTransit: 9,
    delivered: 19,
    batching: 2,
    weighing: 1,
    criticalCount: 1
  },
  {
    id: 'vashi',
    name: 'Vashi Plant',
    location: 'Navi Mumbai',
    totalOrders: 28,
    inTransit: 7,
    delivered: 18,
    batching: 2,
    weighing: 1,
    criticalCount: 0
  },
  {
    id: 'hinjewadi',
    name: 'Hinjewadi Plant',
    location: 'Pune',
    totalOrders: 19,
    inTransit: 5,
    delivered: 11,
    batching: 2,
    weighing: 1,
    criticalCount: 1
  }
];

const ordersData = {
  thane: [
    {
      id: 'ARS-3101',
      customer: 'Tata Projects',
      grade: 'M35',
      quantity: '10 m³',
      truck: 'MH 04 TN 2200',
      driver: 'Manoj Tiwari',
      driverPhone: '+91 97654 32100',
      site: 'Ghodbunder Road, Thane',
      dispatchTime: '09:30 AM',
      elapsedMinutes: 79,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '10:55 AM',
      distance: '1.8 km away'
    },
    {
      id: 'ARS-3104',
      customer: 'Raymond Realty',
      grade: 'M30',
      quantity: '6 m³',
      truck: 'MH 04 RY 5500',
      driver: 'Santosh More',
      driverPhone: '+91 88765 43210',
      site: 'Pokhran Road, Thane',
      dispatchTime: '10:20 AM',
      elapsedMinutes: 42,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '11:10 AM',
      distance: '5.6 km away'
    },
    {
      id: 'ARS-3107',
      customer: 'Piramal Realty',
      grade: 'M25',
      quantity: '8 m³',
      truck: 'MH 04 PR 3300',
      driver: 'Kishor Gaikwad',
      driverPhone: '+91 99887 65432',
      site: 'Majiwada, Thane',
      dispatchTime: '10:50 AM',
      elapsedMinutes: 18,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '11:38 AM',
      distance: '8.3 km away'
    },
    {
      id: 'ARS-3109',
      customer: 'Dosti Realty',
      grade: 'M40',
      quantity: '6 m³',
      truck: 'MH 04 DS 7700',
      driver: 'Anil Shinde',
      driverPhone: '+91 77654 32100',
      site: 'Manpada, Thane',
      dispatchTime: null,
      elapsedMinutes: null,
      totalMinutes: 90,
      status: 'batching',
      lifecycleStep: 1,
      eta: '—',
      distance: '—'
    },
    {
      id: 'ARS-3098',
      customer: 'Kalpataru Group',
      grade: 'M30',
      quantity: '8 m³',
      truck: 'MH 04 KP 1100',
      driver: 'Vinod Jadhav',
      driverPhone: '+91 88990 12345',
      site: 'Kolshet Road, Thane',
      dispatchTime: '08:15 AM',
      elapsedMinutes: 58,
      totalMinutes: 90,
      status: 'delivered',
      lifecycleStep: 5,
      eta: 'Delivered',
      distance: 'Delivered at 09:13 AM'
    }
  ],
  vashi: [
    {
      id: 'ARS-4201',
      customer: 'Hiranandani Developers',
      grade: 'M30',
      quantity: '8 m³',
      truck: 'MH 43 HN 1122',
      driver: 'Sunil Kadam',
      driverPhone: '+91 98765 11223',
      site: 'Sector 7, Vashi',
      dispatchTime: '10:15 AM',
      elapsedMinutes: 55,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '11:22 AM',
      distance: '4.2 km away'
    },
    {
      id: 'ARS-4204',
      customer: 'Tata Housing',
      grade: 'M25',
      quantity: '6 m³',
      truck: 'MH 43 TH 3344',
      driver: 'Pramod Nair',
      driverPhone: '+91 97654 22334',
      site: 'Kharghar, Navi Mumbai',
      dispatchTime: '10:45 AM',
      elapsedMinutes: 40,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '11:38 AM',
      distance: '6.8 km away'
    },
    {
      id: 'ARS-4207',
      customer: 'Godrej Properties',
      grade: 'M35',
      quantity: '10 m³',
      truck: 'MH 43 GP 5566',
      driver: 'Ramesh Sawant',
      driverPhone: '+91 96543 33445',
      site: 'Ulwe, Navi Mumbai',
      dispatchTime: '11:10 AM',
      elapsedMinutes: 22,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '12:02 PM',
      distance: '10.1 km away'
    },
    {
      id: 'ARS-4209',
      customer: 'L&T Realty',
      grade: 'M40',
      quantity: '6 m³',
      truck: 'MH 43 LT 7788',
      driver: 'Dinesh Pawar',
      driverPhone: '+91 95432 44556',
      site: 'Panvel, Navi Mumbai',
      dispatchTime: null,
      elapsedMinutes: null,
      totalMinutes: 90,
      status: 'batching',
      lifecycleStep: 1,
      eta: '—',
      distance: '—'
    },
    {
      id: 'ARS-4198',
      customer: 'Shapoorji Pallonji',
      grade: 'M30',
      quantity: '8 m³',
      truck: 'MH 43 SP 9900',
      driver: 'Avinash Gaikwad',
      driverPhone: '+91 94321 55667',
      site: 'Belapur, Navi Mumbai',
      dispatchTime: '08:40 AM',
      elapsedMinutes: 60,
      totalMinutes: 90,
      status: 'delivered',
      lifecycleStep: 5,
      eta: 'Delivered',
      distance: 'Delivered at 09:40 AM'
    }
  ],
  andheri: [
    {
      id: 'ARS-2851',
      customer: 'Godrej Properties',
      grade: 'M35',
      quantity: '8 m³',
      truck: 'MH 02 AB 9182',
      driver: 'Suresh Patil',
      driverPhone: '+91 98765 43210',
      site: 'Vikhroli East, Mumbai',
      dispatchTime: '09:15 AM',
      elapsedMinutes: 78,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '10:48 AM',
      distance: '2.1 km away'
    },
    {
      id: 'ARS-2854',
      customer: 'Lodha Group',
      grade: 'M30',
      quantity: '6 m³',
      truck: 'MH 04 KR 1155',
      driver: 'Vikram Yadav',
      driverPhone: '+91 98123 45678',
      site: 'Worli, Mumbai',
      dispatchTime: '10:08 AM',
      elapsedMinutes: 82,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '11:02 AM',
      distance: '0.8 km away'
    },
    {
      id: 'ARS-2847',
      customer: 'Lodha Developers',
      grade: 'M30',
      quantity: '6 m³',
      truck: 'MH 04 KL 7723',
      driver: 'Rajesh Kumar',
      driverPhone: '+91 99876 54321',
      site: 'Bandra West, Mumbai',
      dispatchTime: '10:42 AM',
      elapsedMinutes: 47,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '11:18 AM',
      distance: '6.2 km away'
    },
    {
      id: 'ARS-2849',
      customer: 'L&T Realty',
      grade: 'M25',
      quantity: '4 m³',
      truck: 'MH 04 PQ 5561',
      driver: 'Amit Sharma',
      driverPhone: '+91 88765 43210',
      site: 'Powai, Mumbai',
      dispatchTime: '11:12 AM',
      elapsedMinutes: 23,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '11:52 AM',
      distance: '9.4 km away'
    },
    {
      id: 'ARS-2853',
      customer: 'Oberoi Realty',
      grade: 'M30',
      quantity: '6 m³',
      truck: 'MH 43 CD 3344',
      driver: 'Deepak Joshi',
      driverPhone: '+91 77654 32109',
      site: 'Goregaon East, Mumbai',
      dispatchTime: null,
      elapsedMinutes: null,
      totalMinutes: 90,
      status: 'batching',
      lifecycleStep: 1,
      eta: '—',
      distance: '—'
    },
    {
      id: 'ARS-2855',
      customer: 'Runwal Group',
      grade: 'M40',
      quantity: '10 m³',
      truck: 'MH 04 XY 2288',
      driver: 'Prakash Rao',
      driverPhone: '+91 99887 76655',
      site: 'Mulund West, Mumbai',
      dispatchTime: null,
      elapsedMinutes: null,
      totalMinutes: 90,
      status: 'weighing',
      lifecycleStep: 2,
      eta: '—',
      distance: '—'
    },
    {
      id: 'ARS-2846',
      customer: 'Hiranandani',
      grade: 'M40',
      quantity: '10 m³',
      truck: 'MH 04 MN 8890',
      driver: 'Ganesh Pawar',
      driverPhone: '+91 88990 11223',
      site: 'Thane West',
      dispatchTime: '08:30 AM',
      elapsedMinutes: 62,
      totalMinutes: 90,
      status: 'delivered',
      lifecycleStep: 5,
      eta: 'Delivered',
      distance: 'Delivered at 09:32 AM'
    },
    {
      id: 'ARS-2844',
      customer: 'Shapoorji Pallonji',
      grade: 'M25',
      quantity: '8 m³',
      truck: 'MH 04 GH 4455',
      driver: 'Ravi Deshmukh',
      driverPhone: '+91 77665 54433',
      site: 'Mahalaxmi, Mumbai',
      dispatchTime: '07:45 AM',
      elapsedMinutes: 55,
      totalMinutes: 90,
      status: 'delivered',
      lifecycleStep: 5,
      eta: 'Delivered',
      distance: 'Delivered at 08:40 AM'
    },
    {
      id: 'ARS-2857',
      customer: 'Kalpataru Ltd',
      grade: 'M30',
      quantity: '6 m³',
      truck: 'MH 04 KP 6677',
      driver: 'Sanjay Patil',
      driverPhone: '+91 88776 65544',
      site: 'Malad West, Mumbai',
      dispatchTime: '10:55 AM',
      elapsedMinutes: 65,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '11:42 AM',
      distance: '4.1 km away'
    },
    {
      id: 'ARS-2858',
      customer: 'Mahindra Lifespaces',
      grade: 'M35',
      quantity: '8 m³',
      truck: 'MH 04 ML 9988',
      driver: 'Ashok Jain',
      driverPhone: '+91 99665 54433',
      site: 'Kandivali East, Mumbai',
      dispatchTime: '11:20 AM',
      elapsedMinutes: 40,
      totalMinutes: 90,
      status: 'in-transit',
      lifecycleStep: 4,
      eta: '12:05 PM',
      distance: '7.8 km away'
    },
    {
      id: 'ARS-2860',
      customer: 'Wadhwa Group',
      grade: 'M25',
      quantity: '4 m³',
      truck: 'MH 04 WG 3311',
      driver: 'Nilesh Sawant',
      driverPhone: '+91 88554 43322',
      site: 'Ghatkopar, Mumbai',
      dispatchTime: null,
      elapsedMinutes: null,
      totalMinutes: 90,
      status: 'weighing',
      lifecycleStep: 2,
      eta: '—',
      distance: '—'
    }
  ]
};

// --- STATE ---
let navigationStack = [];
let currentPlant = null;
let currentOrder = null;
let activeFilter = 'all';
let activeSort = 'urgency';
let sortDropdownOpen = false;
let timerInterval = null;

// --- UTILITY ---
function dummyClick(event) {
  event.stopPropagation();
}

// --- SVG ICONS ---
const ICONS = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
  mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  alertTriangle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  navigation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
};

// --- TIMER HELPERS ---
function getTimerState(elapsed, total) {
  if (elapsed === null) return { state: 'pending', color: '', remaining: null };
  const remaining = total - elapsed;
  if (remaining <= 5) return { state: 'danger', color: 'var(--status-danger)', remaining };
  if (remaining <= 15) return { state: 'critical', color: 'var(--status-critical)', remaining };
  if (remaining <= 30) return { state: 'watch', color: 'var(--status-watch)', remaining };
  return { state: 'safe', color: 'var(--status-safe)', remaining };
}

function getTimerChipClass(order) {
  if (order.status === 'delivered') return 'completed';
  if (order.status === 'batching') return 'batching';
  if (order.status === 'weighing') return 'weighing';
  const { state } = getTimerState(order.elapsedMinutes, order.totalMinutes);
  return state;
}

function getTimerChipText(order) {
  if (order.status === 'delivered') return 'Delivered';
  if (order.status === 'batching') return 'Batching';
  if (order.status === 'weighing') return 'Weighing';
  const remaining = order.totalMinutes - order.elapsedMinutes;
  if (remaining <= 0) return 'EXPIRED';
  return `${remaining} min`;
}

function getStatusBadgeClass(order) {
  if (order.status === 'delivered') return 'delivered';
  if (order.status === 'batching') return 'batching';
  if (order.status === 'weighing') return 'weighing';
  const { state } = getTimerState(order.elapsedMinutes, order.totalMinutes);
  if (state === 'critical' || state === 'danger') return 'critical-status';
  return 'in-transit';
}

function getStatusBadgeText(order) {
  if (order.status === 'delivered') return 'Delivered';
  if (order.status === 'batching') return 'Batching';
  if (order.status === 'weighing') return 'Weighing';
  const { state } = getTimerState(order.elapsedMinutes, order.totalMinutes);
  if (state === 'critical' || state === 'danger') return 'Critical';
  return 'In Transit';
}

function sortOrders(orders) {
  const sorted = [...orders];
  switch (activeSort) {
    case 'urgency':
      return sorted.sort((a, b) => {
        const pa = a.status === 'delivered' ? 100 : (a.status === 'batching' || a.status === 'weighing') ? 50 : (a.totalMinutes - a.elapsedMinutes);
        const pb = b.status === 'delivered' ? 100 : (b.status === 'batching' || b.status === 'weighing') ? 50 : (b.totalMinutes - b.elapsedMinutes);
        return pa - pb;
      });
    case 'newest':
      return sorted.sort((a, b) => {
        const idA = parseInt(a.id.replace(/\D/g, ''));
        const idB = parseInt(b.id.replace(/\D/g, ''));
        return idB - idA;
      });
    case 'dispatch':
      return sorted.sort((a, b) => {
        const timeA = a.dispatchTime || '';
        const timeB = b.dispatchTime || '';
        return timeA.localeCompare(timeB);
      });
    case 'customer':
      return sorted.sort((a, b) => (a.customer || '').localeCompare(b.customer || ''));
    default:
      return sorted;
  }
}

// --- RENDER FUNCTIONS ---

function renderDashboard() {
  const totalOrders = plantsData.reduce((s, p) => s + p.totalOrders, 0);
  const totalDelivered = plantsData.reduce((s, p) => s + p.delivered, 0);
  const totalTransit = plantsData.reduce((s, p) => s + p.inTransit, 0);
  const totalCritical = plantsData.reduce((s, p) => s + p.criticalCount, 0);
  const totalQueued = totalOrders - totalDelivered - totalTransit;

  const circumference = 2 * Math.PI * 54;
  const gap = 4;
  const totalGap = gap * 3;
  const usable = circumference - totalGap;
  const deliveredArc = (totalDelivered / totalOrders) * usable;
  const transitArc = (totalTransit / totalOrders) * usable;
  const queuedArc = (totalQueued / totalOrders) * usable;

  let deliveredOffset = 0;
  let transitOffset = deliveredArc + gap;
  let queuedOffset = deliveredArc + gap + transitArc + gap;

  const criticalTransit = 4;
  const watchTransit = 5;
  const safeTransit = 29;
  const totalHealthOrders = criticalTransit + watchTransit + safeTransit;
  const criticalPct = ((criticalTransit / totalHealthOrders) * 100).toFixed(1);
  const watchPct = ((watchTransit / totalHealthOrders) * 100).toFixed(1);
  const safePct = ((safeTransit / totalHealthOrders) * 100).toFixed(1);

  const plantCards = plantsData.map(plant => {
    return `
      <div class="home-plant-card" onclick="navigateToPlant('${plant.id}')">
        <div class="home-plant-header">
          <div>
            <div class="home-plant-name">${plant.name}</div>
            <div class="home-plant-location">${plant.location}</div>
          </div>
          ${plant.criticalCount > 0 ? `
            <div class="home-plant-badge critical-badge">
              <div class="home-plant-badge-dot"></div>
              ${plant.criticalCount} Critical
            </div>
          ` : `
            <div class="home-plant-badge safe-badge">
              <div class="home-plant-badge-dot"></div>
              On time
            </div>
          `}
        </div>
        <div class="home-plant-kpis">
          <div class="home-plant-kpi">
            <div class="home-plant-kpi-label">Total</div>
            <div class="home-plant-kpi-value">${plant.totalOrders} <span class="home-plant-kpi-dot total"></span></div>
          </div>
          <div class="home-plant-kpi">
            <div class="home-plant-kpi-label">Transit</div>
            <div class="home-plant-kpi-value">${plant.inTransit} <span class="home-plant-kpi-dot transit"></span></div>
          </div>
          <div class="home-plant-kpi">
            <div class="home-plant-kpi-label">Done</div>
            <div class="home-plant-kpi-value">${plant.delivered} <span class="home-plant-kpi-dot done"></span></div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const dateStr = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  document.getElementById('screen-dashboard').innerHTML = `
    <div class="status-bar">
      <span>9:41</span>
      <div class="status-bar-right">
        <span>5G</span>
        <span>100%</span>
      </div>
    </div>

    <div class="home-header">
      <div class="home-header-top">
        <div class="home-header-left">
          <div class="home-profile-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div>
            <div class="home-user-name">NEHA</div>
            <div class="home-greeting">Good Morning</div>
            <div class="home-date">${dateStr}</div>
          </div>
        </div>
        <div class="home-header-icons">
          <button class="home-bell-btn" onclick="dummyClick(event)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <div class="home-bell-badge"><span>!</span></div>
          </button>
          <button class="home-settings-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
        </div>
      </div>
    </div>

    ${totalCritical > 0 ? `
      <div class="home-alert-banner" onclick="navigateToCriticalOrders()">
        <div class="home-alert-dot"></div>
        <div class="home-alert-text">
          <div class="home-alert-title">${totalCritical} orders need immediate attention</div>
          <div class="home-alert-subtitle">Across ${plantsData.filter(p => p.criticalCount > 0).length} plants · Tap to view all</div>
        </div>
        <div class="home-alert-chevron">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        </div>
      </div>
    ` : ''}

    <div class="home-time-filter">
      <button class="home-time-filter-btn" id="time-filter-btn" onclick="toggleTimeDropdown(event)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        <span id="time-filter-label">Last 6 hrs</span>
        <svg class="filter-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <div class="home-time-dropdown" id="time-dropdown">
        <button class="home-time-dropdown-item" onclick="selectTimeFilter('Last 1 hr', this)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Last 1 hr
        </button>
        <button class="home-time-dropdown-item" onclick="selectTimeFilter('Last 3 hrs', this)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Last 3 hrs
        </button>
        <button class="home-time-dropdown-item selected" onclick="selectTimeFilter('Last 6 hrs', this)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Last 6 hrs
        </button>
        <button class="home-time-dropdown-item" onclick="selectTimeFilter('Last 12 hrs', this)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Last 12 hrs
        </button>
        <button class="home-time-dropdown-item" onclick="selectTimeFilter('Today', this)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Today
        </button>
      </div>
    </div>

    <div class="home-health-overview" id="home-health-overview">
      <div class="home-donut-container" id="home-donut-container">
        <svg class="home-donut-svg" viewBox="0 0 128 128">
          <circle class="home-donut-bg" cx="64" cy="64" r="54" />
          <circle class="home-donut-delivered" cx="64" cy="64" r="54"
            data-target-dash="${deliveredArc}"
            data-offset="${deliveredOffset}"
            style="stroke-dasharray: 0 ${circumference}; stroke-dashoffset: -${deliveredOffset};" />
          <circle class="home-donut-transit" cx="64" cy="64" r="54"
            data-target-dash="${transitArc}"
            data-offset="${transitOffset}"
            style="stroke-dasharray: 0 ${circumference}; stroke-dashoffset: -${transitOffset};" />
          <circle class="home-donut-queued" cx="64" cy="64" r="54"
            data-target-dash="${queuedArc}"
            data-offset="${queuedOffset}"
            style="stroke-dasharray: 0 ${circumference}; stroke-dashoffset: -${queuedOffset};" />
        </svg>
        <div class="home-donut-center">
          <div class="home-donut-value">${totalOrders}</div>
          <div class="home-donut-label">orders today</div>
        </div>
      </div>
      <div class="home-donut-legend">
        <div class="home-legend-item">
          <div class="home-legend-dot delivered"></div>
          <span class="home-legend-text">Delivered ${totalDelivered}</span>
        </div>
        <div class="home-legend-item">
          <div class="home-legend-dot transit"></div>
          <span class="home-legend-text">Transit ${totalTransit}</span>
        </div>
        <div class="home-legend-item">
          <div class="home-legend-dot queued"></div>
          <span class="home-legend-text">Queued ${totalQueued}</span>
        </div>
      </div>
    </div>

    <div class="home-transit-health" id="home-transit-health">
      <div class="home-transit-header">
        <span class="home-transit-title">Transit Window Health</span>
        <span class="home-transit-count">${totalTransit} orders</span>
      </div>
      <div class="home-health-bar">
        <div class="home-health-segment critical" style="width: ${criticalPct}%;"></div>
        <div class="home-health-segment watch" style="width: ${watchPct}%;"></div>
        <div class="home-health-segment safe" style="width: ${safePct}%;"></div>
      </div>
      <div class="home-health-labels">
        <div class="home-health-label-item">
          <div class="home-health-label-dot critical"></div>
          <span class="home-health-label-text">${criticalTransit} Critical</span>
        </div>
        <div class="home-health-label-item">
          <div class="home-health-label-dot watch"></div>
          <span class="home-health-label-text">${watchTransit} Watch</span>
        </div>
        <div class="home-health-label-item">
          <div class="home-health-label-dot safe"></div>
          <span class="home-health-label-text">${safeTransit} Safe</span>
        </div>
      </div>
    </div>

    <div class="home-plants-header">
      <span class="home-plants-title">Plants</span>
      <div class="home-active-badge">
        <div class="home-active-dot"></div>
        <span class="home-active-text">10 Active</span>
      </div>
    </div>

    <div class="home-scroll-content" style="background: #f8f9fb;">
      ${plantCards}

      <div class="home-recent-activity">
        <div class="home-activity-header">
          <span class="home-activity-title">Recent Activity</span>
          <button class="home-activity-see-all">See all</button>
        </div>
        <div class="home-activity-item">
          <div class="home-activity-icon success">&#10003;</div>
          <div class="home-activity-info">
            <div class="home-activity-text">#ARS-2846 delivered successfully</div>
            <div class="home-activity-meta">Andheri East · 09:32 AM</div>
          </div>
        </div>
        <div class="home-activity-item">
          <div class="home-activity-icon critical">!</div>
          <div class="home-activity-info">
            <div class="home-activity-text">#ARS-2851 entered critical zone</div>
            <div class="home-activity-meta">Andheri East · 09:45 AM</div>
          </div>
        </div>
        <div class="home-activity-item">
          <div class="home-activity-icon transit">&rarr;</div>
          <div class="home-activity-info">
            <div class="home-activity-text">#ARS-3107 dispatched from Thane</div>
            <div class="home-activity-meta">Thane West · 10:50 AM</div>
          </div>
        </div>
      </div>
    </div>
  `;

  animateDashboard();
}

function animateDashboard() {
  const circumference = 2 * Math.PI * 54;

  setTimeout(() => {
    const container = document.getElementById('home-donut-container');
    if (!container) return;
    container.classList.add('home-donut-animated');

    const segments = container.querySelectorAll('.home-donut-delivered, .home-donut-transit, .home-donut-queued');
    segments.forEach(seg => {
      const targetDash = parseFloat(seg.getAttribute('data-target-dash'));
      const gap = circumference - targetDash;
      seg.style.strokeDasharray = `${targetDash} ${gap}`;
    });
  }, 200);

  setTimeout(() => {
    const healthSection = document.getElementById('home-transit-health');
    if (!healthSection) return;
    healthSection.querySelector('.home-health-bar').classList.add('home-health-animated');
  }, 1600);
}

function renderPlantView(plantId) {
  const plant = plantsData.find(p => p.id === plantId);
  if (!plant) return;
  currentPlant = plant;

  if (!ordersData[plantId]) {
    ordersData[plantId] = generatePlaceholderOrders(plant);
  }
  const orders = ordersData[plantId];
  const sorted = sortOrders(orders);

  const transitOrders = sorted.filter(o => o.status === 'in-transit');
  const criticalOrders = transitOrders.filter(o => (o.totalMinutes - o.elapsedMinutes) <= 15);
  const watchOrders = transitOrders.filter(o => {
    const r = o.totalMinutes - o.elapsedMinutes;
    return r > 15 && r <= 30;
  });
  const safeOrders = transitOrders.filter(o => (o.totalMinutes - o.elapsedMinutes) > 30);

  const filterCounts = {
    all: sorted.length,
    transit: transitOrders.length,
    critical: criticalOrders.length,
    batching: sorted.filter(o => o.status === 'batching' || o.status === 'weighing').length,
    completed: sorted.filter(o => o.status === 'delivered').length
  };

  const filtered = filterOrders(sorted, activeFilter);

  const totalTransitForHealth = transitOrders.length;
  const criticalPct = totalTransitForHealth > 0 ? ((criticalOrders.length / totalTransitForHealth) * 100).toFixed(1) : 0;
  const watchPct = totalTransitForHealth > 0 ? ((watchOrders.length / totalTransitForHealth) * 100).toFixed(1) : 0;
  const safePct = totalTransitForHealth > 0 ? ((safeOrders.length / totalTransitForHealth) * 100).toFixed(1) : 0;

  document.getElementById('screen-plant').innerHTML = `
    <div class="status-bar">
      <span>9:41</span>
      <div class="status-bar-right">
        <span>5G</span>
        <span>100%</span>
      </div>
    </div>

    <!-- Figma Header -->
    <div class="pv-header">
      <button class="pv-back-btn" onclick="navigateBack()">
        ${ICONS.back}
      </button>
      <div class="pv-header-info">
        <div class="pv-header-name">${plant.name}</div>
        <div class="pv-header-location">${plant.location}</div>
      </div>
      <button class="pv-bell-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        <div class="pv-bell-badge"><span>!</span></div>
      </button>
    </div>

    <!-- Active Orders Count + Time Filter -->
    <div class="pv-summary-row">
      <div class="pv-active-orders">
        <div class="pv-active-count">${plant.totalOrders}</div>
        <div class="pv-active-label">Active Order</div>
      </div>
      <div class="pv-time-filter-wrapper">
        <button class="pv-time-filter-btn" id="pv-time-filter-btn" onclick="togglePlantTimeDropdown(event)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span id="pv-time-filter-label">Last 6 hrs</span>
          <svg class="pv-filter-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="pv-time-dropdown" id="pv-time-dropdown">
          <button class="pv-time-dropdown-item" onclick="selectPlantTimeFilter('Last 1 hr', this)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Last 1 hr
          </button>
          <button class="pv-time-dropdown-item" onclick="selectPlantTimeFilter('Last 3 hrs', this)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Last 3 hrs
          </button>
          <button class="pv-time-dropdown-item selected" onclick="selectPlantTimeFilter('Last 6 hrs', this)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Last 6 hrs
          </button>
          <button class="pv-time-dropdown-item" onclick="selectPlantTimeFilter('Last 12 hrs', this)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Last 12 hrs
          </button>
          <button class="pv-time-dropdown-item" onclick="selectPlantTimeFilter('Today', this)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Today
          </button>
        </div>
      </div>
    </div>

    <!-- Critical Orders CTA -->
    ${criticalOrders.length > 0 ? `
      <div class="pv-critical-cta" onclick="setFilter('critical', '${plantId}')">
        Critical Orders
      </div>
    ` : ''}

    <!-- Transit Window Health -->
    <div class="pv-health-section" id="pv-health-section">
      <div class="pv-health-title">Transit Window Health</div>
      <div class="pv-health-bar-wrapper">
        <div class="pv-health-bar">
          <div class="pv-health-segment safe" style="width: ${safePct}%;"></div>
          <div class="pv-health-segment watch" style="width: ${watchPct}%;"></div>
          <div class="pv-health-segment critical" style="width: ${criticalPct}%;"></div>
        </div>
        <div class="pv-health-labels">
          <span class="pv-health-label" style="left: 0;">90 min</span>
          ${parseFloat(watchPct) > 0 ? `<span class="pv-health-label" style="left: ${parseFloat(safePct)}%; transform: translateX(-50%);">30 min</span>` : ''}
          ${parseFloat(criticalPct) > 0 ? `<span class="pv-health-label" style="left: ${parseFloat(safePct) + parseFloat(watchPct)}%; transform: translateX(-50%);">15 min</span>` : ''}
          <span class="pv-health-label" style="right: 0; left: auto;">0 min</span>
        </div>
      </div>
    </div>

    <!-- KPI Cards: Safe, Watch, Critical -->
    <div class="pv-kpi-row">
      <div class="pv-kpi-card">
        <div class="pv-kpi-label">Safe</div>
        <div class="pv-kpi-value">${safeOrders.length} <span class="pv-kpi-dot safe"></span></div>
      </div>
      <div class="pv-kpi-card">
        <div class="pv-kpi-label">Watch</div>
        <div class="pv-kpi-value">${watchOrders.length} <span class="pv-kpi-dot watch"></span></div>
      </div>
      <div class="pv-kpi-card">
        <div class="pv-kpi-label">Critical</div>
        <div class="pv-kpi-value">${criticalOrders.length} <span class="pv-kpi-dot critical"></span></div>
      </div>
    </div>

    <!-- Orders Section (with filter tabs + cards) -->
    <div class="pv-orders-section">
      <!-- Filter Tabs -->
      <div class="pv-filter-tabs">
        <button class="pv-filter-tab ${activeFilter === 'all' ? 'active' : ''}" onclick="setFilter('all', '${plantId}')">All ${filterCounts.all}</button>
        <button class="pv-filter-tab ${activeFilter === 'transit' ? 'active' : ''}" onclick="setFilter('transit', '${plantId}')">In Transit ${filterCounts.transit}</button>
        <button class="pv-filter-tab ${activeFilter === 'critical' ? 'active' : ''}" onclick="setFilter('critical', '${plantId}')">
          ${criticalOrders.length > 0 ? '<span class="pv-critical-dot"></span>' : ''}
          Critical ${filterCounts.critical}
        </button>
        <button class="pv-filter-tab ${activeFilter === 'batching' ? 'active' : ''}" onclick="setFilter('batching', '${plantId}')">Batching ${filterCounts.batching}</button>
        <button class="pv-filter-tab ${activeFilter === 'completed' ? 'active' : ''}" onclick="setFilter('completed', '${plantId}')">Delivered ${filterCounts.completed}</button>
      </div>

      <!-- Orders Header -->
      <div class="pv-orders-header">
        <span class="pv-orders-title">Orders</span>
        <div class="pv-sort-dropdown-wrapper">
          <button class="pv-sort-btn" onclick="toggleSortDropdown(event)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M6 12h12M9 18h6"/></svg>
            <span>${activeSort === 'urgency' ? 'Urgency' : activeSort === 'newest' ? 'Newest first' : activeSort === 'dispatch' ? 'Dispatch time' : 'Customer'}</span>
            <svg class="pv-sort-chevron ${sortDropdownOpen ? 'open' : ''}" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="pv-sort-dropdown ${sortDropdownOpen ? 'visible' : ''}" id="sort-dropdown">
            <div class="pv-sort-option ${activeSort === 'urgency' ? 'active' : ''}" onclick="setSortOrder('urgency', '${plantId}')">
              <span>Urgency</span>${activeSort === 'urgency' ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
            </div>
            <div class="pv-sort-option ${activeSort === 'newest' ? 'active' : ''}" onclick="setSortOrder('newest', '${plantId}')">
              <span>Newest first</span>${activeSort === 'newest' ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
            </div>
            <div class="pv-sort-option ${activeSort === 'dispatch' ? 'active' : ''}" onclick="setSortOrder('dispatch', '${plantId}')">
              <span>Dispatch time</span>${activeSort === 'dispatch' ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
            </div>
            <div class="pv-sort-option ${activeSort === 'customer' ? 'active' : ''}" onclick="setSortOrder('customer', '${plantId}')">
              <span>Customer</span>${activeSort === 'customer' ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
            </div>
          </div>
        </div>
      </div>

      <!-- Order Cards -->
      <div class="pv-scroll-content" id="orders-list">
        ${renderPlantOrderCards(filtered)}
      </div>
    </div>
  `;

  animatePlantHealthBar();
}

function filterOrders(orders, filter) {
  switch (filter) {
    case 'transit':
      return orders.filter(o => o.status === 'in-transit');
    case 'critical':
      return orders.filter(o => {
        if (o.status !== 'in-transit') return false;
        return (o.totalMinutes - o.elapsedMinutes) <= 15;
      });
    case 'batching':
      return orders.filter(o => o.status === 'batching' || o.status === 'weighing');
    case 'completed':
      return orders.filter(o => o.status === 'delivered');
    default:
      return orders;
  }
}

function renderOrderCards(orders) {
  if (orders.length === 0) {
    return `
      <div style="text-align: center; padding: 60px 20px; color: var(--text-tertiary);">
        <div style="font-size: 48px; margin-bottom: 12px;">✓</div>
        <div style="font-size: 16px; font-weight: 600; color: var(--text-secondary);">No orders in this category</div>
        <div style="font-size: 14px; margin-top: 4px;">All clear for now</div>
      </div>
    `;
  }

  return orders.map(order => {
    const chipClass = getTimerChipClass(order);
    const chipText = getTimerChipText(order);
    const isCritical = chipClass === 'critical' || chipClass === 'danger';

    return `
      <div class="order-card ${isCritical ? 'critical' : ''}" onclick="navigateToOrder('${order.id}')">
        <div class="order-card-top">
          <div>
            <div class="order-card-id">#${order.id}</div>
            <div class="order-card-customer">${order.customer}</div>
          </div>
          <div class="timer-chip ${chipClass}">
            <span class="timer-chip-dot"></span>
            ${chipText}
          </div>
        </div>
        <div class="order-card-details">
          <span class="order-card-detail">${ICONS.cube} ${order.grade} · ${order.quantity}</span>
          <span class="order-card-detail">${ICONS.mapPin} ${order.site.split(',')[0]}</span>
        </div>
        <div class="order-card-bottom">
          <span class="order-status-badge ${getStatusBadgeClass(order)}">${getStatusBadgeText(order)}</span>
          <span class="order-card-truck">${ICONS.truck} ${order.truck}</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderOrderDetail(orderId) {
  const allOrders = Object.values(ordersData).flat();
  const order = allOrders.find(o => o.id === orderId);
  if (!order) return;
  currentOrder = order;

  const timer = getTimerState(order.elapsedMinutes, order.totalMinutes);
  const isCritical = timer.state === 'critical' || timer.state === 'danger';
  const isActive = order.status === 'in-transit';

  const circumference = 2 * Math.PI * 88;
  let progress = 0;
  if (order.elapsedMinutes !== null) {
    progress = order.elapsedMinutes / order.totalMinutes;
  }
  const dashoffset = circumference * (1 - progress);

  const timerColor = timer.color || 'var(--aris-dark-surface)';
  const remainingText = timer.remaining !== null ? `${timer.remaining}` : '—';
  const remainingUnit = timer.remaining !== null ? 'min left' : '';

  const pulseClass = timer.state === 'danger' ? 'danger-pulse' : (timer.state === 'critical' ? 'critical-pulse' : '');

  const lifecycleSteps = [
    { label: 'Received', step: 0 },
    { label: 'Batching', step: 1 },
    { label: 'Weighed', step: 2 },
    { label: 'Dispatched', step: 3 },
    { label: 'In Transit', step: 4 },
    { label: 'Delivered', step: 5 }
  ];

  const lifecycleProgress = ((order.lifecycleStep) / (lifecycleSteps.length - 1)) * 100;

  document.getElementById('screen-order-detail').innerHTML = `
    <div class="status-bar">
      <span>9:41</span>
      <div class="status-bar-right">
        <span>5G</span>
        <span>100%</span>
      </div>
    </div>
    <div class="screen-header">
      <button class="back-btn" onclick="navigateBack()">
        ${ICONS.back}
      </button>
      <div>
        <div class="screen-header-title">#${order.id}</div>
        <div class="screen-header-subtitle">${order.customer}</div>
      </div>
      <div class="timer-chip ${getTimerChipClass(order)}" style="margin-left: auto;">
        <span class="timer-chip-dot"></span>
        ${getTimerChipText(order)}
      </div>
    </div>

    <div class="order-detail-content">
      ${isCritical ? `
        <div class="critical-banner visible">
          ${ICONS.alertTriangle}
          <span>Concrete freshness window closing — ${timer.remaining} min remaining</span>
        </div>
      ` : ''}

      ${isActive || order.status === 'delivered' ? `
        <div class="timer-section">
          <div class="timer-ring-container ${pulseClass}">
            <svg class="timer-ring-svg" viewBox="0 0 200 200">
              <circle class="timer-ring-bg" cx="100" cy="100" r="88" />
              <circle class="timer-ring-progress" cx="100" cy="100" r="88"
                stroke="${timerColor}"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${dashoffset}" />
            </svg>
            <div class="timer-ring-inner">
              <div class="timer-remaining" style="color: ${timerColor}">${remainingText}</div>
              <div class="timer-remaining-label">${remainingUnit}</div>
            </div>
          </div>
          <div class="timer-elapsed">
            <span>${order.elapsedMinutes} min</span> elapsed of ${order.totalMinutes} min window
          </div>
        </div>
      ` : `
        <div class="timer-section">
          <div class="timer-ring-container">
            <svg class="timer-ring-svg" viewBox="0 0 200 200">
              <circle class="timer-ring-bg" cx="100" cy="100" r="88" />
            </svg>
            <div class="timer-ring-inner">
              <div class="timer-remaining" style="color: var(--text-tertiary)">—</div>
              <div class="timer-remaining-label">Not dispatched</div>
            </div>
          </div>
          <div class="timer-elapsed" style="color: var(--text-tertiary);">
            Timer starts at dispatch
          </div>
        </div>
      `}

      <!-- Driver Card -->
      <div class="driver-card">
        <div class="driver-avatar">${order.driver.charAt(0)}</div>
        <div class="driver-info">
          <div class="driver-name">${order.driver}</div>
          <div class="driver-truck">${ICONS.truck} ${order.truck}</div>
        </div>
        <button class="driver-call-btn ${isCritical ? 'urgent' : ''}" onclick="event.stopPropagation();">
          ${ICONS.phone}
        </button>
      </div>

      <!-- Order Details -->
      <div class="detail-section">
        <div class="detail-section-title">Order Details</div>
        <div class="detail-row">
          <span class="detail-label">Grade</span>
          <span class="detail-value">${order.grade}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Quantity</span>
          <span class="detail-value">${order.quantity}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Delivery Site</span>
          <span class="detail-value">${order.site}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Dispatch Time</span>
          <span class="detail-value">${order.dispatchTime || '—'}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">ETA</span>
          <span class="detail-value">${order.eta}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Distance</span>
          <span class="detail-value">${order.distance}</span>
        </div>
      </div>

      <!-- Lifecycle Stepper -->
      <div class="detail-section">
        <div class="detail-section-title">Order Lifecycle</div>
        <div class="lifecycle-stepper">
          <div class="lifecycle-line">
            <div class="lifecycle-line-progress" style="width: ${lifecycleProgress}%"></div>
          </div>
          ${lifecycleSteps.map((step, i) => {
            const isCompleted = i < order.lifecycleStep;
            const isActiveStep = i === order.lifecycleStep;
            return `
              <div class="lifecycle-step">
                <div class="lifecycle-dot ${isCompleted ? 'completed' : ''} ${isActiveStep ? 'active' : ''}">
                  ${isCompleted ? ICONS.check : ''}
                </div>
                <span class="lifecycle-label ${isCompleted ? 'completed' : ''} ${isActiveStep ? 'active' : ''}">${step.label}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      ${isActive ? `
        <button class="track-btn" onclick="navigateToMap('${order.id}')">
          ${ICONS.navigation}
          Track on Map
        </button>
      ` : ''}
    </div>
  `;

  if (isActive) {
    startTimerAnimation(order);
  }
}

function renderMapView(orderId) {
  const allOrders = Object.values(ordersData).flat();
  const order = allOrders.find(o => o.id === orderId);
  if (!order) return;

  const timer = getTimerState(order.elapsedMinutes, order.totalMinutes);
  const isCritical = timer.state === 'critical' || timer.state === 'danger';
  const timerColor = timer.color || 'var(--status-safe)';

  const circumference = 2 * Math.PI * 18;
  const progress = order.elapsedMinutes / order.totalMinutes;
  const dashoffset = circumference * (1 - progress);

  document.getElementById('screen-map').innerHTML = `
    <div class="map-container map-light">
      <!-- Frozen Top Bar -->
      <div class="map-top-bar">
        <div class="status-bar" style="background: #fff;">
          <span style="color: #000;">9:41</span>
          <div class="status-bar-right">
            <span style="color: #000;">5G</span>
            <span style="color: #000;">100%</span>
          </div>
        </div>
        <div class="map-top-bar-content">
          <button class="map-back-btn" onclick="navigateBack()">
            ${ICONS.back}
          </button>
          <div class="map-top-bar-title">Track #${order.id}</div>
          <div class="map-top-bar-badge ${isCritical ? 'map-badge-critical' : 'map-badge-safe'}">
            <span class="map-badge-dot"></span>
            ${isCritical ? 'Critical' : 'On Track'}
          </div>
        </div>
      </div>

      <!-- Stylized Map -->
      <div class="map-stylized">
        <div class="map-grid"></div>
        <div class="map-road map-road-h1"></div>
        <div class="map-road map-road-h2"></div>
        <div class="map-road map-road-v1"></div>
        <div class="map-road map-road-v2"></div>
        <div class="map-road map-road-v3"></div>

        <!-- Route SVG -->
        <svg class="map-route-svg" viewBox="0 0 400 800">
          <path d="M 80 200 C 120 300, 180 350, 220 400 S 300 500, 320 580" />
        </svg>

        <!-- Plant Marker -->
        <div class="map-marker plant">
          <div class="map-marker-dot"></div>
          <span class="map-marker-label">${currentPlant ? currentPlant.name.split(' ')[0] : 'Plant'}</span>
        </div>

        <!-- Truck Marker -->
        <div class="map-marker truck ${isCritical ? 'critical-marker' : ''}">
          <div class="map-marker-dot"></div>
          <span class="map-marker-label">${order.truck}</span>
        </div>

        <!-- Site Marker -->
        <div class="map-marker site">
          <div class="map-marker-dot"></div>
          <span class="map-marker-label">${order.site.split(',')[0]}</span>
        </div>
      </div>

      <!-- Bottom Sheet -->
      <div class="map-bottom-sheet">
        <div class="map-sheet-handle"></div>

        <div class="map-sheet-timer">
          <div class="map-sheet-timer-left">
            <div class="map-sheet-timer-ring">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="18" fill="none" stroke="#f0f0f0" stroke-width="4" />
                <circle cx="24" cy="24" r="18" fill="none" stroke="${timerColor}" stroke-width="4"
                  stroke-linecap="round"
                  stroke-dasharray="${circumference}"
                  stroke-dashoffset="${dashoffset}" />
              </svg>
            </div>
            <div>
              <div class="map-sheet-timer-text" style="color: ${timerColor}">${timer.remaining} min</div>
              <div class="map-sheet-timer-label">remaining</div>
            </div>
          </div>
          <div class="map-sheet-eta">
            <div class="map-sheet-eta-time">${order.eta}</div>
            <div class="map-sheet-eta-label">ETA</div>
          </div>
        </div>

        <div class="map-sheet-details">
          <div class="map-sheet-detail">
            <div class="map-sheet-detail-value">${order.distance.split(' ')[0]} ${order.distance.split(' ')[1] || ''}</div>
            <div class="map-sheet-detail-label">Distance</div>
          </div>
          <div class="map-sheet-detail">
            <div class="map-sheet-detail-value">${order.grade}</div>
            <div class="map-sheet-detail-label">Grade</div>
          </div>
          <div class="map-sheet-detail">
            <div class="map-sheet-detail-value">${order.quantity}</div>
            <div class="map-sheet-detail-label">Quantity</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderDesignProcess() {
  document.getElementById('screen-design-process').innerHTML = `
    <div class="status-bar">
      <span>9:41</span>
      <div class="status-bar-right">
        <span>5G</span>
        <span>100%</span>
      </div>
    </div>
    <div class="screen-header">
      <button class="back-btn" onclick="navigateBack()">
        ${ICONS.back}
      </button>
      <div class="screen-header-title">Design Process</div>
    </div>

    <div class="design-process-content">
      <div class="process-section">
        <h3>Problem Understanding</h3>
        <p>A single operations controller monitors hundreds of concrete delivery orders across multiple plants on their phone. Concrete spoils in 90 minutes after dispatch. The core UX challenge is the <strong>"zoom"</strong> — moving seamlessly between a plant-level bird's-eye view and a single order's detail without the user ever losing context.</p>
      </div>

      <div class="process-section">
        <h3>Design Principles</h3>
        <ol>
          <li><strong>Exception-first:</strong> Critical orders always surface to the top. The user hunts for problems, not information.</li>
          <li><strong>Time is the hero:</strong> The 90-minute countdown timer is the dominant visual element at every zoom level — as a chip in lists, as a full ring in detail view.</li>
          <li><strong>Progressive disclosure:</strong> Dashboard → Plant → Order → Map. Each level adds detail without overwhelming.</li>
          <li><strong>Glanceable:</strong> Status colors (green → amber → red) communicate urgency before reading any text.</li>
          <li><strong>Spatial consistency:</strong> Stack-based navigation (slide left/right) with persistent back buttons — the user always knows where they are.</li>
        </ol>
      </div>

      <div class="process-section">
        <h3>Key Design Decisions</h3>
        <ul>
          <li><strong>Circular timer ring:</strong> Chosen over linear progress bars because it creates a stronger visual "clock" metaphor and dominates the screen at the detail level.</li>
          <li><strong>4-state urgency system:</strong> Safe (green, >30 min) → Watch (amber, 15–30 min) → Critical (red, 5–15 min) → Danger (pulsing red, <5 min). Escalation is both color and animation.</li>
          <li><strong>Dark theme:</strong> Aligns with Aris brand, reduces eye strain during long monitoring sessions, and makes status colors pop.</li>
          <li><strong>Cards sorted by urgency:</strong> Not chronological, not alphabetical — orders closest to expiry appear first. The user shouldn't have to search for problems.</li>
        </ul>
      </div>

      <div class="process-section">
        <h3>Assumptions</h3>
        <ol>
          <li>Primary user is a single operations controller monitoring all plants via phone</li>
          <li>90-minute timer starts at dispatch (truck exits plant gate)</li>
          <li>"Critical" threshold is < 15 minutes remaining</li>
          <li>User manages 2–5 plants with 50–200 active orders at any given time</li>
          <li>Real-time GPS tracking on trucks provides live location and ETA</li>
          <li>Push notifications exist for critical alerts (out of prototype scope)</li>
          <li>"Delivery" is confirmed by customer sign-off at site</li>
          <li>The app is used in varied lighting including outdoors (hence high contrast)</li>
          <li>Order lifecycle: Received → Batching → Weighing → Dispatched → In Transit → Delivered</li>
          <li>System auto-sorts orders by urgency (critical first) as default</li>
        </ol>
      </div>

      <div class="process-section">
        <h3>Tools Used</h3>
        <div>
          <span class="process-badge">HTML / CSS / JavaScript</span>
          <span class="process-badge">Claude AI — research & scaffolding</span>
          <span class="process-badge">Figma — initial exploration</span>
          <span class="process-badge">SVG — timer animations</span>
        </div>
      </div>

      <div class="process-section">
        <h3>The Zoom Hierarchy</h3>
        <p>The interaction model follows a clear 4-level zoom:</p>
        <ul>
          <li><strong>Level 0 — Multi-Plant Dashboard:</strong> "Which plant has a problem?" → Summary cards with critical counts</li>
          <li><strong>Level 1 — Single Plant View:</strong> "Which orders need attention?" → Sorted cards with timer chips + filter tabs</li>
          <li><strong>Level 2 — Order Detail:</strong> "Will this truck make it?" → Full timer ring, driver info, lifecycle stepper</li>
          <li><strong>Level 3 — Map Tracking:</strong> "Where is it exactly?" → Live truck position, route, ETA overlay</li>
        </ul>
        <p style="margin-top: 12px;">Each level transition uses a consistent slide animation. The back button is always in the same position. The timer is visible at every level in progressively more detail.</p>
      </div>
    </div>
  `;
}

// --- PLANT VIEW ORDER CARDS (Figma Design) ---
function renderPlantOrderCards(orders) {
  if (orders.length === 0) {
    return `
      <div class="lt-empty-state">
        <div class="lt-empty-icon">${ICONS.check}</div>
        <div class="lt-empty-title">No orders in this category</div>
        <div class="lt-empty-subtitle">All clear for now</div>
      </div>
    `;
  }

  return orders.map(order => {
    const remaining = order.status === 'in-transit' ? order.totalMinutes - order.elapsedMinutes : null;
    const progressPercent = order.status === 'in-transit' || order.status === 'delivered' ? Math.min((order.elapsedMinutes / order.totalMinutes) * 100, 100) : 0;
    const isBreached = remaining !== null && remaining <= 0;
    const isDanger = remaining !== null && !isBreached && remaining <= 5;
    const isCritical = remaining !== null && !isBreached && !isDanger && remaining <= 15;
    const isWatch = remaining !== null && remaining > 15 && remaining <= 30;

    let badgeClass, badgeText, timeClass, dotClass, timeText, fillClass, valueClass, cardClass;

    if (order.status === 'delivered') {
      badgeClass = 'badge-delivered'; badgeText = 'DELIVERED';
      timeClass = ''; dotClass = ''; timeText = '';
      fillClass = 'fill-grey'; valueClass = ''; cardClass = '';
    } else if (order.status === 'batching') {
      badgeClass = 'badge-batching'; badgeText = 'BATCHING';
      timeClass = ''; dotClass = ''; timeText = '';
      fillClass = ''; valueClass = ''; cardClass = '';
    } else if (order.status === 'weighing') {
      badgeClass = 'badge-weighing'; badgeText = 'WEIGHING';
      timeClass = ''; dotClass = ''; timeText = '';
      fillClass = ''; valueClass = ''; cardClass = '';
    } else if (isBreached) {
      badgeClass = 'badge-breached'; badgeText = 'BREACHED';
      timeClass = 'text-red'; dotClass = 'time-red';
      timeText = `+${Math.abs(remaining)} min`;
      fillClass = 'fill-red'; valueClass = 'value-red'; cardClass = 'card-breached';
    } else if (isDanger || isCritical) {
      badgeClass = 'badge-danger'; badgeText = 'DANGER';
      timeClass = 'text-red'; dotClass = 'time-red';
      timeText = `${remaining} min left`;
      fillClass = 'fill-red'; valueClass = 'value-red'; cardClass = 'card-breached';
    } else if (isWatch) {
      badgeClass = 'badge-watch'; badgeText = 'WATCH';
      timeClass = 'text-amber'; dotClass = 'time-amber';
      timeText = `${remaining} min left`;
      fillClass = 'fill-amber'; valueClass = 'value-amber'; cardClass = 'card-watch';
    } else {
      badgeClass = 'badge-safe'; badgeText = 'SAFE';
      timeClass = 'text-green'; dotClass = 'time-green';
      timeText = `${remaining} min left`;
      fillClass = 'fill-green'; valueClass = 'value-green'; cardClass = '';
    }

    const siteName = order.site.split(',')[0];
    const hasProgress = order.status === 'in-transit' || order.status === 'delivered';

    return `
      <div class="critical-order-card ${cardClass}" onclick="navigateToOrder('${order.id}')">
        <div class="critical-card-top">
          <div class="critical-card-top-left">
            <span class="critical-urgency-badge ${badgeClass}">${badgeText}</span>
            <span class="critical-card-id">#${order.id}</span>
          </div>
          ${timeText ? `
            <div class="critical-card-time">
              <span class="critical-card-time-dot ${dotClass}"></span>
              <span class="critical-card-time-text ${timeClass}">${timeText}</span>
            </div>
          ` : ''}
        </div>
        <div class="critical-card-info">
          <div class="critical-card-info-tag">
            ${ICONS.cube}
            <span>${order.grade} · ${order.quantity}</span>
          </div>
          <div class="critical-card-info-tag">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>${order.customer}</span>
          </div>
          <div class="critical-card-info-tag">
            ${ICONS.truck}
            <span>${order.truck}</span>
          </div>
        </div>
        ${hasProgress ? `
          <div class="critical-card-progress">
            <div class="critical-card-progress-labels">
              <span class="critical-card-progress-label">Transit Window</span>
              <span class="critical-card-progress-value ${valueClass}">${order.elapsedMinutes} of ${order.totalMinutes} min</span>
            </div>
            <div class="critical-card-progress-track">
              <div class="critical-card-progress-fill ${fillClass}" style="width: ${progressPercent}%"></div>
            </div>
          </div>
        ` : ''}
        <div class="critical-card-actions">
          <button class="critical-action-btn action-call" onclick="event.stopPropagation()">
            ${ICONS.phone}
            Call Driver
          </button>
          <button class="critical-action-btn action-secondary" onclick="event.stopPropagation()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            Reassign
          </button>
          <button class="critical-action-btn action-secondary" onclick="event.stopPropagation()">
            ${ICONS.navigation}
            Track
          </button>
        </div>
      </div>
    `;
  }).join('');
}

let plantHealthBarAnimated = false;

function animatePlantHealthBar() {
  if (plantHealthBarAnimated) {
    const section = document.getElementById('pv-health-section');
    if (section) section.classList.add('pv-health-no-animation');
    return;
  }
  setTimeout(() => {
    const section = document.getElementById('pv-health-section');
    if (!section) return;
    section.classList.add('pv-health-animated');
    plantHealthBarAnimated = true;
  }, 200);
}

// --- LIGHT THEME ORDER CARDS ---
function getLtTimerChipClass(order) {
  if (order.status === 'delivered') return 'chip-completed';
  if (order.status === 'batching') return 'chip-batching';
  if (order.status === 'weighing') return 'chip-weighing';
  const { state } = getTimerState(order.elapsedMinutes, order.totalMinutes);
  return `chip-${state}`;
}

function getLtTimerChipText(order) {
  if (order.status === 'delivered') return 'Delivered';
  if (order.status === 'batching') return 'Batching';
  if (order.status === 'weighing') return 'Weighing';
  const remaining = order.totalMinutes - order.elapsedMinutes;
  if (remaining <= 0) return 'EXPIRED';
  return `${remaining} min`;
}

function getLtProgressBarClass(order) {
  if (order.status === 'delivered') return 'bar-completed';
  const { state } = getTimerState(order.elapsedMinutes, order.totalMinutes);
  return `bar-${state}`;
}

function getLtStatusBadgeClass(order) {
  if (order.status === 'delivered') return 'badge-delivered';
  if (order.status === 'batching') return 'badge-batching';
  if (order.status === 'weighing') return 'badge-weighing';
  const { state } = getTimerState(order.elapsedMinutes, order.totalMinutes);
  if (state === 'critical' || state === 'danger') return 'badge-critical';
  return 'badge-in-transit';
}

function getLtStatusBadgeText(order) {
  if (order.status === 'delivered') return 'Delivered';
  if (order.status === 'batching') return 'Batching';
  if (order.status === 'weighing') return 'Weighing';
  const { state } = getTimerState(order.elapsedMinutes, order.totalMinutes);
  if (state === 'critical' || state === 'danger') return 'Critical';
  return 'In Transit';
}

function getLtCardClass(order) {
  if (order.status !== 'in-transit') return '';
  const { state } = getTimerState(order.elapsedMinutes, order.totalMinutes);
  if (state === 'critical' || state === 'danger') return 'card-critical';
  if (state === 'watch') return 'card-watch';
  return '';
}

function renderLightOrderCards(orders) {
  if (orders.length === 0) {
    return `
      <div class="lt-empty-state">
        <div class="lt-empty-icon">
          ${ICONS.check}
        </div>
        <div class="lt-empty-title">No orders in this category</div>
        <div class="lt-empty-subtitle">All clear for now</div>
      </div>
    `;
  }

  return orders.map(order => {
    const chipClass = getLtTimerChipClass(order);
    const chipText = getLtTimerChipText(order);
    const cardClass = getLtCardClass(order);
    const hasProgress = order.status === 'in-transit' || order.status === 'delivered';
    const progressPercent = hasProgress ? Math.min((order.elapsedMinutes / order.totalMinutes) * 100, 100) : 0;
    const progressBarClass = hasProgress ? getLtProgressBarClass(order) : '';
    const badgeClass = getLtStatusBadgeClass(order);
    const badgeText = getLtStatusBadgeText(order);
    const isCritical = cardClass === 'card-critical';
    const siteName = order.site.split(',')[0];

    return `
      <div class="lt-order-card ${cardClass}" onclick="navigateToOrder('${order.id}')">
        <!-- Top Row: Order ID + Timer Chip -->
        <div class="lt-card-top">
          <div>
            <div class="lt-card-id">#${order.id}</div>
            <div class="lt-card-customer">${order.customer}</div>
          </div>
          <div class="lt-timer-chip ${chipClass}">
            <span class="chip-dot"></span>
            ${chipText}
          </div>
        </div>

        <!-- Specs Row: Grade + Destination -->
        <div class="lt-card-specs">
          <span class="lt-card-grade">
            ${ICONS.cube}
            ${order.grade} · ${order.quantity}
          </span>
          <span class="lt-card-destination">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
            ${siteName}
          </span>
        </div>

        <!-- Progress Bar -->
        ${hasProgress ? `
          <div class="lt-progress-container">
            <div class="lt-progress-bar-track">
              <div class="lt-progress-bar-fill ${progressBarClass}" style="width: ${progressPercent}%"></div>
            </div>
            <div class="lt-progress-label">${order.elapsedMinutes} of ${order.totalMinutes} min</div>
          </div>
        ` : ''}

        <!-- Bottom Row: Status + Truck + ETA -->
        <div class="lt-card-bottom">
          <span class="lt-status-badge ${badgeClass}">${badgeText}</span>
          <span class="lt-card-truck">
            ${ICONS.truck}
            ${order.truck}
          </span>
          ${order.eta && order.eta !== '—' ? `
            <span class="lt-card-eta ${isCritical ? 'eta-critical' : ''}">${order.eta}</span>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// --- TIMER ANIMATION ---
function startTimerAnimation(order) {
  if (timerInterval) clearInterval(timerInterval);

  let elapsed = order.elapsedMinutes;
  const total = order.totalMinutes;

  timerInterval = setInterval(() => {
    elapsed += 0.05;
    if (elapsed > total) elapsed = total;

    const remaining = Math.max(0, total - elapsed);
    const timer = getTimerState(Math.round(elapsed), total);

    const circumference = 2 * Math.PI * 88;
    const progress = elapsed / total;
    const dashoffset = circumference * (1 - progress);

    const ringProgress = document.querySelector('#screen-order-detail .timer-ring-progress');
    const ringContainer = document.querySelector('#screen-order-detail .timer-ring-container');
    const remainingEl = document.querySelector('#screen-order-detail .timer-remaining');
    const elapsedEl = document.querySelector('#screen-order-detail .timer-elapsed span');

    if (ringProgress) {
      ringProgress.style.strokeDashoffset = dashoffset;
      ringProgress.style.stroke = timer.color;
    }
    if (ringContainer) {
      ringContainer.className = 'timer-ring-container';
      if (timer.state === 'danger') ringContainer.classList.add('danger-pulse');
      else if (timer.state === 'critical') ringContainer.classList.add('critical-pulse');
    }
    if (remainingEl) {
      remainingEl.textContent = Math.round(remaining);
      remainingEl.style.color = timer.color;
    }
    if (elapsedEl) {
      elapsedEl.textContent = `${Math.round(elapsed)} min`;
    }
  }, 1000);
}

// --- NAVIGATION ---
function navigateToScreen(screenId) {
  const allScreens = document.querySelectorAll('.screen');
  const targetScreen = document.getElementById(screenId);
  const bottomNav = document.getElementById('bottom-nav');

  allScreens.forEach(s => {
    if (s.classList.contains('active')) {
      s.classList.remove('active');
      s.classList.add('slide-out-left');
      setTimeout(() => s.classList.remove('slide-out-left'), 350);
    }
  });

  targetScreen.classList.add('active');
  targetScreen.scrollTop = 0;

  if (screenId === 'screen-map' || screenId === 'screen-final-critical') {
    bottomNav.classList.add('hidden');
  } else {
    bottomNav.classList.remove('hidden');
  }

  // Toggle light theme on bottom nav for plant view
  if (screenId === 'screen-plant') {
    document.body.classList.add('plant-view-active');
  } else {
    document.body.classList.remove('plant-view-active');
  }
}

function navigateBack() {
  if (timerInterval) clearInterval(timerInterval);

  const prev = navigationStack.pop();
  if (!prev) return;

  const allScreens = document.querySelectorAll('.screen');
  const targetScreen = document.getElementById(prev);
  const bottomNav = document.getElementById('bottom-nav');

  allScreens.forEach(s => {
    if (s.classList.contains('active')) {
      s.classList.remove('active');
    }
  });

  targetScreen.classList.remove('slide-out-left');
  targetScreen.classList.add('active');

  bottomNav.classList.remove('hidden');

  if (prev === 'screen-plant') {
    document.body.classList.add('plant-view-active');
  } else {
    document.body.classList.remove('plant-view-active');
  }
}

function navigateToPlant(plantId) {
  navigationStack.push('screen-dashboard');
  activeFilter = 'all';
  plantHealthBarAnimated = false;
  renderPlantView(plantId);
  navigateToScreen('screen-plant');
}

function navigateToOrder(orderId) {
  const activeScreen = document.querySelector('.screen.active');
  const fromScreen = activeScreen ? activeScreen.id : 'screen-plant';
  navigateToFinalCritical(orderId, fromScreen);
}

function navigateToMap(orderId) {
  const activeScreen = document.querySelector('.screen.active');
  const fromScreen = activeScreen ? activeScreen.id : 'screen-order-detail';
  navigationStack.push(fromScreen);
  renderMapView(orderId);
  navigateToScreen('screen-map');
}

function showDesignProcess() {
  navigationStack.push('screen-dashboard');
  renderDesignProcess();
  navigateToScreen('screen-design-process');
}

function goHome() {
  if (timerInterval) clearInterval(timerInterval);
  navigationStack = [];
  activeFilter = 'all';
  document.body.classList.remove('plant-view-active');
  const allScreens = document.querySelectorAll('.screen');
  allScreens.forEach(s => s.classList.remove('active', 'slide-out-left'));
  renderDashboard();
  document.getElementById('screen-dashboard').classList.add('active', 'initial');
}

function setFilter(filter, plantId) {
  activeFilter = filter;
  renderPlantView(plantId);
}

function toggleSortDropdown(e) {
  e.stopPropagation();
  sortDropdownOpen = !sortDropdownOpen;
  const dropdown = document.getElementById('sort-dropdown');
  const chevron = document.querySelector('.pv-sort-chevron');
  if (dropdown) dropdown.classList.toggle('visible', sortDropdownOpen);
  if (chevron) chevron.classList.toggle('open', sortDropdownOpen);
}

function setSortOrder(sort, plantId) {
  activeSort = sort;
  sortDropdownOpen = false;
  renderPlantView(plantId);
}

document.addEventListener('click', function(e) {
  if (sortDropdownOpen && !e.target.closest('.pv-sort-dropdown-wrapper')) {
    sortDropdownOpen = false;
    const dropdown = document.getElementById('sort-dropdown');
    const chevron = document.querySelector('.pv-sort-chevron');
    if (dropdown) dropdown.classList.remove('visible');
    if (chevron) chevron.classList.remove('open');
  }
});

// --- HELPERS ---
function getCurrentDate() {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return new Date().toLocaleDateString('en-IN', options);
}

function generatePlaceholderOrders(plant) {
  const customers = ['Tata Projects', 'Brigade Group', 'Prestige Group', 'DLF Ltd', 'Sobha Ltd'];
  const grades = ['M20', 'M25', 'M30', 'M35', 'M40'];
  const statuses = ['in-transit', 'in-transit', 'in-transit', 'batching', 'delivered'];
  const orders = [];

  for (let i = 0; i < 5; i++) {
    const status = statuses[i];
    const elapsed = status === 'in-transit' ? Math.floor(Math.random() * 80) + 10 : (status === 'delivered' ? 55 : null);
    orders.push({
      id: `ARS-${3000 + i}`,
      customer: customers[i],
      grade: grades[i],
      quantity: `${(i + 1) * 2} m³`,
      truck: `MH ${10 + i} XX ${1000 + i * 111}`,
      driver: 'Driver Name',
      driverPhone: '+91 99999 00000',
      site: `${plant.location} Site ${i + 1}`,
      dispatchTime: status !== 'batching' ? `${8 + i}:00 AM` : null,
      elapsedMinutes: elapsed,
      totalMinutes: 90,
      status: status,
      lifecycleStep: status === 'delivered' ? 5 : (status === 'in-transit' ? 4 : 1),
      eta: status === 'in-transit' ? `${10 + i}:30 AM` : '—',
      distance: status === 'in-transit' ? `${(i + 1) * 2.5} km away` : '—'
    });
  }
  return orders;
}

// --- CRITICAL ORDERS SCREEN ---
function getCriticalOrders() {
  const allOrders = Object.values(ordersData).flat();
  return allOrders.filter(o => {
    if (o.status !== 'in-transit') return false;
    return (o.totalMinutes - o.elapsedMinutes) <= 30;
  }).sort((a, b) => {
    const rA = a.totalMinutes - a.elapsedMinutes;
    const rB = b.totalMinutes - b.elapsedMinutes;
    return rA - rB;
  });
}

function getPlantForOrder(orderId) {
  for (const [plantId, orders] of Object.entries(ordersData)) {
    if (orders.find(o => o.id === orderId)) {
      const plant = plantsData.find(p => p.id === plantId);
      return plant ? plant.name.split(' ')[0] : plantId;
    }
  }
  return '';
}

function renderCriticalOrders() {
  const criticalOrders = getCriticalOrders();
  const breachedCount = criticalOrders.filter(o => (o.totalMinutes - o.elapsedMinutes) <= 15).length;
  const watchCount = criticalOrders.filter(o => {
    const r = o.totalMinutes - o.elapsedMinutes;
    return r > 15 && r <= 30;
  }).length;

  const plantCounts = {};
  criticalOrders.forEach(o => {
    const plantName = getPlantForOrder(o.id);
    plantCounts[plantName] = (plantCounts[plantName] || 0) + 1;
  });

  const plantChips = Object.entries(plantCounts).map(([name, count]) => `
    <button class="critical-chip">
      ${name}
      <span class="critical-chip-count">${count}</span>
    </button>
  `).join('');

  const orderCards = criticalOrders.map(order => {
    const remaining = order.totalMinutes - order.elapsedMinutes;
    const isBreached = remaining <= 0;
    const isDanger = !isBreached && remaining <= 15;
    const isWatch = remaining > 15 && remaining <= 30;
    const progressPercent = Math.min((order.elapsedMinutes / order.totalMinutes) * 100, 100);

    let badgeClass, badgeText, timeClass, dotClass, timeText, fillClass, valueClass, cardClass;
    if (isBreached) {
      badgeClass = 'badge-breached'; badgeText = 'BREACHED';
      timeClass = 'text-red'; dotClass = 'time-red';
      timeText = `+${Math.abs(remaining)} min`;
      fillClass = 'fill-red'; valueClass = 'value-red'; cardClass = 'card-breached';
    } else if (isDanger) {
      badgeClass = 'badge-danger'; badgeText = 'DANGER';
      timeClass = 'text-red'; dotClass = 'time-red';
      timeText = `${remaining} min left`;
      fillClass = 'fill-red'; valueClass = 'value-red'; cardClass = 'card-breached';
    } else {
      badgeClass = 'badge-watch'; badgeText = 'WATCH';
      timeClass = 'text-amber'; dotClass = 'time-amber';
      timeText = `${remaining} min left`;
      fillClass = 'fill-amber'; valueClass = 'value-amber'; cardClass = 'card-watch';
    }

    return `
      <div class="critical-order-card ${cardClass}" onclick="navigateFromCriticalToOrder('${order.id}')">
        <div class="critical-card-top">
          <div class="critical-card-top-left">
            <span class="critical-urgency-badge ${badgeClass}">${badgeText}</span>
            <span class="critical-card-id">#${order.id}</span>
          </div>
          <div class="critical-card-time">
            <span class="critical-card-time-dot ${dotClass}"></span>
            <span class="critical-card-time-text ${timeClass}">${timeText}</span>
          </div>
        </div>
        <div class="critical-card-info">
          <div class="critical-card-info-tag">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
            <span>${order.grade} · ${order.quantity}</span>
          </div>
          <div class="critical-card-info-tag">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>${order.customer}</span>
          </div>
          <div class="critical-card-info-tag">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
            <span>${order.truck}</span>
          </div>
        </div>
        <div class="critical-card-progress">
          <div class="critical-card-progress-labels">
            <span class="critical-card-progress-label">Transit Window</span>
            <span class="critical-card-progress-value ${valueClass}">${order.elapsedMinutes} of ${order.totalMinutes} min</span>
          </div>
          <div class="critical-card-progress-track">
            <div class="critical-card-progress-fill ${fillClass}" style="width: ${progressPercent}%"></div>
          </div>
        </div>
        <div class="critical-card-actions">
          <button class="critical-action-btn action-call" onclick="event.stopPropagation()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Call Driver
          </button>
          <button class="critical-action-btn action-secondary" onclick="event.stopPropagation()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            Reassign
          </button>
          <button class="critical-action-btn action-secondary" onclick="event.stopPropagation()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
            Track
          </button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('screen-critical-orders').innerHTML = `
    <div class="status-bar">
      <span>9:41</span>
      <div class="status-bar-right">
        <span>5G</span>
        <span>100%</span>
      </div>
    </div>

    <div class="critical-screen-header">
      <div class="critical-screen-header-left">
        <button class="critical-screen-back" onclick="navigateBack()">
          ${ICONS.back}
        </button>
        <span class="critical-screen-title">Critical Orders</span>
      </div>
      <span class="critical-count-badge">${criticalOrders.length}</span>
    </div>

    <div class="critical-severity-summary">
      <div class="critical-severity-item severity-critical">
        <span class="critical-severity-dot dot-red"></span>
        <span class="critical-severity-text">${breachedCount} Critical</span>
      </div>
      <div class="critical-severity-item severity-watch">
        <span class="critical-severity-dot dot-amber"></span>
        <span class="critical-severity-text">${watchCount} Watch</span>
      </div>
    </div>

    <div class="critical-divider"></div>

    <div class="critical-plant-filters">
      <button class="critical-chip active">All Plants</button>
      ${plantChips}
    </div>

    <div class="critical-orders-header">
      <span class="critical-orders-header-title">Orders</span>
      <span class="critical-orders-header-sort">Sorted by urgency</span>
    </div>

    <div class="critical-scroll-content">
      ${orderCards}
    </div>

    <div class="critical-bottom-bar">
      <button class="critical-btn-map">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>
        Map
      </button>
      <button class="critical-btn-escalate">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        Escalate All
      </button>
    </div>
  `;
}

function navigateToCriticalOrders() {
  navigationStack.push('screen-dashboard');
  renderCriticalOrders();
  navigateToScreen('screen-critical-orders');
}

function navigateFromCriticalToOrder(orderId) {
  navigateToFinalCritical(orderId, 'screen-critical-orders');
}

// --- FINAL CRITICAL ORDER SCREEN ---
function isCriticalOrder(order) {
  if (order.status !== 'in-transit') return false;
  return (order.totalMinutes - order.elapsedMinutes) <= 15;
}

function getOperationStyle(order) {
  if (order.status === 'delivered') {
    return {
      type: 'delivered',
      badgeText: 'Delivered',
      badgeBg: '#dcfce7',
      badgeColor: '#15803d',
      dotColor: '#22c55e',
      ringStroke: '#22c55e',
      gaugeValueColor: '#15803d',
      gaugeUnitColor: '#15803d',
      gaugeText: '',
      gaugeUnit: 'Completed',
      showTimer: false,
      primaryBtn: 'View Receipt',
      primaryBtnBg: '#22c55e',
      primaryBtnHover: '#16a34a',
      secondaryBtn: 'Reorder',
      secondaryBtnIcon: '',
      showNote: true,
      timelineFillColor: '#22c55e',
      timelineTruckColor: '#22c55e',
      stepActiveColor: '#22c55e',
      stepActiveShadow: 'rgba(34, 197, 94, 0.25)',
      hasPulse: false
    };
  }
  if (order.status === 'batching' || order.status === 'weighing') {
    const isBatching = order.status === 'batching';
    return {
      type: order.status,
      badgeText: isBatching ? 'Batching' : 'Weighing',
      badgeBg: '#ede9fe',
      badgeColor: '#6d28d9',
      dotColor: '#8b5cf6',
      ringStroke: '#8b5cf6',
      gaugeValueColor: '#6d28d9',
      gaugeUnitColor: '#6d28d9',
      gaugeText: '—',
      gaugeUnit: isBatching ? 'In Queue' : 'At Weighbridge',
      showTimer: false,
      primaryBtn: isBatching ? 'Prioritize Order' : 'Expedite Weighing',
      primaryBtnBg: '#7c3aed',
      primaryBtnHover: '#6d28d9',
      secondaryBtn: 'Call Plant',
      secondaryBtnIcon: '📞',
      showNote: true,
      timelineFillColor: '#8b5cf6',
      timelineTruckColor: '#8b5cf6',
      stepActiveColor: '#8b5cf6',
      stepActiveShadow: 'rgba(139, 92, 246, 0.25)',
      hasPulse: false
    };
  }

  const timer = getTimerState(order.elapsedMinutes, order.totalMinutes);
  if (timer.state === 'critical' || timer.state === 'danger') {
    return {
      type: 'critical',
      badgeText: 'Critical',
      badgeBg: '#fee2e2',
      badgeColor: '#b91c1c',
      dotColor: '#dc2626',
      ringStroke: '#dc2626',
      gaugeValueColor: '#dc2626',
      gaugeUnitColor: '#dc2626',
      gaugeText: null,
      gaugeUnit: 'min Left',
      showTimer: true,
      primaryBtn: 'Reassign Truck',
      primaryBtnBg: '#dc2626',
      primaryBtnHover: '#b91c1c',
      secondaryBtn: 'Escalate to Manager',
      secondaryBtnIcon: '📞',
      showNote: true,
      timelineFillColor: '#dc2626',
      timelineTruckColor: '#dc2626',
      stepActiveColor: '#ffa300',
      stepActiveShadow: 'rgba(255, 163, 0, 0.25)',
      hasPulse: true
    };
  }
  if (timer.state === 'watch') {
    return {
      type: 'watch',
      badgeText: 'Watch',
      badgeBg: '#fef3c7',
      badgeColor: '#92400e',
      dotColor: '#f59e0b',
      ringStroke: '#f59e0b',
      gaugeValueColor: '#d97706',
      gaugeUnitColor: '#d97706',
      gaugeText: null,
      gaugeUnit: 'min Left',
      showTimer: true,
      primaryBtn: 'Track on Map',
      primaryBtnBg: '#f59e0b',
      primaryBtnHover: '#d97706',
      secondaryBtn: 'Call Driver',
      secondaryBtnIcon: '📞',
      showNote: true,
      timelineFillColor: '#f59e0b',
      timelineTruckColor: '#f59e0b',
      stepActiveColor: '#ffa300',
      stepActiveShadow: 'rgba(255, 163, 0, 0.25)',
      hasPulse: false
    };
  }
  return {
    type: 'safe',
    badgeText: 'On Track',
    badgeBg: '#dcfce7',
    badgeColor: '#15803d',
    dotColor: '#22c55e',
    ringStroke: '#22c55e',
    gaugeValueColor: '#15803d',
    gaugeUnitColor: '#15803d',
    gaugeText: null,
    gaugeUnit: 'min Left',
    showTimer: true,
    primaryBtn: 'Track on Map',
    primaryBtnBg: '#2563eb',
    primaryBtnHover: '#1d4ed8',
    secondaryBtn: 'Call Driver',
    secondaryBtnIcon: '📞',
    showNote: true,
    timelineFillColor: '#2563eb',
    timelineTruckColor: '#2563eb',
    stepActiveColor: '#ffa300',
    stepActiveShadow: 'rgba(255, 163, 0, 0.25)',
    hasPulse: false
  };
}

function renderFinalCriticalScreen(orderId) {
  const allOrders = Object.values(ordersData).flat();
  const order = allOrders.find(o => o.id === orderId);
  if (!order) return;
  currentOrder = order;

  const style = getOperationStyle(order);
  const isTransit = order.status === 'in-transit';
  const isDelivered = order.status === 'delivered';
  const isPending = order.status === 'batching' || order.status === 'weighing';

  const remaining = isTransit ? Math.max(0, order.totalMinutes - order.elapsedMinutes) : 0;
  const elapsed = order.elapsedMinutes || 0;
  const total = order.totalMinutes;
  const progress = isTransit || isDelivered ? elapsed / total : 0;

  const lifecycleSteps = [
    { label: 'Received', step: 0 },
    { label: 'Batching', step: 1 },
    { label: 'Weighed', step: 2 },
    { label: 'Dispatched', step: 3 },
    { label: 'In Transit', step: 4 },
    { label: 'Delivered', step: 5 }
  ];

  const stepsHTML = lifecycleSteps.map((step, i) => {
    const isCompleted = i < order.lifecycleStep;
    const isActive = i === order.lifecycleStep;

    let dotClass = 'fc-step-future';
    let labelClass = 'fc-step-label-future';
    let dotStyle = '';
    let labelStyle = '';
    if (isCompleted) { dotClass = 'fc-step-completed'; labelClass = 'fc-step-label-completed'; }
    if (isActive) {
      dotClass = 'fc-step-active';
      labelClass = 'fc-step-label-active';
      dotStyle = `background: ${style.stepActiveColor}; box-shadow: 0 0 0 4px ${style.stepActiveShadow};`;
      labelStyle = `color: ${style.stepActiveColor};`;
    }

    return `
      <div class="fc-lifecycle-step">
        <div class="fc-step-dot ${dotClass}" ${dotStyle ? `style="${dotStyle}"` : ''}>
          ${isCompleted ? ICONS.check : ''}
        </div>
        <span class="fc-step-label ${labelClass}" ${labelStyle ? `style="${labelStyle}"` : ''}>${step.label}</span>
      </div>
    `;
  }).join('');

  const progressBarPercent = isTransit || isDelivered ? (elapsed / total) * 100 : 0;

  const circumference = 2 * Math.PI * 62;
  const progressDash = progress * circumference;
  const progressGap = circumference - progressDash;

  const gaugeDisplayValue = style.gaugeText !== null ? style.gaugeText : remaining;
  const gaugeDisplayUnit = style.gaugeUnit;

  const deliveredIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="${style.gaugeValueColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 48px; height: 48px;"><polyline points="20 6 9 17 4 12"/></svg>`;

  const pendingIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="${style.gaugeValueColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 44px; height: 44px;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;

  document.getElementById('screen-final-critical').innerHTML = `
    <div class="fc-sticky-header">
      <div class="status-bar" style="background: #fff;">
        <span style="color: #000;">9:41</span>
        <div class="status-bar-right">
          <span style="color: #000;">5G</span>
          <span style="color: #000;">100%</span>
        </div>
      </div>

      <div class="fc-top-bar">
        <div class="fc-top-left">
          <button class="fc-back-btn" onclick="navigateBack()">
            ${ICONS.back}
          </button>
          <div class="fc-order-id">#${order.id}</div>
        </div>
        <div class="fc-critical-badge" style="background: ${style.badgeBg}; color: ${style.badgeColor};">
          <span class="fc-critical-dot" style="background: ${style.dotColor}; ${style.hasPulse ? '' : 'animation: none;'}"></span>
          ${style.badgeText}
        </div>
      </div>
    </div>

    <div class="fc-content">

      <div class="fc-status-zone">
        <div class="fc-gauge-container">
          <svg class="fc-gauge-svg" viewBox="0 0 160 160">
            <circle cx="80" cy="80" r="62" fill="none" stroke="#f0f0f0" stroke-width="10"/>
            ${isDelivered ? `
              <circle cx="80" cy="80" r="62" fill="none" stroke="${style.ringStroke}" stroke-width="10"
                stroke-linecap="round"
                stroke-dasharray="${circumference} 0"/>
            ` : isPending ? `
              <circle cx="80" cy="80" r="62" fill="none" stroke="${style.ringStroke}" stroke-width="10"
                stroke-linecap="round"
                stroke-dasharray="8 12" opacity="0.4"/>
            ` : `
              <circle cx="80" cy="80" r="62" fill="none" stroke="${style.ringStroke}" stroke-width="10"
                stroke-linecap="round"
                stroke-dasharray="${progressDash} ${progressGap}"/>
            `}
          </svg>
          <div class="fc-gauge-text">
            ${isDelivered ? `
              ${deliveredIcon}
            ` : isPending ? `
              ${pendingIcon}
            ` : `
              <span class="fc-gauge-value" style="color: ${style.gaugeValueColor};">${gaugeDisplayValue}</span>
            `}
            <span class="fc-gauge-unit" style="color: ${style.gaugeUnitColor};">${gaugeDisplayUnit}</span>
          </div>
        </div>
      </div>

      <div class="fc-lifecycle">
        <div class="fc-lifecycle-track">
          ${lifecycleSteps.map((step, i) => {
            if (i < lifecycleSteps.length - 1) {
              const segCompleted = i < order.lifecycleStep;
              const segActive = i === order.lifecycleStep - 1;
              return `<div class="fc-lifecycle-line ${segCompleted || segActive ? 'fc-line-completed' : 'fc-line-future'}"></div>`;
            }
            return '';
          }).join('')}
        </div>
        <div class="fc-lifecycle-steps">
          ${stepsHTML}
        </div>
      </div>

      <div class="fc-details-card">
        <div class="fc-details-title">ORDER DETAILS</div>

        <div class="fc-detail-row">
          <span class="fc-detail-label">Customer</span>
          <span class="fc-detail-value">${order.customer}</span>
        </div>
        <div class="fc-detail-divider"></div>

        <div class="fc-detail-row">
          <span class="fc-detail-label">Grade / Qty</span>
          <span class="fc-detail-value">${order.grade} · ${order.quantity}</span>
        </div>
        <div class="fc-detail-divider"></div>

        <div class="fc-detail-row">
          <span class="fc-detail-label">Site</span>
          <div class="fc-detail-value-with-icon">
            <span class="fc-detail-value">${order.site}</span>
            <button class="fc-icon-btn fc-icon-map" onclick="event.stopPropagation()">
              ${ICONS.mapPin}
            </button>
          </div>
        </div>
        <div class="fc-detail-divider"></div>

        <div class="fc-detail-row">
          <span class="fc-detail-label">Truck</span>
          <div class="fc-detail-value-with-icon">
            <span class="fc-detail-value">${order.truck}</span>
            ${isTransit ? `
              <button class="fc-icon-btn fc-icon-location" onclick="event.stopPropagation(); navigateToMap('${order.id}')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </button>
            ` : ''}
          </div>
        </div>
        <div class="fc-detail-divider"></div>

        <div class="fc-detail-row">
          <span class="fc-detail-label">Driver</span>
          <div class="fc-detail-value-with-icon">
            <span class="fc-detail-value">${order.driver}</span>
            <button class="fc-icon-btn fc-icon-call" onclick="event.stopPropagation()">
              ${ICONS.phone}
            </button>
          </div>
        </div>

        ${isTransit || isDelivered ? `
          <div class="fc-detail-divider"></div>
          <div class="fc-timeline">
            <div class="fc-timeline-labels">
              <div class="fc-timeline-label-group">
                <span class="fc-timeline-time">${order.dispatchTime || '—'}</span>
                <span class="fc-timeline-sublabel">Dispatch Time</span>
              </div>
              <div class="fc-timeline-label-group fc-timeline-right">
                <span class="fc-timeline-time">${order.eta}</span>
                <span class="fc-timeline-sublabel">${isDelivered ? 'Delivered' : 'ETA'}</span>
              </div>
            </div>
            <div class="fc-timeline-track">
              <div class="fc-timeline-fill" style="width: ${Math.min(progressBarPercent, 100)}%; background: ${style.timelineFillColor};"></div>
              ${isTransit ? `
                <div class="fc-timeline-truck-icon" style="left: ${Math.min(progressBarPercent, 95)}%">
                  <svg viewBox="0 0 24 24" fill="none" stroke="${style.timelineTruckColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                </div>
              ` : ''}
            </div>
            <div class="fc-timeline-elapsed">
              ${isDelivered
                ? `Delivered in <span>${elapsed} min</span> of ${total} min window`
                : `<span>${elapsed} min</span> of ${total} min elapsed`
              }
            </div>
          </div>
        ` : `
          <div class="fc-detail-divider"></div>
          <div class="fc-pending-info">
            <div class="fc-pending-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="${style.dotColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <div class="fc-pending-text">
              <span style="font-weight: 600; color: #111827;">Transit window starts at dispatch</span>
              <span style="color: #9ca3af; font-size: 12px;">Order is currently ${order.status === 'batching' ? 'in batching queue' : 'at weighbridge'}</span>
            </div>
          </div>
        `}
      </div>

      <div class="fc-actions">
        <button class="fc-btn-reassign" style="background: ${style.primaryBtnBg};" onclick="event.stopPropagation(); ${style.type === 'safe' || style.type === 'watch' ? `navigateToMap('${order.id}')` : ''}">${style.primaryBtn}</button>
        <button class="fc-btn-escalate" onclick="event.stopPropagation()">
          ${style.secondaryBtnIcon ? `<span>${style.secondaryBtnIcon}</span>` : ''}
          ${style.secondaryBtn}
        </button>
        ${style.showNote ? `<button class="fc-btn-add-note" onclick="event.stopPropagation()">Add a note</button>` : ''}
      </div>
    </div>
  `;
}

function navigateToFinalCritical(orderId, fromScreen) {
  const allOrders = Object.values(ordersData).flat();
  const order = allOrders.find(o => o.id === orderId);
  if (!order) return;

  for (const [plantId, orders] of Object.entries(ordersData)) {
    if (orders.find(o => o.id === orderId)) {
      currentPlant = plantsData.find(p => p.id === plantId);
      break;
    }
  }

  navigationStack.push(fromScreen);
  renderFinalCriticalScreen(orderId);
  navigateToScreen('screen-final-critical');
}

// --- TIME FILTER DROPDOWN ---
function toggleTimeDropdown(e) {
  e.stopPropagation();
  const dropdown = document.getElementById('time-dropdown');
  const btn = document.getElementById('time-filter-btn');
  const isOpen = dropdown.classList.contains('visible');

  if (isOpen) {
    closeTimeDropdown();
  } else {
    dropdown.classList.add('visible');
    btn.classList.add('active');

    const overlay = document.createElement('div');
    overlay.className = 'home-time-dropdown-overlay';
    overlay.onclick = closeTimeDropdown;
    dropdown.parentElement.appendChild(overlay);
  }
}

function closeTimeDropdown() {
  const dropdown = document.getElementById('time-dropdown');
  const btn = document.getElementById('time-filter-btn');
  if (dropdown) dropdown.classList.remove('visible');
  if (btn) btn.classList.remove('active');
  const overlay = document.querySelector('.home-time-dropdown-overlay');
  if (overlay) overlay.remove();
}

function selectTimeFilter(label, el) {
  const labelEl = document.getElementById('time-filter-label');
  if (labelEl) labelEl.textContent = label;

  const items = document.querySelectorAll('.home-time-dropdown-item');
  items.forEach(item => item.classList.remove('selected'));
  el.classList.add('selected');

  closeTimeDropdown();
}

// --- PLANT TIME FILTER DROPDOWN ---
function togglePlantTimeDropdown(e) {
  e.stopPropagation();
  const dropdown = document.getElementById('pv-time-dropdown');
  const btn = document.getElementById('pv-time-filter-btn');
  const isOpen = dropdown.classList.contains('visible');

  if (isOpen) {
    closePlantTimeDropdown();
  } else {
    dropdown.classList.add('visible');
    btn.classList.add('active');

    const overlay = document.createElement('div');
    overlay.className = 'pv-time-dropdown-overlay';
    overlay.onclick = closePlantTimeDropdown;
    dropdown.parentElement.appendChild(overlay);
  }
}

function closePlantTimeDropdown() {
  const dropdown = document.getElementById('pv-time-dropdown');
  const btn = document.getElementById('pv-time-filter-btn');
  if (dropdown) dropdown.classList.remove('visible');
  if (btn) btn.classList.remove('active');
  const overlay = document.querySelector('.pv-time-dropdown-overlay');
  if (overlay) overlay.remove();
}

function selectPlantTimeFilter(label, el) {
  const labelEl = document.getElementById('pv-time-filter-label');
  if (labelEl) labelEl.textContent = label;

  const items = document.querySelectorAll('.pv-time-dropdown-item');
  items.forEach(item => item.classList.remove('selected'));
  el.classList.add('selected');

  closePlantTimeDropdown();
}

// --- BOTTOM NAV ---
function showInfoPage() {
  showDesignProcess();
}

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
  renderDashboard();
  document.getElementById('screen-dashboard').classList.add('active', 'initial');
});
