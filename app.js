const darkModeToggle = document.getElementById("darkModeToggle");

if (darkModeToggle) {
  darkModeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("stagepass-theme", next);
    darkModeToggle.textContent = next === "dark" ? "Light" : "Dark";
  });
  // Init theme
  const saved = localStorage.getItem("stagepass-theme");
  if (saved) {
    document.documentElement.setAttribute("data-theme", saved);
    darkModeToggle.textContent = saved === "dark" ? "Light" : "Dark";
  } else {
    darkModeToggle.textContent = "Dark";
  }
}
const ticketSearch = document.getElementById("ticketSearch");
const ticketFilter = document.getElementById("ticketFilter");
const eventSearch = document.getElementById("eventSearch");
const panelFilterButtons = document.querySelectorAll("[data-panel-filter]");
const eventCountText = document.getElementById("eventCountText");
const jumpButtons = document.querySelectorAll("[data-jump]");

let ticketSearchValue = "";
let ticketFilterValue = "all";
let eventSearchValue = "";
let panelFilterValue = "all";

if (ticketSearch) ticketSearch.addEventListener("input", e => {
  ticketSearchValue = e.target.value.toLowerCase();
  renderTickets();
});
if (ticketFilter) ticketFilter.addEventListener("change", e => {
  ticketFilterValue = e.target.value;
  renderTickets();
});
if (eventSearch) eventSearch.addEventListener("input", e => {
  eventSearchValue = e.target.value.toLowerCase();
  renderEvents();
});
panelFilterButtons.forEach(button => button.addEventListener("click", () => {
  panelFilterValue = button.dataset.panelFilter;
  panelFilterButtons.forEach(item => item.classList.toggle("active", item === button));
  renderEvents();
}));
jumpButtons.forEach(button => button.addEventListener("click", () => showScreen(button.dataset.jump)));
const STORAGE_KEY = "stagepass-live-v1";
const PIN_KEY = "stagepass-admin-pin";
let ADMIN_PIN = localStorage.getItem(PIN_KEY) || "123456";
const changePinForm = document.getElementById("changePinForm");
if (changePinForm) changePinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const oldPin = document.getElementById("oldPin").value.trim();
  const newPin = document.getElementById("newPin").value.trim();
  if (oldPin !== ADMIN_PIN) {
    showToast("PIN lama salah!", "error");
    return;
  }
  if (!/^[0-9]{4,}$/.test(newPin)) {
    showToast("PIN baru minimal 4 digit angka!", "error");
    return;
  }
  localStorage.setItem(PIN_KEY, newPin);
  ADMIN_PIN = newPin;
  showToast("PIN admin berhasil diubah!", "success");
  changePinForm.reset();
});
const ROWS = ["A", "B", "C", "D", "E", "F", "G"];
const SEATS_PER_ROW = 10;

const defaultEvents = [
  {
    id: "show-senja-24",
    name: "Konser Senja Jakarta",
    venue: "Istora Senayan",
    date: "2026-07-24",
    time: "19:00",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80",
    panels: [
      { id: "vip", name: "VIP", price: 950000, rows: ["A", "B"], color: "gold" },
      { id: "premium", name: "Premium", price: 650000, rows: ["C", "D", "E"], color: "teal" },
      { id: "regular", name: "Regular", price: 350000, rows: ["F", "G"], color: "red" },
    ],
    blockedSeats: ["A03", "A04", "C02", "D07", "F05", "G01"],
  },
  {
    id: "show-neon-25",
    name: "Neon Waves Festival",
    venue: "JIExpo Kemayoran",
    date: "2026-08-08",
    time: "20:00",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=80",
    panels: [
      { id: "diamond", name: "Diamond", price: 1200000, rows: ["A", "B"], color: "gold" },
      { id: "festival", name: "Festival", price: 575000, rows: ["C", "D", "E"], color: "teal" },
      { id: "tribune", name: "Tribune", price: 300000, rows: ["F", "G"], color: "red" },
    ],
    blockedSeats: ["B08", "C06", "E04", "F09"],
  },
];

