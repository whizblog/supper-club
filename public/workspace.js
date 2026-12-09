import { read, save, download } from './device.js';
const fields = [...document.querySelectorAll('[data-dish]')],
  guests = document.getElementById('table-guests');
const money = (n) =>
  new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(
    n / 100,
  );
function bill() {
  const list = document.getElementById('table-items');
  list.replaceChildren();
  let total = 0;
  for (const i of fields) {
    const q = i.validity.valid ? Number(i.value) : 0;
    total += q * Number(i.dataset.price);
    if (q) {
      const li = document.createElement('li');
      li.textContent = q + ' × ' + i.dataset.title;
      list.append(li);
    }
  }
  document.getElementById('table-total').textContent = money(total);
  document.getElementById('table-split').textContent = guests.validity.valid
    ? money(total / Number(guests.value)) + ' per guest'
    : 'Choose 1–20 guests';
}
fields.forEach((i) => i.addEventListener('input', bill));
guests.addEventListener('input', bill);
document.getElementById('clear-table').addEventListener('click', () => {
  fields.forEach((i) => (i.value = '0'));
  bill();
});
document
  .getElementById('print-menu')
  .addEventListener('click', () => window.print());
bill();
