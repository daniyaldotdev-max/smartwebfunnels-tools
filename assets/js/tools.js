/**
 * Schema, robots.txt, and Google snippet tools.
 * Source logic from smartwebfunnels theme assets/js/tools.js
 */
(function () {
	var root = document.querySelector('[data-tool]');
	if (!root || ['schema', 'robots', 'snippet'].indexOf(root.dataset.tool) < 0) return;
	var form = root.querySelector('form'), out = root.querySelector('[data-out]'), kind = root.dataset.tool;
	var val = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ''; };

	function schema() {
		var d = { '@context': 'https://schema.org', '@type': val('type'), name: val('name') || 'Your business name' };
		if (val('url')) d.url = val('url');
		if (val('telephone')) d.telephone = val('telephone');
		var a = { '@type': 'PostalAddress' };
		[['street', 'streetAddress'], ['city', 'addressLocality'], ['state', 'addressRegion'], ['postcode', 'postalCode']].forEach(function (p) {
			if (val(p[0])) a[p[1]] = val(p[0]);
		});
		if (Object.keys(a).length > 1) { a.addressCountry = 'AU'; d.address = a; }
		var areas = val('areas').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
		if (areas.length) d.areaServed = areas;
		if (val('hours')) d.openingHours = val('hours');
		return '<script type="application/ld+json">\n' + JSON.stringify(d, null, 2).replace(/</g, '\\u003c') + '\n<\/script>';
	}

	function robots() {
		var l = ['User-agent: *'];
		if (form.elements.wp.checked) l.push('Disallow: /wp-admin/', 'Allow: /wp-admin/admin-ajax.php');
		else l.push('Disallow:');
		form.querySelectorAll('[name=bot]:checked').forEach(function (b) {
			l.push('', 'User-agent: ' + b.value, 'Disallow: /');
		});
		if (val('sitemap')) l.push('', 'Sitemap: ' + val('sitemap'));
		return l.join('\n') + '\n';
	}

	function snippet() {
		var cut = function (s, n) { return s.length > n ? s.slice(0, n).trim() + ' ...' : s; };
		var set = function (k, t) { root.querySelector('[data-serp=' + k + ']').textContent = t; };
		var u = val('url') || 'https://example.com.au/', host = u;
		try { host = new URL(u).hostname.replace(/^www\./, ''); } catch (e) {}
		set('url', u); set('host', host); set('fav', host.charAt(0) || 'S');
		set('title', cut(val('title') || 'Your page title appears here', 60));
		set('desc', cut(val('desc') || 'Your meta description appears here.', 155));
		[['title', 'Title', 30, 60], ['desc', 'Description', 70, 155]].forEach(function (m) {
			var n = val(m[0]).length, box = root.querySelector('[data-meter=' + m[0] + ']');
			var note = !n ? 'not written yet' : n < m[2] ? 'a little short, you have room to say more' : n > m[3] ? 'too long, likely to be cut off' : 'good length';
			box.querySelector('p').textContent = m[1] + ': ' + n + ' characters, ' + note;
			box.querySelector('i').style.width = Math.min(100, n / m[3] * 100) + '%';
			box.classList.toggle('ok', n >= m[2] && n <= m[3]);
			box.classList.toggle('bad', n > m[3]);
		});
	}

	function render() {
		if (kind === 'snippet') snippet();
		else out.textContent = kind === 'schema' ? schema() : robots();
	}

	form.addEventListener('input', render);
	form.addEventListener('change', render);
	var btn = root.querySelector('[data-copy]');
	if (btn) btn.addEventListener('click', function () {
		var label = btn.textContent;
		var done = function (t) { btn.textContent = t; setTimeout(function () { btn.textContent = label; }, 1600); };
		if (!navigator.clipboard) return done('Select the code to copy');
		navigator.clipboard.writeText(out.textContent).then(function () { done('Copied'); }, function () { done('Select the code to copy'); });
	});
	render();
})();