const state = loadState();
let adminAuthed = sessionStorage.getItem("stagepass-admin") === "yes";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const tabs = document.querySelectorAll(".tab");
const screens = document.querySelectorAll(".screen");
const eventList = document.querySelector("#eventList");
const bookingEventTitle = document.querySelector("#bookingEventTitle");
const bookingEventMeta = document.querySelector("#bookingEventMeta");
const backToEvents = document.querySelector("#backToEvents");
const ticketType = document.querySelector("#ticketType");
const totalPrice = document.querySelector("#totalPrice");
const bookingForm = document.querySelector("#bookingForm");
const seatMap = document.querySelector("#seatMap");
const selectedSeatsText = document.querySelector("#selectedSeatsText");
const bookButton = document.querySelector("#bookButton");
const ticketList = document.querySelector("#ticketList");
const ticketTitle = document.querySelector("#ticketTitle");
const soldCount = document.querySelector("#soldCount");
const revenueCount = document.querySelector("#revenueCount");
const heroVenue = document.querySelector("#heroVenue");
const heroTitle = document.querySelector("#heroTitle");
const seedDemo = document.querySelector("#seedDemo");
const resetDemo = document.querySelector("#resetDemo");
const cameraToggle = document.querySelector("#cameraToggle");
const cameraPreview = document.querySelector("#cameraPreview");
const cameraHint = document.querySelector("#cameraHint");
const manualScanForm = document.querySelector("#manualScanForm");
const manualCode = document.querySelector("#manualCode");
const scanResult = document.querySelector("#scanResult");
const adminLogin = document.querySelector("#adminLogin");
const adminDashboard = document.querySelector("#adminDashboard");
const adminPin = document.querySelector("#adminPin");
const adminLoginButton = document.querySelector("#adminLoginButton");
const adminLogoutButton = document.querySelector("#adminLogoutButton");
const eventForm = document.querySelector("#eventForm");
const adminTicketCount = document.querySelector("#adminTicketCount");
const adminUsedCount = document.querySelector("#adminUsedCount");
const adminRevenue = document.querySelector("#adminRevenue");
const adminEventList = document.querySelector("#adminEventList");
const adminTicketList = document.querySelector("#adminTicketList");
const exportCsvBtn = document.getElementById("exportCsvBtn");
const exportPdfBtn = document.getElementById("exportPdfBtn");
if (exportCsvBtn) exportCsvBtn.addEventListener("click", exportTicketsToCsv);
if (exportPdfBtn) exportPdfBtn.addEventListener("click", exportTicketsToPdf);
function exportTicketsToCsv() {
  if (!state.tickets.length) return showToast("Tidak ada tiket untuk diexport.", "error");
  const header = [
    "Kode", "Nama Pembeli", "No HP", "Event", "Venue", "Tanggal", "Jam", "Panel", "Seat", "Harga", "Status"
  ];
  const rows = state.tickets.map(t => [
    t.id, t.buyer, t.phone, t.eventName, t.venue, t.date, t.time, t.panelName, t.seat, t.price, t.status
  ]);
  const csv = [header, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `stagepass-tickets-${Date.now()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Export CSV berhasil!", "success");
}

function exportTicketsToPdf() {
  if (!state.tickets.length) return showToast("Tidak ada tiket untuk diexport.", "error");
  const win = window.open("", "_blank");
  if (!win) return showToast("Popup diblokir browser!", "error");
  const style = `<style>body{font-family:sans-serif;}table{border-collapse:collapse;width:100%;}th,td{border:1px solid #aaa;padding:6px 8px;font-size:13px;}th{background:#eee;}</style>`;
  const header = ["Kode", "Nama Pembeli", "No HP", "Event", "Venue", "Tanggal", "Jam", "Panel", "Seat", "Harga", "Status"];
  const rows = state.tickets.map(t => [
    t.id, t.buyer, t.phone, t.eventName, t.venue, t.date, t.time, t.panelName, t.seat, rupiah.format(t.price), t.status
  ]);
  const table = `<table><thead><tr>${header.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  win.document.write(`<h2>Daftar Tiket StagePass</h2>${style}${table}`);
  win.print();
  showToast("Export PDF siap dicetak!", "success");
}

const toast = document.getElementById("toast");

tabs.forEach((tab) => tab.addEventListener("click", () => showScreen(tab.dataset.screen)));
backToEvents.addEventListener("click", () => showScreen("events"));
ticketType.addEventListener("change", () => {
  state.selectedPanelId = ticketType.value;
  state.selectedSeats = [];
  saveState();
  render();
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedEvent = getSelectedEvent();
  const selectedPanel = getSelectedPanel();

  if (!selectedEvent || !selectedPanel || !state.selectedSeats.length) {
    updateBookingSummary();
    showToast("Pilih event, panel, dan kursi terlebih dahulu.", "error");
    return;
  }

  const data = new FormData(bookingForm);
  const buyer = data.get("buyerName").trim();
  const phone = data.get("buyerPhone").trim();
  const soldSeats = getSoldSeats(selectedEvent);

  if (!buyer || !phone) {
    showToast("Nama dan WhatsApp wajib diisi.", "error");
    return;
  }

  if (!/^[0-9+()\-\s]{8,20}$/.test(phone)) {
    showToast("Nomor WhatsApp belum valid.", "error");
    return;
  }

  if (state.selectedSeats.some((seat) => soldSeats.has(seat))) {
    state.selectedSeats = [];
    saveState();
    render();
    showToast("Ada kursi yang sudah tidak tersedia. Pilih ulang kursi.", "error");
    return;
  }

  const created = state.selectedSeats.map((seat) => ({
    id: createTicketCode(),
    eventId: selectedEvent.id,
    eventName: selectedEvent.name,
    venue: selectedEvent.venue,
    date: selectedEvent.date,
    time: selectedEvent.time,
    buyer,
    phone,
    panelId: selectedPanel.id,
    panelName: selectedPanel.name,
    seat,
    price: selectedPanel.price,
    status: "unused",
    createdAt: new Date().toISOString(),
    usedAt: null,
  }));

  state.tickets = [...created, ...state.tickets];
  state.selectedSeats = [];
  saveState();
  bookingForm.reset();
  render();
  showScreen("tickets");
  showToast(`Berhasil booking ${created.length} tiket!`, "success");
});

seedDemo.addEventListener("click", () => {
  const event = state.events[0];
  if (!event) {
    showToast("Tambahkan event terlebih dahulu dari Admin.", "error");
    return;
  }
  const panel = event.panels[0];
  const demoSeats = getAvailableSeats(event, panel).slice(0, 2);
  state.tickets = [
    makeTicket(event, panel, demoSeats[0] || "A01", "Alya Prameswari", "081234567890", "unused"),
    makeTicket(event, panel, demoSeats[1] || "A02", "Dimas Mahendra", "089876543210", "used"),
    ...state.tickets,
  ];
  saveState();
  render();
});

resetDemo.addEventListener("click", () => {
  if (confirm("Yakin ingin reset semua data demo? Semua tiket & event akan hilang!")) {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem("stagepass-admin");
    location.reload();
  }
});

cameraToggle.addEventListener("click", async () => {
  if (state.cameraStream) {
    stopCamera();
    return;
  }
  await startCamera();
});

manualScanForm.addEventListener("submit", (event) => {
  event.preventDefault();
  validateTicket(manualCode.value);
  manualCode.value = "";
});

adminLoginButton.addEventListener("click", () => {
  ADMIN_PIN = localStorage.getItem(PIN_KEY) || "123456";
  if (adminPin.value === ADMIN_PIN) {
    adminAuthed = true;
    sessionStorage.setItem("stagepass-admin", "yes");
    adminPin.value = "";
    renderAdmin();
  } else {
    adminPin.value = "";
    adminPin.placeholder = "PIN salah";
    showToast("PIN admin salah!", "error");
  }
});

adminPin.addEventListener("keydown", (event) => {
  if (event.key === "Enter") adminLoginButton.click();
});

adminLogoutButton.addEventListener("click", () => {
  adminAuthed = false;
  sessionStorage.removeItem("stagepass-admin");
  renderAdmin();
  showToast("Admin keluar.", "success");
});

eventForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#eventName").value.trim();
  const venue = document.querySelector("#eventVenue").value.trim();
  const date = document.querySelector("#eventDate").value;
  const time = document.querySelector("#eventTime").value;

  if (!name || !venue || !date || !time) {
    showToast("Lengkapi data event terlebih dahulu.", "error");
    return;
  }

  const newEvent = {
    id: `show-${Date.now()}`,
    name,
    venue,
    date,
    time,
    desc: document.querySelector("#eventDesc")?.value.trim() || "",
    contact: document.querySelector("#eventContact")?.value.trim() || "",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80",
    panels: [
      { id: "vip", name: "VIP", price: 950000, rows: ["A", "B"], color: "gold" },
      { id: "premium", name: "Premium", price: 650000, rows: ["C", "D", "E"], color: "teal" },
      { id: "regular", name: "Regular", price: 350000, rows: ["F", "G"], color: "red" },
    ],
    blockedSeats: [],
  };
  state.events = [newEvent, ...state.events];
  state.selectedEventId = newEvent.id;
  state.selectedPanelId = newEvent.panels[0].id;
  state.selectedSeats = [];
  saveState();
  eventForm.reset();
  render();
  showScreen("booking");
  showToast("Event baru berhasil ditambahkan.", "success");
});

window.addEventListener("beforeunload", stopCamera);

render();

function showScreen(id) {
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.screen === id));
  screens.forEach((screen) => screen.classList.toggle("active", screen.id === id));

  if (id !== "scanner") stopCamera();
  if (id === "admin") renderAdmin();
}

function render() {
  renderEvents();
  renderBooking();
  renderTickets();
  renderStats();
  renderAdmin();
}

function renderEvents() {
  eventList.innerHTML = "";
  const filteredEvents = state.events.filter((event) => {
    const matchesSearch = !eventSearchValue
      || event.name.toLowerCase().includes(eventSearchValue)
      || event.venue.toLowerCase().includes(eventSearchValue);
    const matchesPanel = panelFilterValue === "all"
      || event.panels.some((panel) => panel.id.includes(panelFilterValue) || panel.name.toLowerCase().includes(panelFilterValue));
    return matchesSearch && matchesPanel;
  });
  if (eventCountText) {
    eventCountText.textContent = `${filteredEvents.length} show`;
  }

  if (!state.events.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Belum ada event. Masuk Admin untuk menambahkan show baru.";
    eventList.append(empty);
    return;
  }
  if (!filteredEvents.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Event tidak ditemukan. Coba kata kunci lain atau pilih filter Semua.";
    eventList.append(empty);
    return;
  }

  filteredEvents.forEach((event) => {
    const sold = getSoldSeats(event).size;
    const total = ROWS.length * SEATS_PER_ROW;
    const cheapest = Math.min(...event.panels.map((panel) => panel.price));
    const availability = Math.max(total - sold, 0);
    const card = document.createElement("article");
    card.className = "event-card";
    card.innerHTML = `
      <div class="event-image"></div>
      <div class="event-body">
        <div class="event-card-head">
          <div class="event-date">
            <span>${getDateParts(event.date).day}</span>
            <small>${getDateParts(event.date).month}</small>
          </div>
          <div>
            <p class="section-label">${formatDate(event.date)} - ${event.time}</p>
            <h3>${escapeHtml(event.name)}</h3>
            <span>${escapeHtml(event.venue)}</span>
          </div>
        </div>
        <div class="panel-tags">
          ${event.panels.map((panel) => `<span>${escapeHtml(panel.name)} ${rupiah.format(panel.price)}</span>`).join("")}
        </div>
        <div class="capacity-bar"><i style="width:${Math.round((sold / total) * 100)}%"></i></div>
        <div class="event-footer">
          <small>${availability} kursi tersedia</small>
          <strong>Mulai ${rupiah.format(cheapest)}</strong>
        </div>
      </div>
      <button type="button">Pilih show</button>
    `;
    card.querySelector(".event-image").style.backgroundImage =
      `linear-gradient(180deg, rgba(0,0,0,.05), rgba(0,0,0,.65)), url("${sanitizeUrl(event.image)}")`;
    card.querySelector("button").addEventListener("click", () => {
      state.selectedEventId = event.id;
      state.selectedPanelId = event.panels[0]?.id || "";
      state.selectedSeats = [];
      saveState();
      render();
      showScreen("booking");
    });
    eventList.append(card);
  });
}

function renderBooking() {
  const event = getSelectedEvent();
  ticketType.innerHTML = "";

  if (!event) {
    heroVenue.textContent = "Multi event - seat booking - QR sekali pakai";
    heroTitle.textContent = "Tambahkan show dari Admin untuk mulai menjual tiket.";
    bookingEventTitle.textContent = "Pilih event dulu";
    bookingEventMeta.textContent = "Belum ada event tersedia. Masuk tab Admin untuk menambahkan show.";
    seatMap.innerHTML = "";
    updateBookingSummary();
    return;
  }

  if (!event.panels.some((panel) => panel.id === state.selectedPanelId)) {
    state.selectedPanelId = event.panels[0]?.id || "";
  }

  heroTitle.textContent = event.name;
  heroVenue.textContent = `${event.venue} - ${formatDate(event.date)} - ${event.time}`;
  bookingEventTitle.textContent = event.name;
  let meta = `${event.venue} - ${formatDate(event.date)} - ${event.time}`;
  if (event.desc) meta += `\n${event.desc}`;
  if (event.contact) meta += `\nCP: ${event.contact}`;
  bookingEventMeta.textContent = meta;

  event.panels.forEach((panel) => {
    const option = document.createElement("option");
    option.value = panel.id;
    option.textContent = `${panel.name} - ${rupiah.format(panel.price)}`;
    option.selected = panel.id === state.selectedPanelId;
    ticketType.append(option);
  });

  renderSeatMap(event);
  updateBookingSummary();
}

function renderSeatMap(event) {
  const panel = getSelectedPanel();
  const soldSeats = getSoldSeats(event);
  seatMap.innerHTML = "";

  ROWS.forEach((row) => {
    const label = document.createElement("span");
    label.className = "row-label";
    label.textContent = row;
    seatMap.append(label);

    for (let number = 1; number <= SEATS_PER_ROW; number += 1) {
      const seat = `${row}${String(number).padStart(2, "0")}`;
      const button = document.createElement("button");
      const isSold = soldSeats.has(seat);
      const isSelected = state.selectedSeats.includes(seat);
      const isAllowed = panel?.rows.includes(row);

      button.type = "button";
      button.className = "seat";
      button.textContent = number;
      button.dataset.seat = seat;
      button.classList.toggle("selected", isSelected);
      button.classList.toggle("sold", isSold);
      button.classList.toggle("locked", !isAllowed && !isSold);
      button.disabled = isSold || !isAllowed;
      button.addEventListener("click", () => toggleSeat(seat));
      seatMap.append(button);
    }
  });
}

function toggleSeat(seat) {
  if (state.selectedSeats.includes(seat)) {
    state.selectedSeats = state.selectedSeats.filter((item) => item !== seat);
  } else if (state.selectedSeats.length < 6) {
    state.selectedSeats = [...state.selectedSeats, seat].sort();
  }
  render();
}

function updateBookingSummary() {
  const event = getSelectedEvent();
  const panel = getSelectedPanel();
  const total = panel ? panel.price * state.selectedSeats.length : 0;

  selectedSeatsText.textContent = state.selectedSeats.length ? state.selectedSeats.join(", ") : "Belum ada";
  totalPrice.textContent = rupiah.format(total);
  bookButton.disabled = !event || !panel || !state.selectedSeats.length;
  bookButton.textContent = !event
    ? "Pilih show dulu"
    : state.selectedSeats.length
      ? `Pesan ${state.selectedSeats.length} tiket`
      : "Pilih kursi dulu";
}

function renderTickets() {
  let filtered = state.tickets;
  if (ticketFilterValue !== "all") {
    filtered = filtered.filter(t => t.status === ticketFilterValue);
  }
  if (ticketSearchValue) {
    filtered = filtered.filter(t =>
      t.buyer.toLowerCase().includes(ticketSearchValue) ||
      t.id.toLowerCase().includes(ticketSearchValue) ||
      t.seat.toLowerCase().includes(ticketSearchValue)
    );
  }
  ticketTitle.textContent = filtered.length ? `${filtered.length} tiket ditemukan` : "Tidak ada tiket";
  ticketList.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Tidak ada tiket sesuai pencarian/filter.";
    ticketList.append(empty);
    return;
  }

  const template = document.querySelector("#ticketTemplate");
  filtered.forEach((ticket, idx) => {
    const node = template.content.cloneNode(true);
    const status = node.querySelector(".ticket-status");
    const qrImage = node.querySelector(".qr-image");
    const fallback = node.querySelector(".qr-fallback");

    node.querySelector(".ticket-type").textContent = ticket.panelName;
    node.querySelector(".ticket-owner").textContent = ticket.buyer;
    node.querySelector(".ticket-code").textContent = ticket.id;
    node.querySelector(".ticket-seat").textContent = `Seat ${ticket.seat}`;
    node.querySelector(".ticket-price").textContent = rupiah.format(ticket.price);
    node.querySelector(".ticket-event").textContent = ticket.eventName;
    status.textContent = ticket.status === "used" ? "USED" : "UNUSED";
    status.classList.toggle("used", ticket.status === "used");
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&data=${encodeURIComponent(ticket.id)}`;
    qrImage.addEventListener("error", () => qrImage.classList.add("error"));
    fallback.style.setProperty("--fallback-pattern", makeFallbackPattern(ticket.id));

    const actions = document.createElement("div");
    actions.className = "ticket-actions";
    actions.append(
      createActionButton("Receipt", () => openReceipt(ticket)),
      createActionButton("Download QR", () => downloadQr(ticket.id))
    );
    node.querySelector(".ticket-card").append(actions);

    ticketList.append(node);
  });
}

