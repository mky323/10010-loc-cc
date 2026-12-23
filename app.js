/* 节点雷达 · 前端逻辑 */
(function () {
  'use strict';

  var S = window.SITE || {};
  var VPS = window.VPS_PLANS || [];
  var APS = window.AIRPORTS || [];
  var AI = window.AI_PRODUCTS || [];
  var FREE = window.FREE_PICKS || [];
  var TIPS = window.VPS_TIPS || [];
  var QUICK = window.QUICK || [{ id: 'all', label: '全部' }];
  var BRANDS = window.BRANDS || [{ id: 'all', label: '全部厂商' }];
  var BANDS = window.PRICE_BANDS || [{ id: 'all', label: '全部价位' }];
  var RATE = S.usdCny || 7.1;

  var $ = function (id) { return document.getElementById(id); };

  /* ---------- 工具 ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  var CYCLE = { year: '年付', quarter: '季付', month: '月付' };
  function sym(cur) { return cur === 'CNY' ? '¥' : '$'; }
  function money(p) {
    var n = p.price;
    var txt = sym(p.cur) + (n % 1 === 0 ? n : n.toFixed(2));
    return { main: txt, cycle: '/' + (CYCLE[p.cycle] || '月') };
  }
  function yearlyCny(p) {
    var mult = p.cycle === 'year' ? 1 : p.cycle === 'quarter' ? 4 : 12;
    var cny = p.cur === 'CNY' ? p.price * mult : p.price * mult * RATE;
    return Math.round(cny);
  }
  function affOf(p) {
    return (S.aff && S.aff[p.brand]) || '#';
  }
  function brandLabel(p) { return p.brandName || p.brand; }

  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- 站点文案 ---------- */
  if (S.name) {
    $('brand-name').textContent = S.name;
    document.title = S.name + ' · VPS 精选 / 机场推荐 / AI 代充';
  }
  if (S.tagline) $('brand-tag').textContent = S.tagline;
  $('stamp').textContent = '更新于 ' + (S.updated || '—');
  $('foot-updated').textContent = S.updated || '—';
  if (S.radar && S.radar.url) {
    var cta = $('radar-cta');
    cta.href = S.radar.url;
    $('foot-radar').href = S.radar.url;
    $('foot-radar').textContent = S.radar.name || '羊毛雷达';
  }
  if (S.url) {
    try { $('foot-brand').textContent = S.url.replace(/^https?:\/\//, '').replace(/\/$/, ''); } catch (e) { }
  }

  /* ---------- 统计 ---------- */
  $('rail-stats').innerHTML = [
    ['hot', VPS.length, '在售套餐'],
    ['soon', APS.length, '机场直达'],
    ['free', AI.length, '代充品类'],
    ['risk', FREE.length, '免费入口']
  ].map(function (s) {
    return '<div class="stat ' + s[0] + '"><u>' + s[1] + '</u><span>' + s[2] + '</span></div>';
  }).join('');

  $('n-vps').textContent = VPS.length;
  $('n-airports').textContent = APS.length;
  $('n-ai').textContent = AI.length;
  $('n-free').textContent = FREE.length;

  /* ---------- 筛选状态 ---------- */
  var state = { q: '', quick: 'all', brand: 'all', band: 'all', sort: 'rec', apSort: 'rec' };

  /* ---------- VPS 套餐行 ---------- */
  var planNodes = [];
  $('vps-box').innerHTML = '';
  VPS.forEach(function (p, idx) {
    var m = money(p);
    var yc = yearlyCny(p);
    var el = document.createElement('article');
    el.className = 'plan';
    el.setAttribute('data-open', '0');
    el.setAttribute('data-brand', p.brand);
    el.setAttribute('data-pb', p.pb || 'mid');
    el.setAttribute('data-q', (p.q || []).join(' '));
    el.setAttribute('data-year', String(yc));
    el.setAttribute('data-idx', String(idx));
    el.setAttribute('data-search', [
      brandLabel(p), p.title, p.cpu, p.mem, p.disk, p.traffic, p.line, p.region,
      (p.tags || []).join(' '), p.note
    ].join(' ').toLowerCase());

    var sub = CYCLE[p.cycle] || '月付';
    var sub2 = p.cycle === 'year' ? ' · ≈¥' + yc : '';

    el.innerHTML =
      '<div class="plan-head">' +
        '<button class="plan-toggle" type="button" aria-expanded="false">' +
          '<span class="pr' + (p.hot ? ' hot' : '') + '"><b>' + esc(m.main) + '</b><span>' + esc(sub + sub2) + '</span></span>' +
          '<span class="plan-main">' +
            '<strong><i>' + esc(brandLabel(p)) + '</i>' + esc(p.title) + '</strong>' +
            '<span class="specs">' +
              '<em>' + esc(p.cpu) + '</em><em>' + esc(p.mem) + '</em><em>' + esc(p.disk) + '</em>' +
              '<em>' + esc(p.traffic) + '</em><em>' + esc(p.line) + '</em><em>' + esc(p.region) + '</em>' +
            '</span>' +
            '<span class="row-tags">' + (p.tags || []).map(function (t) {
              return '<span class="tag">' + esc(t) + '</span>';
            }).join('') + '</span>' +
          '</span>' +
        '</button>' +
        '<div class="plan-act">' +
          '<a class="btn-buy" href="' + esc(affOf(p)) + '" target="_blank" rel="noopener noreferrer nofollow sponsored">前往购买 →</a>' +
          '<span class="plan-chev" aria-hidden="true">▼</span>' +
        '</div>' +
      '</div>' +
      '<div class="plan-body">' +
        '<p>' + esc(p.note) + '</p>' +
        '<p class="meta">' + esc(p.cpu + ' · ' + p.mem + ' · ' + p.disk + ' · ' + p.traffic + ' · ' + p.line) +
          ' · 参考价整理于 ' + esc(S.updated || '') + '，以商家结算页为准</p>' +
      '</div>';

    planNodes.push({ el: el, plan: p, idx: idx });
    $('vps-box').appendChild(el);
  });

  function matchesQuick(node, list) {
    if (state.quick === 'all') return true;
    var q = (node.getAttribute('data-q') || '').split(' ');
    return q.indexOf(state.quick) >= 0;
  }
  function matchesText(node) {
    if (!state.q) return true;
    return (node.getAttribute('data-search') || '').indexOf(state.q) >= 0;
  }

  function applyVPS() {
    var shown = [];
    planNodes.forEach(function (n) {
      var ok = matchesText(n.el) && matchesQuick(n.el);
      if (ok && state.brand !== 'all') ok = n.plan.brand === state.brand;
      if (ok && state.band !== 'all') ok = (n.plan.pb || 'mid') === state.band;
      n.el.hidden = !ok;
      if (ok) shown.push(n);
    });
    if (state.sort !== 'rec') {
      shown.sort(function (a, b) {
        var ya = +a.el.getAttribute('data-year'), yb = +b.el.getAttribute('data-year');
        return state.sort === 'asc' ? ya - yb : yb - ya;
      });
    } else {
      shown.sort(function (a, b) { return a.idx - b.idx; });
    }
    var box = $('vps-box');
    shown.forEach(function (n) { box.appendChild(n.el); });

    $('vps-count').textContent = '显示 ' + shown.length + ' / ' + planNodes.length + ' 个套餐' +
      (state.q ? ' · 关键词「' + state.q + '」' : '');
    $('vps-empty').hidden = shown.length > 0;
  }

  /* ---------- 机场卡片 ---------- */
  var apNodes = [];
  APS.forEach(function (a, idx) {
    var el = document.createElement('article');
    el.className = 'apx reveal' + (a.hot ? ' apx-top' : '');
    el.setAttribute('data-q', (a.q || []).join(' '));
    el.setAttribute('data-price', String(a.priceCny || 999));
    el.setAttribute('data-idx', String(idx));
    el.setAttribute('data-search', [a.name, a.desc, a.line, a.best, (a.tags || []).join(' '), a.price]
      .join(' ').toLowerCase());

    var codeHTML = a.code
      ? '<button class="code" type="button" data-code="' + esc(a.code) + '" title="点击复制邀请码"><em>邀请码</em> ' + esc(a.code) + '</button>'
      : '';

    el.innerHTML =
      '<div class="apx-head">' +
        '<span class="ini" aria-hidden="true">' + esc(a.icon || '🛰') + '</span>' +
        '<h3>' + esc(a.name) + (a.hot ? '<span class="hot">热门</span>' : '') + '</h3>' +
        '<span class="apx-price">' + esc(a.price) + '</span>' +
      '</div>' +
      '<p class="apx-desc">' + esc(a.desc) + '</p>' +
      '<div class="apx-meta">' +
        '<span>线路 · <b>' + esc(a.line) + '</b></span>' +
        '<span>适合 · <b>' + esc(a.best) + '</b></span>' +
      '</div>' +
      '<div class="apx-tags">' + (a.tags || []).map(function (t) {
        return '<span class="tag free">' + esc(t) + '</span>';
      }).join('') + '</div>' +
      '<div class="apx-act">' +
        codeHTML +
        '<a class="btn-buy" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer nofollow sponsored">前往注册 →</a>' +
      '</div>';

    apNodes.push({ el: el, ap: a, idx: idx });
    $('ap-box').appendChild(el);
  });

  function applyAP() {
    var shown = [];
    apNodes.forEach(function (n) {
      var ok = matchesText(n.el) && matchesQuick(n.el);
      n.el.hidden = !ok;
      if (ok) shown.push(n);
    });
    shown.sort(function (a, b) {
      if (state.apSort === 'price') return (+a.el.getAttribute('data-price')) - (+b.el.getAttribute('data-price'));
      return a.idx - b.idx;
    });
    var box = $('ap-box');
    shown.forEach(function (n) { box.appendChild(n.el); });

    $('ap-count').textContent = '显示 ' + shown.length + ' / ' + apNodes.length + ' 家机场' +
      (state.q ? ' · 关键词「' + state.q + '」' : '');
    $('ap-empty').hidden = shown.length > 0;
  }

  /* ---------- 免费雷达卡片 ---------- */
  FREE.forEach(function (f) {
    var el = document.createElement('article');
    el.className = 'free-card reveal' + (f.top ? ' top' : '');
    el.setAttribute('data-search', (f.name + ' ' + f.desc + ' ' + (f.tag || '')).toLowerCase());
    var isRadar = /look-ai\.loc\.cc/i.test(f.url || '');
    var ctaText = isRadar ? '在羊毛雷达查看 →' : '前往官网领取 →';
    var srcText = isRadar ? '实时同步' : '官网直达';
    el.innerHTML =
      '<div class="free-face" aria-hidden="true">' + esc(f.icon || '🎁') + '</div>' +
      '<div><h3>' + esc(f.name) + (f.tag ? '<span class="tag due">' + esc(f.tag) + '</span>' : '') + '</h3>' +
      '<p>' + esc(f.desc) + '</p></div>' +
      '<div class="free-act"><a class="btn-buy" href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer">' + ctaText + '</a>' +
      '<span class="tag src">' + srcText + '</span></div>';
    $('free-box').appendChild(el);
  });

  function applyFREE() {
    $('free-box').querySelectorAll('.free-card').forEach(function (c) {
      c.hidden = !matchesText(c);
    });
  }

  /* ---------- AI 代充卡片 ---------- */
  function contactLink(key) {
    return (S.contact && S.contact[key]) || '';
  }
  var AI_CTA = contactLink('tgService');
  AI.forEach(function (p, i) {
    var el = document.createElement('article');
    el.className = 'ai-card reveal' + (p.hot ? ' top' : '');
    var cta = AI_CTA
      ? '<a class="btn-buy" href="' + esc(AI_CTA) + '" target="_blank" rel="noopener noreferrer">联系客服下单 →</a>'
      : '<button class="btn-buy" type="button" data-pending="1">联系客服下单 →</button>';
    el.innerHTML =
      '<h3><span class="face" aria-hidden="true">' + esc(p.icon || '✨') + '</span>' + esc(p.name) + '</h3>' +
      '<div class="ai-kinds">' + (p.kinds || []).map(function (k) {
        return '<span class="tag' + (/成品|独享/.test(k) ? ' edu' : ' due') + '">' + esc(k) + '</span>';
      }).join('') + '</div>' +
      '<ul>' + (p.bullets || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
      '<p class="ai-price">' + esc(p.priceNote || '联系客服询当日价') + '</p>' +
      '<p class="ai-feat">人工一对一 · 正规渠道 · 质保售后</p>' +
      cta;
    $('ai-box').appendChild(el);
  });

  /* ---------- 客服按钮 ---------- */
  var CONTACTS = [
    { key: 'tgService', label: 'TG 客服', icon: '✈️', primary: true },
    { key: 'tgGroup', label: 'TG 群组', icon: '👥', primary: false },
    { key: 'waService', label: 'WhatsApp 客服', icon: '💬', primary: false },
    { key: 'waChannel', label: 'WhatsApp 公告', icon: '📣', primary: false }
  ];
  $('contact-acts').innerHTML = CONTACTS.map(function (c) {
    var url = contactLink(c.key);
    var cls = 'contact-btn' + (c.primary ? ' primary' : '');
    if (url) {
      return '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
        c.icon + ' ' + c.label + '</a>';
    }
    return '<button class="' + cls + ' is-pending" type="button" data-pending="1">' +
      c.icon + ' ' + c.label + '</button>';
  }).join('');

  /* 已配置的 TG / WhatsApp 账号直接写在面板里，方便用户搜索添加 */
  (function paintContacts() {
    var bits = [];
    var tg = contactLink('tgService').match(/t\.me\/([A-Za-z0-9_]+)/);
    if (tg) bits.push('Telegram 客服：@' + tg[1]);
    var wa = contactLink('waService').match(/wa\.me\/(\d+)/);
    if (wa) bits.push('WhatsApp：+' + wa[1]);
    if (bits.length) $('contact-note').textContent = bits.join(' · ');
  })();

  /* ---------- 选机提示 ---------- */
  $('vps-tips').innerHTML = TIPS.map(function (t, i) {
    return '<li><i>' + (i + 1) + '</i><span>' + esc(t) + '</span></li>';
  }).join('');

  /* ---------- 顶部快捷筛选 ---------- */
  function quickCount(id) {
    if (id === 'all') return VPS.length + APS.length;
    var n = 0;
    planNodes.forEach(function (x) { if ((x.el.getAttribute('data-q') || '').split(' ').indexOf(id) >= 0) n++; });
    apNodes.forEach(function (x) { if ((x.el.getAttribute('data-q') || '').split(' ').indexOf(id) >= 0) n++; });
    return n;
  }
  $('quick').innerHTML = QUICK.map(function (f) {
    return '<button class="chip' + (f.id === state.quick ? ' on' : '') + '" type="button" data-f="' + esc(f.id) + '">' +
      esc(f.label) + '<u>' + quickCount(f.id) + '</u></button>';
  }).join('');

  /* ---------- VPS 厂商 / 价位 ---------- */
  function brandCount(id) {
    return id === 'all' ? VPS.length : VPS.filter(function (p) { return p.brand === id; }).length;
  }
  $('vps-brands').innerHTML = BRANDS.map(function (b) {
    return '<button class="chip' + (b.id === state.brand ? ' on' : '') + '" type="button" data-brand="' + esc(b.id) + '">' +
      esc(b.label) + '<u>' + brandCount(b.id) + '</u></button>';
  }).join('');
  function bandCount(id) {
    return id === 'all' ? VPS.length : VPS.filter(function (p) { return (p.pb || 'mid') === id; }).length;
  }
  $('vps-price').innerHTML = BANDS.map(function (b) {
    return '<button class="chip' + (b.id === state.band ? ' on' : '') + '" type="button" data-band="' + esc(b.id) + '">' +
      esc(b.label) + '<u>' + bandCount(b.id) + '</u></button>';
  }).join('');

  /* ---------- 事件 ---------- */
  $('quick').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.quick = b.getAttribute('data-f');
    this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
    applyVPS(); applyAP();
  });
  $('vps-brands').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.brand = b.getAttribute('data-brand');
    this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
    applyVPS();
  });
  $('vps-price').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.band = b.getAttribute('data-band');
    this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
    applyVPS();
  });
  $('vps-sorts').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    state.sort = b.getAttribute('data-sort');
    this.querySelectorAll('button').forEach(function (c) { c.classList.toggle('on', c === b); });
    applyVPS();
  });
  $('ap-sorts').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    state.apSort = b.getAttribute('data-sort');
    this.querySelectorAll('button').forEach(function (c) { c.classList.toggle('on', c === b); });
    applyAP();
  });

  var qTimer;
  $('q').addEventListener('input', function (e) {
    var v = e.target.value.trim().toLowerCase();
    clearTimeout(qTimer);
    qTimer = setTimeout(function () {
      state.q = v;
      applyVPS(); applyAP(); applyFREE();
    }, 120);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== $('q')) { e.preventDefault(); $('q').focus(); }
    if (e.key === 'Escape' && document.activeElement === $('q')) {
      $('q').value = ''; state.q = ''; applyVPS(); applyAP(); applyFREE(); $('q').blur();
    }
  });

  /* 套餐展开 */
  $('vps-box').addEventListener('click', function (e) {
    var btn = e.target.closest('.plan-toggle');
    if (!btn) return;
    var row = btn.closest('.plan');
    var open = row.getAttribute('data-open') === '1';
    row.setAttribute('data-open', open ? '0' : '1');
    btn.setAttribute('aria-expanded', open ? 'false' : 'true');
  });

  /* 复制邀请码 / 待配置客服 */
  document.addEventListener('click', function (e) {
    var code = e.target.closest('.code');
    if (code) {
      var v = code.getAttribute('data-code');
      var done = function () { toast('邀请码已复制：' + v + '（注册时填入即可）'); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(v).then(done).catch(fallback);
      } else { fallback(); }
      function fallback() {
        try {
          var ta = document.createElement('textarea');
          ta.value = v; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select(); document.execCommand('copy');
          document.body.removeChild(ta); done();
        } catch (err) { toast('邀请码：' + v); }
      }
      return;
    }
    var pending = e.target.closest('[data-pending]');
    if (pending) { toast('客服通道配置中，请稍候'); }
  });

  /* ---------- 折叠 ---------- */
  document.querySelectorAll('.fold').forEach(function (btn) {
    var id = btn.getAttribute('data-fold');
    var sec = $(id);
    var saved = null;
    try { saved = localStorage.getItem('nr_sec_' + id); } catch (err) { }
    if (saved === '0') {
      sec.setAttribute('data-open', '0');
      btn.textContent = '展开';
      btn.setAttribute('aria-expanded', 'false');
    }
    btn.addEventListener('click', function () {
      var open = sec.getAttribute('data-open') !== '0';
      sec.setAttribute('data-open', open ? '0' : '1');
      btn.textContent = open ? '展开' : '收起';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      try { localStorage.setItem('nr_sec_' + id, open ? '0' : '1'); } catch (err) { }
    });
  });

  /* ---------- 主题 ---------- */
  var root = document.documentElement;
  function paintTheme(t) {
    root.setAttribute('data-theme', t);
    $('theme-label').textContent = t === 'light' ? '日间' : '夜间';
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f6f4ef' : '#0a0d16');
  }
  var storedTheme = null;
  try { storedTheme = localStorage.getItem('nr_theme'); } catch (err) { }
  paintTheme(storedTheme === 'light' ? 'light' : 'dark');
  $('theme-btn').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    paintTheme(next);
    try { localStorage.setItem('nr_theme', next); } catch (err) { }
  });

  /* ---------- 滚动显现 ---------- */
  var revealIO = null;
  function observeReveal() {
    var nodes = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px' });
    }
    nodes.forEach(function (n) { revealIO.observe(n); });
  }

  /* ---------- 导航高亮 ---------- */
  var links = [].slice.call(document.querySelectorAll('.rail-nav a'));
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === en.target.id); });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    links.forEach(function (a) {
      var el = $(a.getAttribute('data-nav'));
      if (el) navIO.observe(el);
    });
  }

  /* ---------- 首屏渲染 ---------- */
  applyVPS();
  applyAP();
  applyFREE();
  observeReveal();
})();
