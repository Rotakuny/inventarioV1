const inventario = [100, 150, 200];
const nombres = ["Zapatos marrpoquin", "Chanclas marroquin", "Botas marroquin"];
let totalAcum = 0;
let hayVentas = false;

function vender() {
  const idx = parseInt(document.getElementById('sel-producto').value);
  const precio = parseFloat(document.getElementById('inp-precio').value);
  const cantidad = parseInt(document.getElementById('inp-cantidad').value);
  const alerta = document.getElementById('alerta');

  if (!precio || precio <= 0) { alerta.innerHTML = '<div class="alert alert-danger py-1">Ingresa un precio válido.</div>'; return; }
  if (!cantidad || cantidad <= 0) { alerta.innerHTML = '<div class="alert alert-danger py-1">Ingresa una cantidad válida.</div>'; return; }
  if (cantidad > inventario[idx]) { alerta.innerHTML = `<div class="alert alert-danger py-1">Solo hay ${inventario[idx]} unidades de ${nombres[idx]}.</div>`; return; }

  alerta.innerHTML = '';
//   inventario[idx] -= cantidad;
//   inventario[idx] -= cantidad;
  inventario[idx] -= cantidad;
  const subtotal = precio * cantidad;
  totalAcum += subtotal;
  
//   document.getElementById('inv-' + idx).textContent = inv[idx];
//   document.getElementById('inv-' + idx).textContent = inv[idx];
  document.getElementById('inv-' + idx).textContent = inventario[idx];
  document.getElementById('total-acum').textContent = totalAcum.toFixed(2);

  const tbody = document.getElementById('tabla-ventas');
  if (!hayVentas) { tbody.innerHTML = ''; hayVentas = true; }

  tbody.innerHTML = `<tr><td>${nombres[idx]}</td><td>${cantidad}</td><td>Q ${precio.toFixed(2)}</td><td>Q ${subtotal.toFixed(2)}</td></tr>` + tbody.innerHTML;

  document.getElementById('inp-precio').value = '';
  document.getElementById('inp-cantidad').value = '';
}