function downloadQr(ticketId) {
  const url = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&data=${encodeURIComponent(ticketId)}`;
  fetch(url)
    .then(resp => resp.blob())
    .then(blob => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `QR-${ticketId}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast("QR code berhasil diunduh!", "success");
    })
    .catch(() => showToast("Gagal download QR code!", "error"));
}

function openReceipt(ticket) {
  const win = window.open("", "_blank");
  if (!win) return showToast("Popup diblokir browser!", "error");
  const style = `<style>body{font-family:sans-serif;background:#fff;margin:0;padding:0;}h2{margin-top:0;}table{margin:18px 0 24px;}td{padding:4px 8px;}th{text-align:left;padding:4px 8px;}img{margin:12px 0;}</style>`;
  const html = `
    <h2>StagePass Receipt</h2>
    <table>
      <tr><th>Kode Tiket</th><td>${escapeHtml(ticket.id)}</td></tr>
      <tr><th>Nama</th><td>${escapeHtml(ticket.buyer)}</td></tr>
      <tr><th>No HP</th><td>${escapeHtml(ticket.phone)}</td></tr>
      <tr><th>Event</th><td>${escapeHtml(ticket.eventName)}</td></tr>
      <tr><th>Venue</th><td>${escapeHtml(ticket.venue)}</td></tr>
      <tr><th>Tanggal</th><td>${formatDate(ticket.date)} ${ticket.time}</td></tr>
      <tr><th>Panel</th><td>${escapeHtml(ticket.panelName)}</td></tr>
      <tr><th>Seat</th><td>${escapeHtml(ticket.seat)}</td></tr>
      <tr><th>Harga</th><td>${rupiah.format(ticket.price)}</td></tr>
      <tr><th>Status</th><td>${escapeHtml(ticket.status.toUpperCase())}</td></tr>
    </table>
    <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(ticket.id)}" alt="QR Tiket" />
    <p style="margin-top:18px;font-size:0.98rem;">Tunjukkan receipt ini saat check-in. <br/>Terima kasih telah menggunakan StagePass!</p>
    <button onclick="window.print()" style="margin-top:18px;padding:8px 18px;font-size:1rem;">Print</button>
  `;
  win.document.write(`<title>Receipt Tiket ${ticket.id}</title>${style}${html}`);
  win.document.close();
}

