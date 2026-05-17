const API = 'http://localhost:3000/api';

let inventory = [];
let suppliers = [];
let orders = [];

// ==============================
// LOGIN
// ==============================
function login() {
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;
  if (u === "admin" && p === "admin123") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("system").style.display = "block";
    loadAll();
  } else {
    document.getElementById("loginError").innerText = "Invalid login";
  }
}

// ==============================
// LOAD ALL DATA FROM MYSQL
// ==============================
async function loadAll() {
  await loadProducts();
  await loadOrders();
  await loadSuppliers();
  updateDashboard();
}

async function loadProducts() {
  try {
    const res = await fetch(`${API}/products`);
    inventory = await res.json();
  } catch(e) { inventory = []; }
}

async function loadOrders() {
  try {
    const res = await fetch(`${API}/orders`);
    const data = await res.json();
    orders = data.map(o => ({
      id: o.id,
      product: o.product_name,
      qty: o.quantity,
      status: o.status
    }));
  } catch(e) { orders = []; }
}

async function loadSuppliers() {
  try {
    const res = await fetch(`${API}/suppliers`);
    suppliers = await res.json();
  } catch(e) { suppliers = []; }
}

// ==============================
// DASHBOARD
// ==============================
function updateDashboard() {
  document.getElementById("productCount").innerText = inventory.length;
  document.getElementById("orderCount").innerText = orders.length;
  document.getElementById("supplierCount").innerText = suppliers.length;
  checkLowStock();
  renderInventory();
  renderOrders();
  renderSuppliers();
  createCharts();
}

function checkLowStock() {
  let low = inventory.filter(p => p.quantity < 20);
  document.getElementById("lowStockCount").innerText = low.length;
}

// ==============================
// NAVIGATION
// ==============================
function show(id) {
  document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ==============================
// DARK MODE
// ==============================
function toggleDark() {
  document.body.classList.toggle("dark");
}

// ==============================
// INVENTORY
// ==============================
function renderInventory() {
  let table = document.getElementById("inventoryTable");
  table.innerHTML = "";
  inventory.forEach((p) => {
    table.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.quantity}</td>
        <td>${p.supplier || '—'}</td>
        <td><button onclick="deleteProduct(${p.id})">Delete</button></td>
      </tr>`;
  });
}

async function addProduct() {
  let name = document.getElementById("productName").value.trim();
  let qty = parseInt(document.getElementById("productQty").value);
  let supplier = document.getElementById("productSupplier").value.trim();
  if (!name || !qty) return alert("Please fill in product name and quantity!");
  await fetch(`${API}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, qty, supplier })
  });
  document.getElementById("productName").value = "";
  document.getElementById("productQty").value = "";
  document.getElementById("productSupplier").value = "";
  await loadProducts();
  updateDashboard();
}

async function deleteProduct(id) {
  await fetch(`${API}/products/${id}`, { method: 'DELETE' });
  await loadProducts();
  updateDashboard();
}

async function scanBarcode() {
  let code = document.getElementById("barcodeInput").value;
  if (!code) return alert("Enter a barcode first!");
  await fetch(`${API}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Barcode-' + code, qty: 50, supplier: 'Barcode Supplier' })
  });
  await loadProducts();
  updateDashboard();
}

function searchInventory() {
  let term = document.getElementById("searchProduct").value.toLowerCase();
  document.querySelectorAll("#inventoryTable tr").forEach(r => {
    r.style.display = r.innerText.toLowerCase().includes(term) ? "" : "none";
  });
}

// ==============================
// ORDERS
// ==============================
function orderTimeline(status) {
  if (status === "Pending") return "Order Created";
  if (status === "Processing") return "Processing → Packaging";
  if (status === "Delivered") return "Processing → Shipped → Delivered";
}

function renderOrders() {
  let table = document.getElementById("ordersTable");
  table.innerHTML = "";
  orders.forEach(o => {
    table.innerHTML += `
      <tr>
        <td>${o.id}</td>
        <td>${o.product}</td>
        <td>${o.qty}</td>
        <td>${o.status}</td>
        <td>${orderTimeline(o.status)}</td>
      </tr>`;
  });
}

async function createOrder() {
  let product = document.getElementById("orderProduct").value.trim();
  let qty = parseInt(document.getElementById("orderQty").value);
  let status = document.getElementById("orderStatus").value;
  if (!product || !qty) return alert("Please fill all fields!");
  await fetch(`${API}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ product, qty, status })
  });
  document.getElementById("orderProduct").value = "";
  document.getElementById("orderQty").value = "";
  await loadOrders();
  updateDashboard();
}

// ==============================
// SUPPLIERS
// ==============================
function renderSuppliers() {
  let table = document.getElementById("supplierTable");
  table.innerHTML = "";
  suppliers.forEach(s => {
    table.innerHTML += `
      <tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.email}</td>
        <td>${s.phone}</td>
      </tr>`;
  });
}

// ==============================
// CHARTS
// ==============================
let charts = {};

function createCharts() {
  ['dashboardChart', 'inventoryChart', 'forecastChart'].forEach(id => {
    if (charts[id]) charts[id].destroy();
  });

  charts['dashboardChart'] = new Chart(document.getElementById("dashboardChart"), {
    type: "bar",
    data: {
      labels: ["Products", "Orders", "Suppliers"],
      datasets: [{
        label: "System Overview",
        data: [inventory.length, orders.length, suppliers.length]
      }]
    }
  });

  if (inventory.length > 0) {
    charts['inventoryChart'] = new Chart(document.getElementById("inventoryChart"), {
      type: "pie",
      data: {
        labels: inventory.map(p => p.name),
        datasets: [{ data: inventory.map(p => p.quantity) }]
      }
    });
  }

  charts['forecastChart'] = new Chart(document.getElementById("forecastChart"), {
    type: "line",
    data: {
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      datasets: [{
        label: "Predicted Demand",
        data: [120,150,180,200,220,250,270,300,320,350,380,420]
      }]
    }
  });
}

// ==============================
// EXPORT
// ==============================
function exportExcel() {
  let csv = "Product,Quantity,Supplier\n";
  inventory.forEach(p => { csv += `${p.name},${p.quantity},${p.supplier || ''}\n`; });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv]));
  link.download = "inventory.csv";
  link.click();
}

function exportPDF() {
  const { jsPDF } = window.jspdf;
  let doc = new jsPDF();
  doc.text("Inventory Report", 20, 20);
  let y = 30;
  inventory.forEach(p => {
    doc.text(`${p.name} Qty:${p.quantity}`, 20, y);
    y += 10;
  });
  doc.save("inventory.pdf");
}