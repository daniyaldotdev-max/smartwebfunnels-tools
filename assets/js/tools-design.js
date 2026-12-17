/**
 * Colour checker, image compressor, and brief builder tools.
 * Source logic from smartwebfunnels theme assets/js/tools-design.js
 */
(function () {
	var root = document.querySelector('[data-tool]');
	if (!root || ['colour', 'image', 'brief'].indexOf(root.dataset.tool) < 0) return;
	var form = root.querySelector('form'), out = root.querySelector('[data-out]'), kind = root.dataset.tool;
	var el = function (tag, text, cls) {
		var e = document.createElement(tag);
		if (text) e.textContent = text;
		if (cls) e.className = cls;
		return e;
	};
	var flash = function (b, t) {
		var l = b.dataset.l || (b.dataset.l = b.textContent);
		b.textContent = t;
		setTimeout(function () { b.textContent = l; }, 1600);
	};
	var clip = function (text, b) {
		if (!navigator.clipboard) return flash(b, 'Select to copy');
		navigator.clipboard.writeText(text).then(function () { flash(b, 'Copied'); }, function () { flash(b, 'Select to copy'); });
	};

	var rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); };
	var hex = function (c) { return '#' + c.map(function (v) { return Math.round(v).toString(16).padStart(2, '0'); }).join(''); };
	var mix = function (a, b, t) {
		var x = rgb(a), y = rgb(b);
		return hex(x.map(function (v, i) { return v + (y[i] - v) * t; }));
	};
	var lum = function (h) {
		var c = rgb(h).map(function (v) {
			v /= 255;
			return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
		});
		return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
	};
	var ratio = function (a, b) {
		var x = lum(a), y = lum(b);
		return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
	};
	var nearest = function (c, bg) {
		for (var t = 0.02; t <= 1; t += 0.02) {
			var d = mix(c, '#000000', t), l = mix(c, '#ffffff', t);
			if (ratio(d, bg) >= 4.5) return d;
			if (ratio(l, bg) >= 4.5) return l;
		}
		return null;
	};

	function syncHex(t) {
		var n = t && t.name;
		if (!n) return;
		if (/_hex$/.test(n)) {
			var v = t.value.trim();
			if (v.charAt(0) !== '#') v = '#' + v;
			if (/^#[0-9a-f]{6}$/i.test(v)) form.elements[n.replace('_hex', '')].value = v.toLowerCase();
		} else if (form.elements[n + '_hex']) {
			form.elements[n + '_hex'].value = t.value.toUpperCase();
		}
	}

	function colour() {
		var brand = form.elements.brand.value, text = form.elements.text.value, bg = form.elements.bg.value;
		var onBrand = ratio('#ffffff', brand) >= ratio('#16122f', brand) ? '#ffffff' : '#16122f';
		var page = root.querySelector('[data-page]'), btn = root.querySelector('[data-btn]');
		page.style.background = bg;
		page.style.color = text;
		btn.style.background = brand;
		btn.style.color = onBrand;
		var list = root.querySelector('[data-checks]');
		list.textContent = '';
		[['Body text on background', text, bg], ['Brand colour used as text', brand, bg], ['Button text on brand colour', onBrand, brand]].forEach(function (p) {
			var r = ratio(p[1], p[2]), fix = r < 4.5 ? nearest(p[1], p[2]) : null;
			var li = el('li'), w = el('span', p[0], 'w');
			if (fix) {
				var em = el('em', 'Try ' + fix + ' instead');
				w.appendChild(em);
			}
			li.appendChild(el('span', (Math.floor(r * 100) / 100) + ':1', 'r'));
			li.appendChild(w);
			li.appendChild(el('span', r >= 4.5 ? 'Passes' : r >= 3 ? 'Large text only' : 'Fails', 'pill ' + (r >= 4.5 ? 'ok' : r >= 3 ? 'mid' : 'bad')));
			list.appendChild(li);
		});
		var shades = [0.9, 0.75, 0.5, 0.25].map(function (t) { return mix(brand, '#ffffff', t); })
			.concat(brand, mix(brand, '#000000', 0.2), mix(brand, '#000000', 0.4));
		var box = root.querySelector('[data-shades]');
		box.textContent = '';
		shades.forEach(function (s) {
			var b = el('button', s.slice(1).toUpperCase());
			b.type = 'button';
			b.style.background = s;
			b.style.color = lum(s) > 0.4 ? '#16122f' : '#fff';
			b.title = 'Copy ' + s;
			b.addEventListener('click', function () { clip(s, b); });
			box.appendChild(b);
		});
		out.textContent = ':root {\n  --brand: ' + brand + ';\n  --text: ' + text + ';\n  --background: ' + bg + ';\n' +
			shades.map(function (s, i) { return '  --brand-' + (i + 1) * 100 + ': ' + s + ';'; }).join('\n') + '\n}';
	}

	function load(file, done, fail) {
		var img = new Image(), url = URL.createObjectURL(file);
		img.onload = function () { URL.revokeObjectURL(url); done(img); };
		img.onerror = function () { URL.revokeObjectURL(url); if (fail) fail(); };
		img.src = url;
	}

	function fromLogo(file) {
		load(file, function (img) {
			var c = el('canvas');
			c.width = c.height = 80;
			var x = c.getContext('2d');
			x.drawImage(img, 0, 0, 80, 80);
			var d = x.getImageData(0, 0, 80, 80).data, seen = {}, best = null;
			for (var i = 0; i < d.length; i += 4) {
				var p = [d[i], d[i + 1], d[i + 2]], spread = Math.max.apply(null, p) - Math.min.apply(null, p);
				if (d[i + 3] < 200 || spread < 30) continue;
				var k = p.map(function (v) { return v >> 5; }).join();
				var b = seen[k] || (seen[k] = { n: 0, s: [0, 0, 0] });
				b.n++;
				p.forEach(function (v, j) { b.s[j] += v; });
				if (!best || b.n > best.n) best = b;
			}
			if (best) {
				form.elements.brand.value = hex(best.s.map(function (v) { return v / best.n; }));
				syncHex(form.elements.brand);
				colour();
			}
		});
	}

	var urls = [];
	function images() {
		var list = root.querySelector('[data-files]'), total = root.querySelector('[data-total]'), files = [].slice.call(form.elements.files.files, 0, 20);
		if (!files.length) return;
		urls.forEach(URL.revokeObjectURL);
		urls = [];
		list.textContent = '';
		total.hidden = true;
		var max = +form.elements.width.value, q = +form.elements.quality.value, before = 0, after = 0, pending = files.length;
		var kb = function (n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.ceil(n / 1024) + ' KB'; };
		var finish = function () {
			if (--pending || !after) return;
			total.hidden = false;
			total.textContent = 'You saved ' + kb(before - after) + ' (' + Math.round((1 - after / before) * 100) + '% smaller)';
		};
		files.forEach(function (f) {
			var li = el('li');
			li.appendChild(el('span', f.name, 'fn'));
			li.appendChild(el('span', 'Working', 'fs'));
			list.appendChild(li);
			var note = function (t) { li.querySelector('.fs').textContent = t; finish(); };
			load(f, function (img) {
				var s = Math.min(1, max / img.naturalWidth), c = el('canvas');
				c.width = Math.max(1, Math.round(img.naturalWidth * s));
				c.height = Math.max(1, Math.round(img.naturalHeight * s));
				c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
				var save = function (blob) {
					if (!blob) return note('Could not be read');
					if (blob.size >= f.size) return note('Already well compressed, keep your original');
					var ext = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }[blob.type];
					var a = el('a', 'Download ' + ext.toUpperCase(), 'tool-btn');
					a.href = URL.createObjectURL(blob);
					urls.push(a.href);
					a.download = f.name.replace(/\.[^.]+$/, '') + '.' + ext;
					var pct = Math.round((1 - blob.size / f.size) * 100);
					li.querySelector('.fs').textContent = kb(f.size) + ' to ' + kb(blob.size) + ', ' + c.width + ' px wide';
					li.querySelector('.fn').appendChild(el('span', pct + '% smaller', 'pill ok'));
					li.appendChild(a);
					before += f.size;
					after += blob.size;
					finish();
				};
				c.toBlob(function (blob) {
					if (blob && blob.type === 'image/webp') return save(blob);
					c.toBlob(save, f.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', q);
				}, 'image/webp', q);
			}, function () { note('Could not be read'); });
		});
	}

	function brief() {
		var l = ['WEBSITE PROJECT BRIEF', ''];
		[].forEach.call(form.elements, function (f) {
			if (f.name) l.push(f.name + ':', f.value.trim() || '(to be decided)', '');
		});
		out.textContent = l.join('\n');
	}

	var drop = root.querySelector('.drop');
	if (drop && kind === 'image') {
		['dragenter', 'dragover'].forEach(function (n) {
			drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.add('over'); });
		});
		['dragleave', 'drop'].forEach(function (n) {
			drop.addEventListener(n, function (e) { e.preventDefault(); drop.classList.remove('over'); });
		});
		drop.addEventListener('drop', function (e) {
			if (e.dataTransfer.files.length) {
				form.elements.files.files = e.dataTransfer.files;
				images();
			}
		});
	}

	form.addEventListener('change', function (e) {
		if (kind === 'image') images();
		else if (e.target.name === 'logo' && e.target.files[0]) fromLogo(e.target.files[0]);
	});
	if (kind !== 'image') {
		form.addEventListener('input', function (e) {
			if (kind === 'colour') { syncHex(e.target); colour(); }
			else brief();
		});
	}
	var copy = root.querySelector('[data-copy]');
	if (copy) copy.addEventListener('click', function () { clip(out.textContent, copy); });
	var dl = root.querySelector('[data-download]');
	if (dl) dl.addEventListener('click', function () {
		var a = el('a');
		a.href = URL.createObjectURL(new Blob([out.textContent], { type: 'text/plain' }));
		a.download = 'website-brief.txt';
		document.body.appendChild(a);
		a.click();
		a.remove();
	});
	if (kind === 'colour') colour();
	if (kind === 'brief') brief();
})();