function renderStats() {
  soldCount.textContent = state.tickets.length;
  revenueCount.textContent = rupiah.format(state.tickets.reduce((sum, ticket) => sum + ticket.price, 0));
}

function renderAdmin() {
  adminLogin.hidden = adminAuthed;
  adminDashboard.hidden = !adminAuthed;
  if (!adminAuthed) return;

  const used = state.tickets.filter((ticket) => ticket.status === "used").length;
  const revenue = state.tickets.reduce((sum, ticket) => sum + ticket.price, 0);
  adminTicketCount.textContent = state.tickets.length;
  adminUsedCount.textContent = used;
  adminRevenue.textContent = rupiah.format(revenue);

  adminEventList.innerHTML = "";
  state.events.forEach((event) => {
    const sold = getSoldSeats(event).size;
    const item = document.createElement("article");
    item.className = "admin-row";
    item.innerHTML = `
      <div>
        <strong>${escapeHtml(event.name)}</strong>
        <span>${escapeHtml(event.venue)} - ${formatDate(event.date)} - ${event.time}</span>
      </div>
      <b>${sold} sold</b>
    `;
    const deleteButton = createActionButton("Hapus", () => deleteEvent(event.id));
    deleteButton.classList.add("danger-btn");
    item.append(deleteButton);
    adminEventList.append(item);
  });

  adminTicketList.innerHTML = "";
  state.tickets.slice(0, 12).forEach((ticket) => {
    const item = document.createElement("article");
    item.className = "admin-row";
    item.innerHTML = `
      <div>
        <strong>${escapeHtml(ticket.buyer)} - ${escapeHtml(ticket.seat)}</strong>
        <span>${escapeHtml(ticket.eventName)} - ${escapeHtml(ticket.panelName)} - ${escapeHtml(ticket.id)}</span>
      </div>
      <b>${ticket.status.toUpperCase()}</b>
    `;
    const deleteButton = createActionButton("Hapus", () => deleteTicket(ticket.id));
    deleteButton.classList.add("danger-btn");
    item.append(deleteButton);
    adminTicketList.append(item);
  });
}

