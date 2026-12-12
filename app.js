// ==================== TAILWIND CONFIGURATION ====================
if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          sans: ['Sarabun', 'sans-serif'],
          display: ['Prompt', 'sans-serif'],
        },
        colors: {
          brand: {
            50: '#eef2ff',
            100: '#e0e7ff',
            500: '#6366f1',
            600: '#4f46e5',
            700: '#4338ca',
            900: '#1e1b4b',
          }
        }
      }
    }
  };
}

// ==================== CONSTANTS & INITIAL DATA ====================
const MONTHS_LIST = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const YEARS_LIST = ['2026', '2027', '2028'];
const THAI_DAYS = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

const DEFAULT_STATE = {
  // Tab 1: MONTHS
  monthsFixed: [
    { id: 1, name: 'HOME', amount: 11000.00 },
    { id: 2, name: 'ALL FREEM', amount: 1210.00 },
    { id: 3, name: 'CAR', amount: 600.00,},
    { id: 4, name: 'EAT', amount: 3000.00, note: 'ค่าอาหาร' },
    { id: 5, name: 'PUNG PUNG', amount: 500.00, note: 'ค่าใช้จ่ายส่วนตัว' },
    { id: 6, name: 'INTERNET', amount: 500.00, note: 'ค่าอินเทอร์เน็ต' },
    { id: 7, name: 'TABLAT', amount: 1005.00, note: 'ผ่อนแท็บเล็ต (งวดละ 1,005 บ.)' },
    { id: 8, name: 'SHARE', amount: 740.00, note: 'ค่าแชร์ / เงินออม' }
  ],

  // Tab 2: Lotto per YYYY-MM
  lottoByPeriod: {
    '2026-DEC': 0.00
  },

  // Tab 3: Base slip items per YYYY-MM (OT & Shift pull from Tab 6 automatically)
  slipBaseByPeriod: {
    '2026-DEC': {
      wage: 11940.00,
      diligence: 0.00,
      bonus: 0.00,
      fund: 1194.00,
      sso: 597.00
    }
  },

  // Tab 4: Bills per YYYY-MM (Array of bill objects)
  billsByPeriod: {
    '2026-NOV': [
      {
        title: 'บิลที่ 1 (NOV 2026)',
        items: [
          { name: 'โลชั่นนมหอม T', price: 177.29 },
          { name: 'น้ำหอมนางเงือก S', price: 99.59 },
          { name: 'คอลลาเจน S', price: 195.27 },
          { name: 'น้ำหอมเลิฟลี่ (ขวดเล็ก) S', price: 24.31 },
          { name: 'นาฬิกา คู่ S', price: 68.97 },
          { name: 'ครีมเรยาทอง S', price: 123.95 },
          { name: 'เซรั่มเรยา S', price: 80.00 },
          { name: 'กางเกงยีนส์ T', price: 70.19 },
          { name: 'เซรั่มเรยา T', price: 115.22 },
          { name: 'รองเท้าแตะ T', price: 100.00 },
          { name: 'กระเป๋าเป้สีฟ้า T', price: 165.00 },
          { name: 'ยาย้อมผม ชานม T', price: 85.00 }
        ]
      }
    ],
    '2026-DEC': [
      {
        title: 'บิลที่ 2 (DEC 2026)',
        items: [
          { name: 'โลชั่นนมหอม T', price: 177.29 },
          { name: 'น้ำหอมนางเงือก S', price: 98.29 },
          { name: 'คอลลาเจน S', price: 193.72 },
          { name: 'น้ำหอมเลิฟลี่ (ขวดเล็ก) S', price: 24.31 },
          { name: 'นาฬิกา คู่ S', price: 68.97 },
          { name: 'ครีมเรยาทอง S', price: 123.95 },
          { name: 'เซรั่มเรยา S', price: 80.00 },
          { name: 'ไฟเบอร์ S', price: 150.00 },
          { name: 'กางเกงยีนส์ T', price: 70.80 },
          { name: 'เซรั่มเรยา T', price: 116.05 },
          { name: 'ยาย้อมผม (ชมพู)', price: 120.00 },
          { name: 'แป้ง', price: 108.00 }
        ]
      },
      {
        title: 'บิลที่ 3 (DEC 2026)',
        items: [
          { name: 'โลชั่นนมหอม T', price: 177.29 },
          { name: 'น้ำหอมนางเงือก S', price: 98.29 },
          { name: 'คอลลาเจน S', price: 193.72 },
          { name: 'น้ำหอมเลิฟลี่ (ขวดเล็ก) S', price: 24.31 },
          { name: 'นาฬิกา คู่ S', price: 68.97 },
          { name: 'ครีมเรยาทอง S', price: 123.95 },
          { name: 'เซรั่มเรยา S', price: 80.00 },
          { name: 'ไฟเบอร์ S', price: 150.00 },
          { name: 'กางเกงยีนส์ T', price: 70.80 },
          { name: 'เซรั่มเรยา T', price: 116.05 },
          { name: 'ยาย้อมผม (ชมพู)', price: 120.00 },
          { name: 'แป้ง', price: 108.00 }
        ]
      }
    ]
  },

  // Tab 5 - Table 1 (A3:E7 expanded to 12 months per year)
  dueTable1: {
    '2026': {
      DEC: { tiktok: 1630.03, shopee: 587.95, loan: 0.00 }
    },
    '2027': {
      JAN: { tiktok: 116.05, shopee: 0.00, loan: 0.00 }
    }
  },

  // Tab 5 - Table 2 (A9:E16 WHA expanded to 12 months per year)
  dueTable2: {
    '2026': {
      DEC: { tiktok: 236.41, shopee: 0.00, loan: 3166.99 }
    },
    '2027': {
      JAN: { tiktok: 0.00, shopee: 0.00, loan: 0.00 },
      FEB: { tiktok: 0.00, shopee: 0.00, loan: 0.00 },
      MAR: { tiktok: 0.00, shopee: 0.00, loan: 0.00 }
    }
  },

  // Tab 5 - Table 3 (G:I WHA items per YYYY-MM)
  dueTable3ByPeriod: {
    '2026-DEC': [
      { id: 101, name: 'รองเท้าสกอร์ T', amount: 236.41, status: 'รอชำระ' },
      { id: 102, name: 'เสื้อฮู้ด T', amount: 92.40, status: 'รอชำระ' }
    ]
  },

  // Tab 5 - Table 4 (K:N Tablet 18 installments, Total M23 = 22566.80)
  tabletInstallments: [
    { no: 1, month: 'APR 2026', amount: 5475.00, paid: false },
    { no: 2, month: 'MAY 2026', amount: 1005.40, paid: false },
    { no: 3, month: 'JUN 2026', amount: 1005.40, paid: false },
    { no: 4, month: 'JUL 2026', amount: 1005.40, paid: false },
    { no: 5, month: 'AUG 2026', amount: 1005.40, paid: false },
    { no: 6, month: 'SEP 2026', amount: 1005.40, paid: false },
    { no: 7, month: 'OCT 2026', amount: 1005.40, paid: false },
    { no: 8, month: 'NOV 2026', amount: 1005.40, paid: false },
    { no: 9, month: 'DEC 2026', amount: 1005.40, paid: false },
    { no: 10, month: 'JAN 2027', amount: 1005.40, paid: false },
    { no: 11, month: 'FEB 2027', amount: 1005.40, paid: false },
    { no: 12, month: 'MAR 2027', amount: 1005.40, paid: false },
    { no: 13, month: 'APR 2027', amount: 1005.40, paid: false },
    { no: 14, month: 'MAY 2027', amount: 1005.40, paid: false },
    { no: 15, month: 'JUN 2027', amount: 1005.40, paid: false },
    { no: 16, month: 'JUL 2027', amount: 1005.40, paid: false },
    { no: 17, month: 'AUG 2027', amount: 1005.40, paid: false },
    { no: 18, month: 'SEP 2027', amount: 1005.40, paid: false }
  ],

  // Tab 6: Work attendance grid (B5:AF10) per YYYY-MM + Rates
  workRates: {
    camera: 20,
    shift: 60,
    ot15: 75,
    ot1: 50,
    ot2: 100,
    ot3: 150
  },
  workByPeriod: {
    '2026-DEC': {
      camera: Array(31).fill(''),
      ot15: Array(31).fill(''),
      shift: Array(31).fill(''),
      ot1: Array(31).fill(''),
      ot2: Array(31).fill(''),
      ot3: Array(31).fill('')
    }
  }
};

