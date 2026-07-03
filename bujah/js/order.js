document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.order-item');
  const summaryLines = document.getElementById('summary-lines');
  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryTotal = document.getElementById('summary-total');
  const orderForm = document.getElementById('order-form');
  const orderStatus = document.getElementById('order-status');

  if (!items.length || !orderForm) return;

  const formatTZS = (n) => n.toLocaleString('en-US') + ' TZS';

  function updateSummary() {
    let subtotal = 0;
    const lines = [];

    items.forEach(item => {
      const qtyInput = item.querySelector('.qty-input');
      const qty = parseInt(qtyInput.value, 10) || 0;
      const price = parseInt(item.dataset.price, 10);
      const name = item.dataset.name;

      item.classList.toggle('has-qty', qty > 0);

      if (qty > 0) {
        const lineTotal = qty * price;
        subtotal += lineTotal;
        lines.push({ name, qty, lineTotal });
      }
    });

    if (lines.length === 0) {
      summaryLines.innerHTML = '<p class="summary-empty">No items selected yet — add gear on the left.</p>';
    } else {
      summaryLines.innerHTML = lines.map(l => `
        <div class="summary-line">
          <span class="item-name">${l.name} <span class="item-meta">&times;${l.qty}</span></span>
          <span>${formatTZS(l.lineTotal)}</span>
        </div>
      `).join('');
    }

    summarySubtotal.textContent = formatTZS(subtotal);
    summaryTotal.textContent = formatTZS(subtotal);
  }

  items.forEach(item => {
    const qtyInput = item.querySelector('.qty-input');
    const decBtn = item.querySelector('[data-action="dec"]');
    const incBtn = item.querySelector('[data-action="inc"]');

    decBtn.addEventListener('click', () => {
      const val = Math.max(0, (parseInt(qtyInput.value, 10) || 0) - 1);
      qtyInput.value = val;
      updateSummary();
    });

    incBtn.addEventListener('click', () => {
      const max = parseInt(qtyInput.max, 10) || 20;
      const val = Math.min(max, (parseInt(qtyInput.value, 10) || 0) + 1);
      qtyInput.value = val;
      updateSummary();
    });
  });

  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const anyQty = Array.from(items).some(item => (parseInt(item.querySelector('.qty-input').value, 10) || 0) > 0);
    if (!anyQty) {
      orderStatus.textContent = 'Add at least one item before confirming your order.';
      orderStatus.style.color = '#FF3B4E';
      return;
    }

    orderStatus.textContent = 'Order received! We\'ll contact you shortly to confirm delivery and payment.';
    orderStatus.style.color = '#FF3B4E';
    orderForm.reset();
    items.forEach(item => { item.querySelector('.qty-input').value = 0; });
    updateSummary();
  });

  updateSummary();
});