async function startCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    setScanMessage("Kamera belum tersedia", "Browser/perangkat ini belum menyediakan akses kamera. Masukkan kode tiket manual.", "invalid");
    return;
  }

  try {
    state.cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false,
    });
    cameraPreview.srcObject = state.cameraStream;
    await cameraPreview.play();
    cameraToggle.textContent = "Stop";
    if ("BarcodeDetector" in window) {
      cameraHint.textContent = "Arahkan kamera ke QR tiket.";
      scanLoop();
    } else {
      cameraHint.textContent = "Kamera aktif. QR scanner otomatis belum didukung browser ini, gunakan kode manual.";
      setScanMessage("Input manual siap", "Salin kode tiket dari kartu, lalu validasi di kolom bawah.", "idle");
    }
  } catch (error) {
    setScanMessage("Kamera gagal aktif", "Izinkan akses kamera dari browser, atau pakai input manual.", "invalid");
  }
}

function stopCamera() {
  if (state.scanTimer) {
    clearTimeout(state.scanTimer);
    state.scanTimer = null;
  }
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach((track) => track.stop());
    state.cameraStream = null;
  }
  cameraPreview.srcObject = null;
  cameraToggle.textContent = "Kamera";
  cameraHint.textContent = "Aktifkan kamera atau masukkan kode tiket manual.";
}