let appState = loadState();
let tabletChartInstance = null;

function loadState() {
  try {
    const saved = localStorage.getItem('khonway_finance_app_v1');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load state', e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveState() {
  try {
    localStorage.setItem('khonway_finance_app_v1', JSON.stringify(appState));
    const ind = document.getElementById('save-indicator');
    ind.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4"></i><span>บันทึกแล้ว (${new Date().toLocaleTimeString('th-TH')})</span>`;
    lucide.createIcons();
  } catch (e) {
    console.error('Failed to save state', e);
  }
}

function formatNum(num) {
  const n = parseFloat(num) || 0;
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function populateMonthYearSelectors() {
  const monthIds = ['exp-month', 'slip-month', 'bill-month', 't3-month', 'work-month'];
  const yearIds = ['exp-year', 'slip-year', 'bill-year', 't3-year', 'work-year'];

  monthIds.forEach(id => {
    const el = document.getElementById(id);
    el.innerHTML = MONTHS_LIST.map(m => `<option value="${m}" ${m === 'DEC' ? 'selected' : ''}>${m}</option>`).join('');
  });

  yearIds.forEach(id => {
    const el = document.getElementById(id);
    el.innerHTML = YEARS_LIST.map(y => `<option value="${y}" ${y === '2026' ? 'selected' : ''}>${y}</option>`).join('');
  });
}

// ==================== NAVIGATION ====================
function switchTab(tabKey) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  document.getElementById(`tab-${tabKey}`).classList.remove('hidden');

  document.querySelectorAll('.tab-btn').forEach(btn => {
    if (btn.dataset.tab === tabKey) btn.classList.add('active');
    else btn.classList.remove('active');
  });

  // Refresh data on tab open so formulas are always synced
  if (tabKey === 'months') renderMonthsTab();
  if (tabKey === 'expenses') renderExpensesTab();
  if (tabKey === 'slip') renderSlipTab();
  if (tabKey === 'bills') renderBillsTab();
  if (tabKey === 'due') renderDueTab();
  if (tabKey === 'work') renderWorkTab();
}

// ==================== TAB 1: MONTHS ====================
function renderMonthsTab() {
  const tbody = document.getElementById('months-tbody');
  let total = 0;

  tbody.innerHTML = appState.monthsFixed.map((item, idx) => {
    total += parseFloat(item.amount) || 0;
    return `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-2.5 px-4 text-center font-semibold text-slate-500">${idx + 1}</td>
        <td class="py-2 px-3">
          <input type="text" value="${item.name}" onchange="updateMonthItem(${idx}, 'name', this.value)"
            class="cell-input w-full px-2.5 py-1.5 rounded-lg border border-transparent hover:border-slate-200 font-semibold text-slate-800 bg-transparent">
        </td>
        <td class="py-2 px-3">
          <input type="number" step="0.01" value="${item.amount}" onchange="updateMonthItem(${idx}, 'amount', parseFloat(this.value)||0)"
            class="cell-input w-full px-2.5 py-1.5 rounded-lg border border-transparent hover:border-slate-200 text-right font-semibold text-slate-800 bg-transparent">
        </td>
        <td class="py-2 px-4 text-center">
          <button onclick="deleteMonthItem(${idx})" class="text-slate-400 hover:text-rose-600 p-1 rounded transition" title="ลบรายการ">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');

  document.getElementById('months-total').textContent = formatNum(total);
  lucide.createIcons();
}

function updateMonthItem(idx, field, val) {
  appState.monthsFixed[idx][field] = val;
  saveState();
  renderMonthsTab();
}

function addMonthRow() {
  const nextNo = appState.monthsFixed.length + 1;
  appState.monthsFixed.push({ id: nextNo, name: 'รายการใหม่', amount: 0, note: '' });
  saveState();
  renderMonthsTab();
}

function deleteMonthItem(idx) {
  if (confirm('ต้องการลบรายการนี้ใช่หรือไม่?')) {
    appState.monthsFixed.splice(idx, 1);
    saveState();
    renderMonthsTab();
  }
}

// ==================== TAB 2: รายจ่าย ====================
function renderExpensesTab() {
  const m = document.getElementById('exp-month').value;
  const y = document.getElementById('exp-year').value;
  const periodKey = `${y}-${m}`;

  document.getElementById('exp-banner-period').textContent = `${m} ${y}`;

  // Pull from Tab 5 (Table 2 WHA for y, m)
  const t2Row = (appState.dueTable2[y] && appState.dueTable2[y][m]) ? appState.dueTable2[y][m] : { tiktok: 0, shopee: 0, loan: 0 };
  const lottoVal = appState.lottoByPeriod[periodKey] !== undefined ? appState.lottoByPeriod[periodKey] : 0;

  let fixedSum = 0;
  const rows = [];

  // 1-8 from MONTHS
  appState.monthsFixed.forEach((item, idx) => {
    const amt = parseFloat(item.amount) || 0;
    fixedSum += amt;
    rows.push({
      no: idx + 1,
      name: item.name,
      amount: amt,
      editable: false,
      source: 'สูตร: ดึงจากแท็บ 1. MONTHS'
    });
  });

  // 9. TIKTOK, 10. SHOPEE, 11. LOTTO (Editable), 12. อื่นๆ (สินเชื่อ)
  const startIdx = rows.length;
  rows.push({ no: startIdx + 1, name: 'TIKTOK', amount: t2Row.tiktok || 0, editable: false, source: 'สูตร: ดึงจากแท็บ 5. ยอดต้องชำระ (WHA)' });
  rows.push({ no: startIdx + 2, name: 'SHOPEE', amount: t2Row.shopee || 0, editable: false, source: 'สูตร: ดึงจากแท็บ 5. ยอดต้องชำระ (WHA)' }) ;
  rows.push({ no: startIdx + 3, name: 'LOTTO', amount: lottoVal, editable: true, source: 'แก้ไขยอดชำระได้โดยตรง' });
  rows.push({ no: startIdx + 4, name: 'อื่นๆ', amount: t2Row.loan || 0, editable: false, source: 'สูตร: ดึงจากแท็บ 5. ยอดต้องชำระ (สินเชื่อ WHA)' });
  
  const varSum = (t2Row.tiktok || 0) + (t2Row.shopee || 0) + (parseFloat(lottoVal) || 0) + (t2Row.loan || 0);
  const grandTotal = fixedSum + varSum;

  document.getElementById('exp-fixed-total').textContent = '฿' + formatNum(fixedSum);
  document.getElementById('exp-var-total').textContent = '฿' + formatNum(varSum);
  document.getElementById('exp-grand-total').textContent = '฿' + formatNum(grandTotal);

  const tbody = document.getElementById('expenses-tbody');
  tbody.innerHTML = rows.map(r => `
    <tr class="${r.editable ? 'bg-indigo-50/40' : 'hover:bg-slate-50/70'}">
      <td class="py-3 px-4 text-center font-semibold text-slate-500">${r.no}</td>
      <td class="py-3 px-4 font-semibold text-slate-800">${r.name}</td>
      <td class="py-2.5 px-4 text-right">
        ${r.editable
          ? `<input type="number" step="0.01" value="${r.amount}" onchange="updateLotto('${periodKey}', this.value)"
               class="w-36 px-3 py-1.5 text-right font-bold text-indigo-700 bg-white border-2 border-indigo-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300">`
          : `<span class="font-semibold text-slate-800">${formatNum(r.amount)}</span>`
        }
      </td>
    </tr>
  `).join('');
}

function updateLotto(periodKey, val) {
  appState.lottoByPeriod[periodKey] = parseFloat(val) || 0;
  saveState();
  renderExpensesTab();
}

// ==================== TAB 3: สลิป ====================
function getWorkTotalsForPeriod(periodKey) {
  const grid = appState.workByPeriod[periodKey];
  const rates = appState.workRates;
  if (!grid) {
    return { camera: 0, shift: 0, ot15: 0, ot1: 0, ot2: 0, ot3: 0, counts: { camera: 0, shift: 0, ot15: 0, ot1: 0, ot2: 0, ot3: 0 } };
  }
  const sumArr = arr => (arr || []).reduce((acc, v) => acc + (parseFloat(v) || 0), 0);
  const cCam = sumArr(grid.camera);
  const cShift = sumArr(grid.shift);
  const cOt15 = sumArr(grid.ot15);
  const cOt1 = sumArr(grid.ot1);
  const cOt2 = sumArr(grid.ot2);
  const cOt3 = sumArr(grid.ot3);

  return {
    camera: cCam * (rates.camera || 0),
    shift: cShift * (rates.shift || 0),
    ot15: cOt15 * (rates.ot15 || 0),
    ot1: cOt1 * (rates.ot1 || 0),
    ot2: cOt2 * (rates.ot2 || 0),
    ot3: cOt3 * (rates.ot3 || 0),
    counts: { camera: cCam, shift: cShift, ot15: cOt15, ot1: cOt1, ot2: cOt2, ot3: cOt3 }
  };
}

function renderSlipTab() {
  const m = document.getElementById('slip-month').value;
  const y = document.getElementById('slip-year').value;
  const periodKey = `${y}-${m}`;

  document.getElementById('slip-period-label').textContent = `${m} ${y}`;

  if (!appState.slipBaseByPeriod[periodKey]) {
    appState.slipBaseByPeriod[periodKey] = {
      wage: periodKey === '2026-DEC' ? 11940.00 : 0.00,
      diligence: 0.00,
      bonus: 0.00,
      fund: periodKey === '2026-DEC' ? 1194.00 : 0.00,
      sso: periodKey === '2026-DEC' ? 597.00 : 0.00
    };
  }

  const base = appState.slipBaseByPeriod[periodKey];
  const workCalc = getWorkTotalsForPeriod(periodKey);

  const totalIncome = (base.wage || 0) + (base.diligence || 0) + workCalc.shift + workCalc.camera + workCalc.ot15 + workCalc.ot1 + workCalc.ot2 + workCalc.ot3 + (base.bonus || 0);
  const totalDeduct = (base.fund || 0) + (base.sso || 0);
  const netPay = totalIncome - totalDeduct;

  document.getElementById('slip-total-income').textContent = '฿' + formatNum(totalIncome);
  document.getElementById('slip-total-deduct').textContent = '-฿' + formatNum(totalDeduct);
  document.getElementById('slip-net-pay').textContent = '฿' + formatNum(netPay);

  const slipRows = [
    { label: 'ค่าแรง', key: 'wage', val: base.wage, editable: false, note: 'ฐานเงินเดือน / ค่าแรงประจำเดือน (แก้ไขได้)' },
    { label: 'เบี้ยขยัน', key: 'diligence', val: base.diligence, editable: false, note: 'กรอกยอดเบี้ยขยันประจำเดือน' },
    { label: 'ค่ากะ', val: workCalc.shift, editable: false, note: `สูตร: รวมตารางทำงาน (${workCalc.counts.shift} วัน × ${appState.workRates.shift} บ.)` },
    { label: 'ค่ากล้อง', val: workCalc.camera, editable: false, note: `สูตร: รวมตารางทำงาน (${workCalc.counts.camera} วัน × ${appState.workRates.camera} บ.)` },
    { label: 'OT 1.5', val: workCalc.ot15, editable: false, note: `สูตร: รวมตารางทำงาน (${workCalc.counts.ot15} ชม. × ${appState.workRates.ot15} บ.)` },
    { label: 'OT 1', val: workCalc.ot1, editable: false, note: `สูตร: รวมตารางทำงาน (${workCalc.counts.ot1} ชม. × ${appState.workRates.ot1} บ.)` },
    { label: 'OT 2', val: workCalc.ot2, editable: false, note: `สูตร: รวมตารางทำงาน (${workCalc.counts.ot2} ชม. × ${appState.workRates.ot2} บ.)` },
    { label: 'OT 3', val: workCalc.ot3, editable: false, note: `สูตร: รวมตารางทำงาน (${workCalc.counts.ot3} ชม. × ${appState.workRates.ot3} บ.)` },
    { label: 'BONUS', key: 'bonus', val: base.bonus, editable: true, note: 'โบนัสพิเศษ (ถ้ามี)' },
    { label: 'กองทุน (รายการหัก)', key: 'fund', val: base.fund, editable: false, isDeduct: true, note: 'หักเงินกองทุนสำรองเลี้ยงชีพ' },
    { label: 'ประกันสังคม (รายการหัก)', key: 'sso', val: base.sso, editable: false, isDeduct: true, note: 'หักประกันสังคมประจำเดือน' },
  ];

  const tbody = document.getElementById('slip-tbody');
  tbody.innerHTML = slipRows.map(r => {
    if (r.isSummary) {
      return `
        <tr class="bg-indigo-50/70 font-bold text-slate-900 border-t-2 border-indigo-200">
          <td class="py-3.5 px-4">${r.label}</td>
          <td class="py-3.5 px-4 text-right text-indigo-700 text-base">${formatNum(r.val)}</td>
          <td class="py-3.5 px-4 text-xs text-indigo-600">${r.note}</td>
        </tr>
      `;
    }
    return `
      <tr class="hover:bg-slate-50/80">
        <td class="py-2.5 px-4 font-semibold ${r.isDeduct ? 'text-rose-600' : 'text-slate-800'}">${r.label}</td>
        <td class="py-2 px-4 text-right">
        ${r.editable
            ? `<input type="number" step="0.01" value="${r.val || ''}" placeholder="0.00" onchange="updateSlipBase('${periodKey}', '${r.key}', this.value)"
                 class="w-36 px-2.5 py-1 text-right font-semibold border border-slate-200 rounded-lg focus:border-indigo-500 focus:outline-none ${r.isDeduct ? 'text-rose-600' : 'text-slate-800'}">`
            : `<span class="font-semibold text-slate-800">${formatNum(r.val)}</span>`
          }
        </td>
      </tr>
    `;
  }).join('');
}

function updateSlipBase(periodKey, key, val) {
  appState.slipBaseByPeriod[periodKey][key] = parseFloat(val) || 0;
  saveState();
  renderSlipTab();
}

// ==================== TAB 4: บิล ====================
function renderBillsTab() {
  const m = document.getElementById('bill-month').value;
  const y = document.getElementById('bill-year').value;
  const periodKey = `${y}-${m}`;

  // Render saved period pills
  const savedKeys = Object.keys(appState.billsByPeriod).filter(k => appState.billsByPeriod[k] && appState.billsByPeriod[k].length > 0);
  document.getElementById('bill-saved-pills').innerHTML = savedKeys.map(k => {
    const [py, pm] = k.split('-');
    const active = k === periodKey;
    return `<button onclick="selectBillPeriod('${py}', '${pm}')" class="text-xs px-2.5 py-1 rounded-full font-semibold transition ${active ? 'bg-indigo-600 text-white' : 'bg-slate-200/80 text-slate-700 hover:bg-slate-300'}">${pm} ${py}</button>`;
  }).join('');

  // If month has no saved bills yet, initialize with 1 blank bill template (without deleting past months!)
  if (!appState.billsByPeriod[periodKey]) {
    appState.billsByPeriod[periodKey] = [
      {
        title: `บิลที่ 1 (${m} ${y})`,
        items: [
          { name: '', price: 0 },
          { name: '', price: 0 },
          { name: '', price: 0 }
        ]
      }
    ];
    saveState();
  }

  const bills = appState.billsByPeriod[periodKey];
  const container = document.getElementById('bills-container');

  container.innerHTML = bills.map((bill, bIdx) => {
    const billSum = bill.items.reduce((s, it) => s + (parseFloat(it.price) || 0), 0);
    return `
      <div id="bill-card-${periodKey}-${bIdx}" class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div class="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
          <input type="text" value="${bill.title}" onchange="updateBillTitle('${periodKey}', ${bIdx}, this.value)"
            class="font-display font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-500 focus:outline-none text-sm w-full">
          <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-700 shrink-0">${m} ${y}</span>
        </div>
        <div class="p-3 flex-1 overflow-x-auto">
          <table class="w-full text-xs">
            <thead>
              <tr class="text-slate-400 border-b border-slate-100">
                <th class="py-2 px-2 text-left">รายการ</th>
                <th class="py-2 px-2 text-right w-24">ต้องชำระ (บาท)</th>
                <th class="py-2 px-1 w-7"></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${bill.items.map((it, iIdx) => `
                <tr>
                  <td class="py-1.5 px-1">
                    <input type="text" value="${it.name}" placeholder="ชื่อสินค้า/รายการ..." onchange="updateBillItem('${periodKey}', ${bIdx}, ${iIdx}, 'name', this.value)"
                      class="w-full px-2 py-1 rounded border border-transparent hover:border-slate-200 focus:border-indigo-400 focus:outline-none text-slate-700">
                  </td>
                  <td class="py-1.5 px-1">
                    <input type="number" step="0.01" value="${it.price || ''}" placeholder="0.00" onchange="updateBillItem('${periodKey}', ${bIdx}, ${iIdx}, 'price', parseFloat(this.value)||0)"
                      class="w-full px-2 py-1 rounded border border-transparent hover:border-slate-200 focus:border-indigo-400 focus:outline-none text-right font-semibold text-slate-800">
                  </td>
                  <td class="py-1.5 px-1 text-center">
                    <button onclick="removeBillItem('${periodKey}', ${bIdx}, ${iIdx})" class="text-slate-300 hover:text-rose-500"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <button onclick="addBillItem('${periodKey}', ${bIdx})" class="mt-2 w-full py-1.5 text-xs text-indigo-600 hover:bg-indigo-50 rounded-lg font-medium border border-dashed border-indigo-200 transition">
            + เพิ่มรายการสินค้า
          </button>
        </div>
        <div class="p-3.5 bg-indigo-50/70 border-t border-indigo-100 flex items-center justify-between font-bold text-sm">
          <span class="text-slate-700">ทั้งหมด (${m} ${y})</span>
          <span class="text-indigo-700 text-base">฿${formatNum(billSum)}</span>
        </div>
        <div class="mt-3 pt-3 border-t border-slate-200 flex flex-col items-center">
          <img src="qry.jpeg" alt="QR Code ชำระเงิน" class="w-28 h-28 object-contain rounded-lg" />
          <span class="text-xs text-slate-500 mt-1">สแกนเพื่อชำระเงิน</span>
        </div>
        <div class="px-3 pb-3 flex justify-end no-export">
          <button
            type="button"
            onclick="downloadBillImage('bill-card-${periodKey}-${bIdx}', 'บิล-${bIdx + 1}-${periodKey}.png')"
            class="px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Download 
          </button>
        </div>
      </div>
    `;
  }).join('');

  lucide.createIcons();
}

function selectBillPeriod(y, m) {
  document.getElementById('bill-year').value = y;
  document.getElementById('bill-month').value = m;
  renderBillsTab();
}

function addNewBillCard() {
  const m = document.getElementById('bill-month').value;
  const y = document.getElementById('bill-year').value;
  const periodKey = `${y}-${m}`;
  const nextNum = appState.billsByPeriod[periodKey].length + 1;
  appState.billsByPeriod[periodKey].push({
    title: `บิลที่ ${nextNum} (${m} ${y})`,
    items: [{ name: '', price: 0 }, { name: '', price: 0 }]
  });
  saveState();
  renderBillsTab();
}

function updateBillTitle(periodKey, bIdx, val) {
  appState.billsByPeriod[periodKey][bIdx].title = val;
  saveState();
}

function updateBillItem(periodKey, bIdx, iIdx, field, val) {
  appState.billsByPeriod[periodKey][bIdx].items[iIdx][field] = val;
  saveState();
  renderBillsTab();
}

function addBillItem(periodKey, bIdx) {
  appState.billsByPeriod[periodKey][bIdx].items.push({ name: '', price: 0 });
  saveState();
  renderBillsTab();
}

function removeBillItem(periodKey, bIdx, iIdx) {
  appState.billsByPeriod[periodKey][bIdx].items.splice(iIdx, 1);
  saveState();
  renderBillsTab();
}

async function downloadBillImage(elementId, fileName = 'bill.png') {
  const cardEl = document.getElementById(elementId);
  if (!cardEl || typeof html2canvas === 'undefined') return;

  const hiddenEls = cardEl.querySelectorAll('.no-export');
  hiddenEls.forEach(el => {
    el.dataset.prevDisplay = el.style.display;
    el.style.display = 'none';
  });
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  try {
    const canvas = await html2canvas(cardEl, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      onclone: (clonedDoc) => {
        clonedDoc.querySelectorAll('input, textarea').forEach((inp) => {
          const span = clonedDoc.createElement('span');
          span.textContent = inp.value || '';
          span.className = inp.className;
          inp.replaceWith(span);
        });
      }
    });

    const link = document.createElement('a');
    link.download = fileName;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } finally {
    hiddenEls.forEach(el => {
      el.style.display = el.dataset.prevDisplay || '';
    });
  }
}

// ==================== TAB 5: ยอดต้องชำระ ====================
function renderDueTab() {
  renderDueTable1And2();
  renderT3();
  renderT4();
}

function renderDueTable1And2() {
  // Table 1
  const y1 = document.getElementById('t1-year').value;
  document.getElementById('t1-year-lbl').textContent = y1;
  document.getElementById('t1-foot-year').textContent = y1;
  if (!appState.dueTable1[y1]) appState.dueTable1[y1] = {};

  let t1Tik = 0, t1Shop = 0, t1Loan = 0;
  document.getElementById('t1-tbody').innerHTML = MONTHS_LIST.map(m => {
    const row = appState.dueTable1[y1][m] || { tiktok: 0, shopee: 0, loan: 0 };
    const rowSum = (row.tiktok || 0) + (row.shopee || 0) + (row.loan || 0);
    t1Tik += row.tiktok || 0;
    t1Shop += row.shopee || 0;
    t1Loan += row.loan || 0;
    return `
      <tr class="hover:bg-slate-50">
        <td class="py-1.5 px-3 font-semibold text-slate-700 text-xs">${m} ${y1}</td>
        <td class="py-1 px-2"><input type="number" step="0.01" value="${row.tiktok || ''}" placeholder="0.00" onchange="updateDueGrid('dueTable1', '${y1}', '${m}', 'tiktok', this.value)" class="w-full text-right text-xs px-1.5 py-1 rounded border border-transparent hover:border-slate-200 focus:border-indigo-500 focus:outline-none"></td>
        <td class="py-1 px-2"><input type="number" step="0.01" value="${row.shopee || ''}" placeholder="0.00" onchange="updateDueGrid('dueTable1', '${y1}', '${m}', 'shopee', this.value)" class="w-full text-right text-xs px-1.5 py-1 rounded border border-transparent hover:border-slate-200 focus:border-indigo-500 focus:outline-none"></td>
        <td class="py-1 px-2"><input type="number" step="0.01" value="${row.loan || ''}" placeholder="0.00" onchange="updateDueGrid('dueTable1', '${y1}', '${m}', 'loan', this.value)" class="w-full text-right text-xs px-1.5 py-1 rounded border border-transparent hover:border-slate-200 focus:border-indigo-500 focus:outline-none"></td>
        <td class="py-1.5 px-3 text-right font-bold text-indigo-700 bg-indigo-50/30 text-xs">${formatNum(rowSum)}</td>
      </tr>
    `;
  }).join('');

  document.getElementById('t1-tot-tiktok').textContent = formatNum(t1Tik);
  document.getElementById('t1-tot-shopee').textContent = formatNum(t1Shop);
  document.getElementById('t1-tot-loan').textContent = formatNum(t1Loan);
  document.getElementById('t1-tot-all').textContent = formatNum(t1Tik + t1Shop + t1Loan);

  // Table 2 (WHA)
  const y2 = document.getElementById('t2-year').value;
  document.getElementById('t2-year-lbl').textContent = y2;
  document.getElementById('t2-foot-year').textContent = y2;
  if (!appState.dueTable2[y2]) appState.dueTable2[y2] = {};

  let t2Tik = 0, t2Shop = 0, t2Loan = 0;
  document.getElementById('t2-tbody').innerHTML = MONTHS_LIST.map(m => {
    const row = appState.dueTable2[y2][m] || { tiktok: 0, shopee: 0, loan: 0 };
    const rowSum = (row.tiktok || 0) + (row.shopee || 0) + (row.loan || 0);
    t2Tik += row.tiktok || 0;
    t2Shop += row.shopee || 0;
    t2Loan += row.loan || 0;
    return `
      <tr class="hover:bg-slate-50">
        <td class="py-1.5 px-3 font-semibold text-slate-700 text-xs">${m} ${y2}</td>
        <td class="py-1 px-2"><input type="number" step="0.01" value="${row.tiktok || ''}" placeholder="0.00" onchange="updateDueGrid('dueTable2', '${y2}', '${m}', 'tiktok', this.value)" class="w-full text-right text-xs px-1.5 py-1 rounded border border-transparent hover:border-slate-200 focus:border-violet-500 focus:outline-none"></td>
        <td class="py-1 px-2"><input type="number" step="0.01" value="${row.shopee || ''}" placeholder="0.00" onchange="updateDueGrid('dueTable2', '${y2}', '${m}', 'shopee', this.value)" class="w-full text-right text-xs px-1.5 py-1 rounded border border-transparent hover:border-slate-200 focus:border-violet-500 focus:outline-none"></td>
        <td class="py-1 px-2"><input type="number" step="0.01" value="${row.loan || ''}" placeholder="0.00" onchange="updateDueGrid('dueTable2', '${y2}', '${m}', 'loan', this.value)" class="w-full text-right text-xs px-1.5 py-1 rounded border border-transparent hover:border-slate-200 focus:border-violet-500 focus:outline-none"></td>
        <td class="py-1.5 px-3 text-right font-bold text-violet-700 bg-violet-50/30 text-xs">${formatNum(rowSum)}</td>
      </tr>
    `;
  }).join('');

  document.getElementById('t2-tot-tiktok').textContent = formatNum(t2Tik);
  document.getElementById('t2-tot-shopee').textContent = formatNum(t2Shop);
  document.getElementById('t2-tot-loan').textContent = formatNum(t2Loan);
  document.getElementById('t2-tot-all').textContent = formatNum(t2Tik + t2Shop + t2Loan);
}

function updateDueGrid(tableKey, year, month, field, val) {
  if (!appState[tableKey][year]) appState[tableKey][year] = {};
  if (!appState[tableKey][year][month]) appState[tableKey][year][month] = { tiktok: 0, shopee: 0, loan: 0 };
  appState[tableKey][year][month][field] = parseFloat(val) || 0;
  saveState();
  renderDueTable1And2();
}

// Table 3 (G:I)
function renderT3() {
  const m = document.getElementById('t3-month').value;
  const y = document.getElementById('t3-year').value;
  const filter = document.getElementById('t3-filter').value;
  const periodKey = `${y}-${m}`;

  document.getElementById('t3-period-lbl').textContent = `${m} ${y}`;

  if (!appState.dueTable3ByPeriod[periodKey]) {
    appState.dueTable3ByPeriod[periodKey] = [];
  }

  const items = appState.dueTable3ByPeriod[periodKey];
  const filtered = filter === 'ALL' ? items : items.filter(it => it.status === filter);

  let totalAll = 0;
  let totalUnpaid = 0;
  items.forEach(it => {
    const amt = parseFloat(it.amount) || 0;
    totalAll += amt;
    if (it.status === 'รอชำระ') totalUnpaid += amt;
  });

  const tbody = document.getElementById('t3-tbody');
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" class="py-8 text-center text-xs text-slate-400">ไม่มีรายการในเดือน ${m} ${y} (กด "+ เพิ่มรายการ" ด้านบนได้เลย)</td></tr>`;
  } else {
    tbody.innerHTML = filtered.map(it => {
      const isPaid = it.status === 'ชำระแล้ว';
      return `
        <tr class="hover:bg-slate-50">
          <td class="py-2 px-3">
            <input type="text" value="${it.name}" placeholder="ชื่อรายการ..." onchange="updateT3Item('${periodKey}', ${it.id}, 'name', this.value)"
              class="w-full text-xs font-medium text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-amber-500 focus:outline-none">
          </td>
          <td class="py-2 px-2">
            <input type="number" step="0.01" value="${it.amount || ''}" placeholder="0.00" onchange="updateT3Item('${periodKey}', ${it.id}, 'amount', parseFloat(this.value)||0)"
              class="w-full text-right text-xs font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-amber-500 focus:outline-none">
          </td>
          <td class="py-2 px-2 text-center">
            <!-- Toggle Button รอชำระ / ชำระแล้ว -->
            <button onclick="toggleT3Status('${periodKey}', ${it.id})"
              class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition shadow-sm ${isPaid ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' : 'bg-rose-100 text-rose-700 hover:bg-rose-200'}">
              <span class="w-2 h-2 rounded-full ${isPaid ? 'bg-emerald-500' : 'bg-rose-500'}"></span>
              ${it.status}
            </button>
          </td>
          <td class="py-2 px-2 text-center">
            <button onclick="deleteT3Item('${periodKey}', ${it.id})" class="text-slate-300 hover:text-rose-500"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
          </td>
        </tr>
      `;
    }).join('');
  }

  document.getElementById('t3-total').textContent = formatNum(totalAll);
  document.getElementById('t3-unpaid-summary').textContent = `รอชำระ: ${formatNum(totalUnpaid)}`;
  lucide.createIcons();
}

function addT3Item() {
  const m = document.getElementById('t3-month').value;
  const y = document.getElementById('t3-year').value;
  const periodKey = `${y}-${m}`;
  if (!appState.dueTable3ByPeriod[periodKey]) appState.dueTable3ByPeriod[periodKey] = [];
  appState.dueTable3ByPeriod[periodKey].push({
    id: Date.now(),
    name: 'รายการใหม่',
    amount: 0,
    status: 'รอชำระ'
  });
  saveState();
  renderT3();
}

function updateT3Item(periodKey, id, field, val) {
  const item = appState.dueTable3ByPeriod[periodKey].find(x => x.id === id);
  if (item) {
    item[field] = val;
    saveState();
    renderT3();
  }
}

function toggleT3Status(periodKey, id) {
  const item = appState.dueTable3ByPeriod[periodKey].find(x => x.id === id);
  if (item) {
    item.status = item.status === 'รอชำระ' ? 'ชำระแล้ว' : 'รอชำระ';
    saveState();
    renderT3();
  }
}

function deleteT3Item(periodKey, id) {
  appState.dueTable3ByPeriod[periodKey] = appState.dueTable3ByPeriod[periodKey].filter(x => x.id !== id);
  saveState();
  renderT3();
}

// Table 4 (K:N Tablet + Pie Chart)
function renderT4() {
  let totalM23 = 0;
  let paidAmount = 0;
  let paidCount = 0;

  const tbody = document.getElementById('t4-tbody');
  tbody.innerHTML = appState.tabletInstallments.map((inst, idx) => {
    const amt = parseFloat(inst.amount) || 0;
    totalM23 += amt;
    if (inst.paid) {
      paidAmount += amt;
      paidCount++;
    }
    return `
      <tr class="${inst.paid ? 'bg-emerald-50/60' : 'hover:bg-slate-50'} transition">
        <td class="py-2 px-3 text-center font-bold text-slate-600 text-xs">${inst.no}</td>
        <td class="py-2 px-3 font-semibold text-slate-700 text-xs">${inst.month}</td>
        <td class="py-2 px-3 text-right font-semibold ${inst.paid ? 'line-through text-slate-400' : 'text-slate-800'} text-xs">${formatNum(amt)}</td>
        <td class="py-2 px-3 text-center">
          <label class="inline-flex items-center justify-center cursor-pointer">
            <input type="checkbox" ${inst.paid ? 'checked' : ''} onchange="toggleTabletPaid(${idx})"
              class="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer">
          </label>
        </td>
      </tr>
    `;
  }).join('');

  const remaining = Math.max(0, totalM23 - paidAmount);

  document.getElementById('t4-m23-total').textContent = '฿' + formatNum(totalM23);
  document.getElementById('t4-paid-count').textContent = `${paidCount}/${appState.tabletInstallments.length} งวด`;
  document.getElementById('t4-card-total').textContent = '฿' + formatNum(totalM23);
  document.getElementById('t4-card-paid').textContent = '฿' + formatNum(paidAmount);
  document.getElementById('t4-card-remain').textContent = '฿' + formatNum(remaining);

  updateTabletChart(paidAmount, remaining);
}

function toggleTabletPaid(idx) {
  appState.tabletInstallments[idx].paid = !appState.tabletInstallments[idx].paid;
  saveState();
  renderT4();
}

function updateTabletChart(paid, remaining) {
  const ctx = document.getElementById('tabletPieChart').getContext('2d');
  if (tabletChartInstance) {
    tabletChartInstance.destroy();
  }
  tabletChartInstance = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['ชำระแล้ว (บาท)', 'ยอดคงเหลือ (บาท)'],
      datasets: [{
        data: [paid, remaining],
        backgroundColor: ['#10b981', '#f43f5e'],
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { font: { family: 'Sarabun', size: 11 }, boxWidth: 12 }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return ` ${context.label}: ฿${formatNum(context.parsed)}`;
            }
          }
        }
      }
    }
  });
}

