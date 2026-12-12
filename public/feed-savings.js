// Feed savings calculator (barn feed tracker case study).
// Served from /public so it passes the site's script-src 'self' CSP.
(function () {
  'use strict';

  function start() {
    var root = document.querySelector('[data-feed-savings]');
    if (!root) return;

    var form = root.querySelector('form');
    var money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

    function val(name) {
      var el = form.elements.namedItem(name);
      if (!el || el.value === '') return null;
      var n = Number(el.value);
      return isFinite(n) && n >= 0 ? n : null;
    }

    function out(name, text) {
      var el = root.querySelector('[data-out="' + name + '"]');
      if (el) el.textContent = text;
    }

    function update() {
      var bags = val('bags');
      var pallet = val('pallet');
      var single = val('single');
      var runs = val('runs');
      var runCost = val('runCost');
      var waste = val('waste');
      var hardware = val('hardware');

      var bulk = bags !== null && pallet !== null && single !== null ? bags * (single - pallet) : null;
      var trips = runs !== null && runCost !== null ? runs * runCost : null;
      var caught = waste !== null && pallet !== null ? waste * pallet : null;

      out('bulk', bulk === null ? '—' : money.format(bulk));
      out('trips', trips === null ? '—' : money.format(trips));
      out('waste', caught === null ? '—' : money.format(caught));

      var parts = [bulk, trips, caught].filter(function (x) { return x !== null; });
      var total = parts.length ? parts.reduce(function (a, b) { return a + b; }, 0) : null;
      out('total', total === null ? '—' : money.format(total));

      var note = '';
      if (total !== null && parts.length < 3) note = 'Total counts only the levers you have filled in.';
      if (bulk !== null && bulk < 0) note = 'The pallet price is higher than the store price, so buying by the pallet costs more here.';

      if (hardware !== null && total !== null && total > 0) {
        var months = hardware / (total / 12);
        out('payback', months < 1 ? 'under 1 month' : months.toFixed(1) + ' months');
      } else {
        out('payback', '—');
      }
      out('note', note);
    }

    form.addEventListener('input', update);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    update();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