async function scanLoop() {
  if (!state.cameraStream) return;
  const detector = new BarcodeDetector({ formats: ["qr_code"] });

  try {
    const codes = await detector.detect(cameraPreview);
    const value = codes[0]?.rawValue?.trim();
    if (value && value !== state.lastScan) {
      state.lastScan = value;
      validateTicket(value);
      state.scanTimer = setTimeout(() => {
        state.lastScan = "";
        scanLoop();
      }, 1800);
      return;
    }
  } catch (error) {
    setScanMessage("Scan terhenti", "Coba dekatkan QR ke kamera atau gunakan input manual.", "invalid");
  }

  state.scanTimer = setTimeout(scanLoop, 450);
}

function validateTicket(rawCode) {
  const code = rawCode.trim().toUpperCase();
  const ticket = state.tickets.find((item) => item.id === code);

  if (!code) {
    setScanMessage("Kode kosong", "Masukkan kode tiket lebih dulu.", "invalid");
    showToast("Kode tiket kosong!", "error");
    return;
  }
  if (!ticket) {
    setScanMessage("Tiket tidak valid", `${code} tidak terdaftar di database tiket.`, "invalid");
    showToast("Tiket tidak ditemukan!", "error");
    return;
  }
  if (ticket.status === "used") {
    const usedTime = ticket.usedAt ? new Date(ticket.usedAt).toLocaleString("id-ID") : "sebelumnya";
    setScanMessage("Tiket sudah digunakan", `${ticket.buyer} kursi ${ticket.seat} sudah check-in pada ${usedTime}.`, "invalid");
    showToast("Tiket sudah digunakan!", "error");
    return;
  }

  ticket.status = "used";
  ticket.usedAt = new Date().toISOString();
  saveState();
  render();
  setScanMessage("Tiket valid", `${ticket.buyer} (${ticket.eventName}, seat ${ticket.seat}) berhasil check-in.`, "valid");
  showToast("Check-in berhasil!", "success");
}