// ==================== TAB 6: ตารางมาทำงาน ====================
function getCycleColumns(yearStr, monthStr) {
  const y = parseInt(yearStr);
  const mIdx = MONTHS_LIST.indexOf(monthStr); // 0 = JAN
  const prevMIdx = mIdx === 0 ? 11 : mIdx - 1;
  const prevY = mIdx === 0 ? y - 1 : y;
  const daysInPrevMonth = new Date(prevY, prevMIdx + 1, 0).getDate();

  const cols = [];
  // 21 to end of previous month
  for (let d = 21; d <= daysInPrevMonth; d++) {
    const dt = new Date(prevY, prevMIdx, d);
    const dow = dt.getDay();
    cols.push({
      dayNum: d,
      dayName: THAI_DAYS[dow],
      isSunday: dow === 0,
      zone: 'prev' // วันที่ 21-สิ้นเดือน (เดือนก่อน)
    });
  }
  // 1 to 20 of selected month
  for (let d = 1; d <= 20; d++) {
    const dt = new Date(y, mIdx, d);
    const dow = dt.getDay();
    cols.push({
      dayNum: d,
      dayName: THAI_DAYS[dow],
      isSunday: dow === 0,
      zone: 'curr' // วันที่ 1-20 (เดือนที่เลือก)
    });
  }
  return cols;
}

