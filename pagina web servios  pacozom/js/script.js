document.addEventListener('DOMContentLoaded', function () {
  const emailBtn = document.getElementById('emailBtn');
  const totalEl = document.getElementById('total');

  function formatMoney(n) {
    return '€' + Number(n).toLocaleString('es-ES');
  }

  function updateTotal() {
    let total = 0;
    const lines = [];

    // paquetes (checkboxes)
    document.querySelectorAll('.pkg').forEach(chk => {
      if (chk.checked) {
        const price = Number(chk.dataset.price || 0);
        total += price;
        const name = chk.dataset.name || chk.parentNode.textContent.trim();
        lines.push(`${name} — ${formatMoney(price)}`);
      }
    });

    // cantidades (qty inputs)
    document.querySelectorAll('.qty').forEach(input => {
      const qty = Number(input.value || 0);
      const unit = Number(input.dataset.unitPrice || input.getAttribute('data-unit-price') || 0);
      if (qty > 0 && unit > 0) {
        const subtotal = qty * unit;
        total += subtotal;
        const name = input.dataset.name || 'Item';
        lines.push(`${name} x ${qty} — ${formatMoney(subtotal)}`);
      }
    });

    // SEO select
    const seo = document.getElementById('seoSelect');
    if (seo) {
      const seoPrice = Number(seo.value || 0);
      if (seoPrice > 0) {
        total += seoPrice;
        const label = seo.options[seo.selectedIndex].text;
        lines.push(`${label} — ${formatMoney(seoPrice)}`);
      }
    }

    if (totalEl) totalEl.textContent = formatMoney(total);

    // build mailto
    const subject = encodeURIComponent('Presupuesto Pacozom — ' + (totalEl ? totalEl.textContent : formatMoney(total)));
    const bodyLines = ['Hola,', '', 'Resumen de servicios seleccionados:', '', ...lines, '', `Total: ${totalEl ? totalEl.textContent : formatMoney(total)}`, '', 'Saludos,', 'Pacozom'];
    const body = encodeURIComponent(bodyLines.join('\n'));
    // Email a pacozom@hotmail.com
    if (emailBtn) emailBtn.setAttribute('href', `mailto:pacozom@hotmail.com?subject=${subject}&body=${body}`);
    // WhatsApp Business: crear un mensaje con formato atractivo (negritas y emojis)
    const whatsappBtn = document.getElementById('whatsappBtn');
    if (whatsappBtn) {
      // construir cuerpo con formato para WhatsApp (usar * para negrita)
      const waHeader = '*📌 Presupuesto Pacozom*\n';
      const waIntro = 'Hola Paco, te comparto una propuesta rápida:\n\n';
      const waItems = lines.length ? lines.map(l => `- ${l}`).join('\n') + '\n\n' : '';
      const waTotal = `*Total estimado: ${totalEl ? totalEl.textContent : formatMoney(total)}*\n\n`;
      const waFooter = '¿Te interesa? Podemos ajustar plazos y entregables. — Pacozom';
      const waFull = waHeader + waIntro + waItems + waTotal + waFooter;
      const waMsg = encodeURIComponent(waFull);
      whatsappBtn.setAttribute('href', `https://wa.me/34632367168?text=${waMsg}`);
    }
  }

  // eventos delegados
  document.addEventListener('change', function (e) {
    if (e.target.matches('.pkg') || e.target.matches('.qty') || e.target.matches('#seoSelect')) {
      updateTotal();
    }
  });

  // init
  updateTotal();
});

function startCountdown() {
    const countdownEls = document.querySelectorAll('.countdown');
    if (countdownEls.length === 0) return;

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 29);

    function update() {
        const now = new Date();
        const diff = endDate - now;

        if (diff <= 0) {
            countdownEls.forEach(el => {
                el.innerHTML = '<div class="cd-box" style="color:var(--accent); font-weight:bold;">Oferta expirada</div>';
            });
            clearInterval(interval);
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);

        countdownEls.forEach(el => {
            const daysEl = el.querySelector('.cd-days');
            const hoursEl = el.querySelector('.cd-hours');
            const minsEl = el.querySelector('.cd-mins');
            const secsEl = el.querySelector('.cd-secs');

            if (daysEl) daysEl.textContent = days;
            if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
            if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
            if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
        });
    }

    const interval = setInterval(update, 1000);
    update();
}

document.addEventListener('DOMContentLoaded', startCountdown);