function showToast(message, type = "info") {
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function setScanMessage(title, message, type) {
  scanResult.className = `scan-result ${type}`;
  scanResult.querySelector("strong").textContent = title;
  scanResult.querySelector("span").textContent = message;
}

function getSelectedEvent() {
  return state.events.find((event) => event.id === state.selectedEventId) || state.events[0];
}

function getSelectedPanel() {
  const event = getSelectedEvent();
  return event?.panels.find((panel) => panel.id === state.selectedPanelId) || event?.panels[0];
}

function getSoldSeats(event) {
  return new Set([
    ...(event?.blockedSeats || []),
    ...state.tickets.filter((ticket) => ticket.eventId === event?.id).map((ticket) => ticket.seat),
  ]);
}

function getAvailableSeats(event, panel) {
  if (!event || !panel) return [];
  const soldSeats = getSoldSeats(event);
  return panel.rows.flatMap((row) =>
    Array.from({ length: SEATS_PER_ROW }, (_, index) => `${row}${String(index + 1).padStart(2, "0")}`)
  ).filter((seat) => !soldSeats.has(seat));
}

function deleteEvent(eventId) {
  const hasTickets = state.tickets.some((ticket) => ticket.eventId === eventId);
  const message = hasTickets
    ? "Event ini punya tiket. Hapus event sekaligus semua tiketnya?"
    : "Hapus event ini?";

  if (!confirm(message)) return;

  state.events = state.events.filter((event) => event.id !== eventId);
  state.tickets = state.tickets.filter((ticket) => ticket.eventId !== eventId);
  state.selectedEventId = state.events[0]?.id || "";
  state.selectedPanelId = state.events[0]?.panels?.[0]?.id || "";
  state.selectedSeats = [];
  saveState();
  render();
  showToast("Event berhasil dihapus.", "success");
}

function deleteTicket(ticketId) {
  if (!confirm("Hapus tiket ini? Kursinya akan tersedia lagi.")) return;
  state.tickets = state.tickets.filter((ticket) => ticket.id !== ticketId);
  saveState();
  render();
  showToast("Tiket berhasil dihapus.", "success");
}

function createActionButton(label, onClick) {
  const button = document.createElement("button");
  button.className = "ghost-btn compact-btn";
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function makeTicket(event, panel, seat, buyer, phone, status) {
  return {
    id: createTicketCode(),
    eventId: event.id,
    eventName: event.name,
    venue: event.venue,
    date: event.date,
    time: event.time,
    buyer,
    phone,
    panelId: panel.id,
    panelName: panel.name,
    seat,
    price: panel.price,
    status,
    createdAt: new Date().toISOString(),
    usedAt: status === "used" ? new Date().toISOString() : null,
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.events && saved?.tickets) {
      const firstEvent = saved.events.find((event) => event.id === saved.selectedEventId) || saved.events[0];
      return {
        ...saved,
        selectedPanelId: saved.selectedPanelId || firstEvent?.panels?.[0]?.id || "",
        selectedSeats: [],
        cameraStream: null,
        scanTimer: null,
        lastScan: "",
      };
    }
  } catch (error) {
    // Use defaults below when local storage is empty or corrupt.
  }

  return {
    events: defaultEvents,
    tickets: [],
    selectedEventId: defaultEvents[0].id,
    selectedPanelId: defaultEvents[0].panels[0].id,
    selectedSeats: [],
    cameraStream: null,
    scanTimer: null,
    lastScan: "",
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    events: state.events,
    tickets: state.tickets,
    selectedEventId: state.selectedEventId,
    selectedPanelId: state.selectedPanelId,
  }));
}

function createTicketCode() {
  let code = "";
  do {
    const random = crypto.getRandomValues(new Uint32Array(2));
    code = `SP-${[...random].map((value) => value.toString(36).padStart(7, "0").slice(0, 4).toUpperCase()).join("")}`;
  } while (state.tickets.some((ticket) => ticket.id === code));
  return code;
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getDateParts(date) {
  const value = new Date(`${date}T00:00:00`);
  return {
    day: value.toLocaleDateString("id-ID", { day: "2-digit" }),
    month: value.toLocaleDateString("id-ID", { month: "short" }).replace(".", ""),
  };
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;",
  }[char]));
}

function sanitizeUrl(value) {
  const url = String(value || "");
  return /^(https?:|data:image\/)/i.test(url) ? url.replace(/"/g, "%22") : "";
}

function makeFallbackPattern(seed) {
  const chunks = seed.split("").map((char, index) => {
    const value = char.charCodeAt(0) + index * 17;
    const color = value % 2 ? "#111 0 45%" : "transparent 0 45%";
    return `linear-gradient(${index % 2 ? 90 : 0}deg, ${color}, transparent 45% 100%)`;
  });
  return chunks.slice(0, 7).join(",");
}
