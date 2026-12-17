/**
 * Website cost calculator.
 * Source logic from smartwebfunnels theme assets/js/site.js
 * Prices mirror published Starter / Growth packages and care plans.
 */
(function () {
	var box = document.querySelector('[data-calc]');
	if (!box) return;
	var d = JSON.parse(box.dataset.calc);
	var f = box.querySelector('form');
	var money = function (n) { return 'A$' + n.toLocaleString('en-AU'); };
	var out = function (k) { return box.querySelector('[data-out=' + k + ']'); };

	function run() {
		var v = function (n) { return f.querySelector('input[name=' + n + ']:checked').value; };
		var store = v('sell') === 'yes', custom = v('extra') === 'yes', big = v('pages') === 'l';
		var growth = store || custom || v('pages') !== 's' || v('site') === 're';
		var base = growth ? d.growth : d.starter;
		out('project').textContent = (store || custom || big ? 'From ' : '') + money(base);
		out('plan').textContent = store || custom || big
			? 'Custom project, quoted after a short call'
			: (growth ? 'Fits our Growth package' : 'Fits our Starter package');
		var c = null;
		var s = v('support');
		if (s !== 'self' && d.care.length) c = d.care[store ? 2 : (s === 'full' ? 1 : 0)] || d.care[0];
		out('care').textContent = c ? c.name + ', ' + money(c.price) + ' a month' : 'None';
		out('year').textContent = money(base + (c ? c.price * 12 : 0));
		var why = [];
		if (v('pages') !== 's') why.push('more than 5 pages');
		if (v('site') === 're') why.push('moving content and redirects');
		if (store) why.push('an online store');
		if (custom) why.push('custom features');
		out('note').textContent = why.length
			? 'What raises the starting price: ' + why.join(', ') + '.'
			: 'A small new website is the simplest and lowest-cost project.';
	}

	f.addEventListener('change', run);
	run();
})();