function renderWorkTab() {
  const m = document.getElementById('work-month').value;
  const y = document.getElementById('work-year').value;
  const periodKey = `${y}-${m}`;

  // Update rate inputs
  document.getElementById('rate-camera').value = appState.workRates.camera;
  document.getElementById('rate-shift').value = appState.workRates.shift;
  document.getElementById('rate-ot15').value = appState.workRates.ot15;
  document.getElementById('rate-ot1').value = appState.workRates.ot1;
  document.getElementById('rate-ot2').value = appState.workRates.ot2;
  document.getElementById('rate-ot3').value = appState.workRates.ot3;

  const cols = getCycleColumns(y, m);

  // Initialize blank grid for new month/year without deleting old saved months
  if (!appState.workByPeriod[periodKey]) {
    appState.workByPeriod[periodKey] = {
      camera: Array(cols.length).fill(''),
      ot15: Array(cols.length).fill(''),
      shift: Array(cols.length).fill(''),
      ot1: Array(cols.length).fill(''),
      ot2: Array(cols.length).fill(''),
      ot3: Array(cols.length).fill('')
    };
    saveState();
  }

  // Render history pills
  const savedKeys = Object.keys(appState.workByPeriod);
  document.getElementById('work-saved-pills').innerHTML = savedKeys.map(k => {
    const [wy, wm] = k.split('-');
    const active = k === periodKey;
    return `<button onclick="selectWorkPeriod('${wy}', '${wm}')" class="text-xs px-2.5 py-1 rounded-full font-semibold transition ${active ? 'bg-indigo-600 text-white' : 'bg-slate-200/80 text-slate-700 hover:bg-slate-300'}">${wm} ${wy}</button>`;
  }).join('');

  const grid = appState.workByPeriod[periodKey];
  // Ensure array length matches cols.length
  ['camera', 'ot15', 'shift', 'ot1', 'ot2', 'ot3'].forEach(rk => {
    if (!grid[rk] || grid[rk].length !== cols.length) {
      const old = grid[rk] || [];
      grid[rk] = Array.from({ length: cols.length }, (_, i) => old[i] !== undefined ? old[i] : '');
    }
  });

  // Build Thead
  const thead = document.getElementById('work-thead');
  thead.innerHTML = `
    <tr class="bg-slate-100 text-slate-600 border-b border-slate-200">
      <th class="py-2 px-3 text-left sticky left-0 bg-slate-100 z-10 min-w-[110px] border-r border-slate-200 font-display">${m} ${y}</th>
      ${cols.map(c => `
        <th class="py-1.5 px-1 text-center min-w-[34px] border-r border-slate-200/70 ${c.isSunday ? 'bg-rose-100 text-rose-700' : (c.zone === 'prev' ? 'bg-amber-50 text-amber-800' : 'bg-sky-50 text-sky-800')}">
          ${c.dayName}
        </th>
      `).join('')}
      <th class="py-2 px-3 text-center sticky right-0 bg-indigo-100 text-indigo-800 z-10 min-w-[65px] border-l border-slate-200 font-display">รวม</th>
    </tr>
    <tr class="bg-white text-slate-700 border-b-2 border-slate-300 font-bold">
      <th class="py-1.5 px-3 text-left sticky left-0 bg-white z-10 border-r border-slate-200">วันที่</th>
      ${cols.map(c => `
        <th class="py-1.5 px-1 text-center border-r border-slate-200/70 ${c.isSunday ? 'bg-rose-500 text-white' : (c.zone === 'prev' ? 'bg-amber-100/70 text-amber-900' : 'bg-sky-100/70 text-sky-900')}">
          ${c.dayNum}
        </th>
      `).join('')}
      <th class="py-1.5 px-3 text-center sticky right-0 bg-indigo-50 text-indigo-700 z-10 border-l border-slate-200">หน่วย</th>
    </tr>
  `;

  // Rows B5:AF10
  const rowDefs = [
    { key: 'camera', label: 'ค่ากล้อง' },
    { key: 'ot15', label: 'OT 1.5' },
    { key: 'shift', label: 'ค่ากะ' },
    { key: 'ot1', label: 'OT 1' },
    { key: 'ot2', label: 'OT 2' },
    { key: 'ot3', label: 'OT 3' }
  ];

  const tbody = document.getElementById('work-tbody');
  tbody.innerHTML = rowDefs.map(r => {
    const arr = grid[r.key];
    const rowSum = arr.reduce((s, v) => s + (parseFloat(v) || 0), 0);
    return `
      <tr class="hover:bg-slate-50/70">
        <td class="py-2 px-3 font-bold text-slate-800 sticky left-0 bg-white z-10 border-r border-slate-200">${r.label}</td>
        ${cols.map((c, idx) => `
          <td class="p-0 border-r border-slate-200/70 ${c.isSunday ? 'bg-rose-50/60' : ''}">
            <input type="text" inputmode="decimal" value="${arr[idx]}" oninput=this.value=this.value.replace(/[^0-9]/g, ").replace(/(\..*)\./g, '$1')" onchange="updateWorkCell('${periodKey}', '${r.key}', ${idx}, this.value)"
              class="cell-input w-full h-8 text-center font-semibold text-slate-800 bg-transparent">
          </td>
        `).join('')}
        <td id="work-sum-${r.key}" class="py-2 px-3 text-center font-bold text-indigo-700 sticky right-0 bg-indigo-50/90 z-10 border-l border-slate-200">
          ${rowSum}
        </td>
      </tr>
    `;
  }).join('');
}

function selectWorkPeriod(y, m) {
  document.getElementById('work-year').value = y;
  document.getElementById('work-month').value = m;
  renderWorkTab();
}

function updateWorkCell(periodKey, rowKey, colIdx, val) {
  const cleaned = val.trim();
  appState.workByPeriod[periodKey][rowKey][colIdx] = cleaned;
  saveState();

  // Update row total live
  const rowSum = appState.workByPeriod[periodKey][rowKey].reduce((s, v) => s + (parseFloat(v) || 0), 0);
  document.getElementById(`work-sum-${rowKey}`).textContent = rowSum;
}

function updateWorkRate(rateKey, val) {
  appState.workRates[rateKey] = parseFloat(val) || 0;
  saveState();
}

// ==================== BACKUP & RESET ====================
function exportBackup() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
  const dlAnchor = document.createElement('a');
  dlAnchor.setAttribute("href", dataStr);
  dlAnchor.setAttribute("download", `backup_khonway_${new Date().toISOString().slice(0,10)}.json`);
  document.body.appendChild(dlAnchor);
  dlAnchor.click();
  dlAnchor.remove();
}

function resetAllData() {
  if (confirm('คุณต้องการรีเซ็ตข้อมูลทั้งหมดกลับเป็นค่าเริ่มต้นจากไฟล์ "คนวย" ใช่หรือไม่?')) {
    appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    saveState();
    location.reload();
  }
}

// ==================== INIT ====================
window.addEventListener('DOMContentLoaded', () => {
  populateMonthYearSelectors();
  renderMonthsTab();
  lucide.createIcons();
});
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (!sidebar) return;

  const isClosed = sidebar.classList.contains('-translate-x-full');

  if (isClosed) {
    sidebar.classList.remove('-translate-x-full');
    sidebar.classList.add('translate-x-0');
    if (backdrop) backdrop.classList.remove('hidden');
  } else {
    sidebar.classList.add('-translate-x-full');
    sidebar.classList.remove('translate-x-0');
    if (backdrop) backdrop.classList.add('hidden');
  }
}


