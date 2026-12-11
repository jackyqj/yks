/* YKS static site — header, mobile menu, scroll reveal, contact form (Formspree) */
(() => {
  // JS is running → enable progressive reveal (no-JS keeps content visible)
  document.documentElement.classList.add('js');

  // 1) Header scroll state
  const header = document.querySelector('.site-header');
  const onScrollHeader = () => header.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  // 2) Mobile menu toggle
  const menuBtn = document.querySelector('.menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (menuBtn && mobileMenu) {
    const setMenuIcon = (open) => {
      menuBtn.innerHTML = open
        ? '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'
        : '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
      menuBtn.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    };
    const closeMenu = () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      setMenuIcon(false);
    };
    const openMenu = () => {
      mobileMenu.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
      setMenuIcon(true);
    };
    menuBtn.addEventListener('click', () => {
      if (mobileMenu.classList.contains('open')) closeMenu();
      else openMenu();
    });
    // close on link click
    mobileMenu.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMenu();
    });
    // close when rotating/resizing to desktop nav
    window.addEventListener('resize', () => {
      if (window.matchMedia('(min-width:820px)').matches) closeMenu();
    }, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // 3) Active nav highlight on scroll
  const navLinks = document.querySelectorAll('.nav a[href^="#"], .mobile-menu a[href^="#"]');
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const onScrollActive = () => {
    let current = 'services';
    sections.forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.top <= 120 && r.bottom > 120) current = s.id;
    });
    navLinks.forEach((l) => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
      if (l.getAttribute('href') === '#' + current) l.setAttribute('aria-current', 'page');
      else l.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', onScrollActive, { passive: true });
  onScrollActive();

  // 4) Scroll reveal (IntersectionObserver)
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el, i) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('visible'); return; }
    if (i > 0) el.style.transitionDelay = Math.min(i * 0.05, 0.35) + 's';
    io.observe(el);
  });
  // Safety net: never leave content hidden. If IO hasn't revealed by ~1s, show all.
  setTimeout(() => {
    revealEls.forEach((el) => el.classList.add('visible'));
  }, 1200);

  // 5) Contact form via Formspree (vanilla fetch; endpoint from body[data-formspree])
  // IMPORTANT: select the <form>, not the inner .form div — submit only fires on <form>.
  const form = document.querySelector('form.contact-form');
  const FORMSPREE_ID = document.body.dataset.formspree;
  if (form && FORMSPREE_ID && FORMSPREE_ID !== 'YOUR_FORMSPREE_ID') {
    const errBox = form.querySelector('.form-error');
    const statusBox = document.getElementById('form-success');
    const errText = form.querySelector('.form-error-text');
    const btn = form.querySelector('button[type=submit]');
    const originalBtn = btn.innerHTML;

    const showError = (msg) => {
      errText.textContent = msg;
      errBox.classList.add('show');
      errBox.style.display = 'flex';
    };
    const hideError = () => {
      errBox.classList.remove('show');
      errBox.style.display = 'none';
      errText.textContent = '';
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      hideError();

      const data = Object.fromEntries(new FormData(form).entries());
      if (!data.name || !data.email || !data.message) {
        showError('请填写姓名、邮箱与咨询内容。');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        showError('邮箱格式不正确。');
        return;
      }

      btn.disabled = true;
      btn.innerHTML = '正在发送…';

      try {
        const res = await fetch('https://formspree.io/f/' + FORMSPREE_ID, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data),
        });
        let payload = null;
        try { payload = await res.json(); } catch (_) { /* non-JSON */ }
        if (!res.ok) {
          const msg = (payload && payload.errors && payload.errors[0] && payload.errors[0].message)
            || (payload && payload.error)
            || '提交失败，请稍后重试。';
          throw new Error(msg);
        }
        form.style.display = 'none';
        statusBox.classList.add('show');
      } catch (err) {
        showError(err && err.message ? err.message : '提交失败，请稍后重试。');
      } finally {
        btn.disabled = false;
        btn.innerHTML = originalBtn;
      }
    });

    // "send another" reset
    const again = document.getElementById('send-another');
    if (again) {
      again.addEventListener('click', () => {
        form.reset();
        hideError();
        form.style.display = '';
        statusBox.classList.remove('show');
      });
    }
  }

  // 6) AI 落地专区交互

  /* 6.1 知识库 RAG 检索演示 */
  const ragDemo = document.querySelector('.demo-rag');
  if (ragDemo) {
    const input = ragDemo.querySelector('.demo-input');
    const btn = ragDemo.querySelector('.demo-btn');
    const result = ragDemo.querySelector('.demo-result');
    const q = ragDemo.querySelector('.demo-query');
    const run = () => {
      const v = input.value.trim();
      if (!v) { input.focus(); return; }
      q.textContent = v;
      result.hidden = true;
      btn.disabled = true;
      btn.textContent = '检索中…';
      setTimeout(() => {
        result.hidden = false;
        btn.disabled = false;
        btn.textContent = '检索';
      }, 650);
    };
    btn.addEventListener('click', run);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') run(); });
  }

  /* 6.2 Agent 工作流演示 */
  const agentDemo = document.querySelector('.demo-agent');
  if (agentDemo) {
    const runBtn = agentDemo.querySelector('.demo-run');
    const log = agentDemo.querySelector('.demo-log');
    const nodes = agentDemo.querySelectorAll('.flow-node');
    let running = false;
    runBtn.addEventListener('click', () => {
      if (running) return;
      running = true;
      runBtn.disabled = true;
      log.hidden = true;
      nodes.forEach((n) => n.classList.remove('lit'));
      nodes.forEach((n, i) => {
        setTimeout(() => {
          n.classList.add('lit');
          if (i === nodes.length - 1) {
            setTimeout(() => {
              log.hidden = false;
              runBtn.disabled = false;
              running = false;
              runBtn.textContent = '再运行一次';
            }, 350);
          }
        }, 420 * i);
      });
    });
  }

  /* 6.3 智能客服演示 */
  const chatDemo = document.querySelector('.demo-chat');
  if (chatDemo) {
    const win = chatDemo.querySelector('.chat-window');
    const input = chatDemo.querySelector('.demo-input');
    const btn = chatDemo.querySelector('.demo-btn');
    const reply = (msg) => {
      if (msg.includes('私有化') || msg.includes('部署') || msg.includes('安全')) {
        return '我们支持私有化部署，数据不出企业内网，满足安全合规要求。回复「知识库」或「价格」继续体验～';
      }
      if (msg.includes('价格') || msg.includes('费用') || msg.includes('报价')) {
        return '标准化套件按年订阅、起步门槛低；定制交付按方案评估。建议留下您的联系方式，顾问为您出具初步报价。';
      }
      if (msg.includes('知识库') || msg.includes('文档') || msg.includes('检索')) {
        return '企业知识库支持接入制度、SOP 与历史资料，员工用自然语言即可检索并溯源引用。可在右侧诊断器里测试匹配度哦～';
      }
      if (msg.includes('客服') || msg.includes('营销')) {
        return '智能客服 7×24 在线，结合产品知识应答；营销助手自动生成内容与话术，加速线索转化。';
      }
      return '收到！您可以试试输入「私有化」「知识库」「价格」等关键词，或点击卡片下方链接获取专属方案。';
    };
    const send = () => {
      const v = input.value.trim();
      if (!v) { input.focus(); return; }
      const userEl = document.createElement('div');
      userEl.className = 'chat-msg user';
      userEl.textContent = v;
      win.appendChild(userEl);
      input.value = '';
      win.scrollTop = win.scrollHeight;
      btn.disabled = true;
      setTimeout(() => {
        const botEl = document.createElement('div');
        botEl.className = 'chat-msg bot';
        botEl.textContent = reply(v);
        win.appendChild(botEl);
        win.scrollTop = win.scrollHeight;
        btn.disabled = false;
      }, 500);
    };
    btn.addEventListener('click', send);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
  }

  /* 6.4 交互式 AI 落地诊断 */
  const diagnose = document.querySelector('.ai-diagnose');
  if (diagnose) {
    const groups = diagnose.querySelectorAll('.diag-opts');
    const resultBox = diagnose.querySelector('.diag-result');
    const recTitle = diagnose.querySelector('.diag-rec-title');
    const recDesc = diagnose.querySelector('.diag-rec-desc');
    const recPoints = diagnose.querySelector('.diag-rec-points');
    const fillBtn = diagnose.querySelector('.diag-fill');
    const resetBtn = diagnose.querySelector('.diag-reset');
    const contactForm = document.querySelector('form.contact-form');
    const messageField = contactForm && contactForm.querySelector('textarea[name=message]');
    const answers = {};

    const DATA_NOTE = {
      '纸质/零散': '数据基础较弱：建议先完成核心文档电子化与整理，再启动知识库建设——这一步我们的电子化服务可以帮您打底。',
      '已有电子系统': '已有系统基础：标准套件可直接接入现有文档与系统数据，2–4 周即可上线验证。',
      '数据较规范': '数据基础良好：可直接进入方案 POC 与深度定制阶段，快速看到业务效果。'
    };
    const RECOMMEND = {
      '知识查找难': {
        title: '企业知识库 · RAG 智能检索',
        desc: '把制度、SOP、历史方案沉淀为可检索的企业知识资产，员工秒级找到答案并溯源引用。',
        points: ['知识库 + RAG 检索应用落地', '支持私有化或云端部署', '后续可扩展为智能问答与文档助手']
      },
      '流程重复': {
        title: '业务 Flow · 智能体 Agent 自动化',
        desc: '让智能体接管重复流程：自动取数、拟稿、审批流转与报表生成，把人力释放到高价值工作。',
        points: ['业务流程梳理与自动化改造', 'Agent 与现有业务系统深度集成', '按工单量/流程条数分阶段落地']
      },
      '响应慢': {
        title: '智能客服 · 营销助手',
        desc: '7×24 小时接待客户咨询，结合企业产品知识应答；营销侧自动生成内容与话术，加速转化。',
        points: ['多渠道智能客服接入', '话术与内容素材自动生成', '线索识别与转人工无缝衔接']
      },
      '决策缺数据': {
        title: '数据 + AI 智能决策支持',
        desc: '打通数据孤岛，构建经营看板与智能分析，让管理层基于数据而非经验做决策。',
        points: ['数据整合与指标体系搭建', '智能报表与经营分析', 'AI 辅助预测与预警']
      }
    };

    groups.forEach((g) => {
      g.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        g.querySelectorAll('button').forEach((b) => b.classList.remove('sel'));
        btn.classList.add('sel');
        answers[g.dataset.q] = btn.dataset.v;
        renderResult();
      });
    });

    function renderResult() {
      if (!answers.industry || !answers.data || !answers.pain) return;
      const rec = RECOMMEND[answers.pain];
      const dataNote = DATA_NOTE[answers.data];
      recTitle.textContent = rec.title;
      recDesc.textContent = rec.desc;
      recPoints.innerHTML = '';
      [dataNote, ...rec.points].forEach((p) => {
        const li = document.createElement('li');
        li.innerHTML = '<span class="dot"></span>' + p;
        recPoints.appendChild(li);
      });
      resultBox.hidden = false;
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    if (fillBtn && contactForm && messageField) {
      fillBtn.addEventListener('click', () => {
        const lines = [
          '【AI 落地需求诊断】',
          '行业：' + answers.industry,
          '数据基础：' + answers.data,
          '核心痛点：' + answers.pain,
          '初步建议：' + (RECOMMEND[answers.pain] ? RECOMMEND[answers.pain].title : ''),
          '请与我联系，进一步了解该方案的落地细节。'
        ];
        messageField.value = lines.join('\n');
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => messageField.focus(), 600);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        groups.forEach((g) => g.querySelectorAll('button').forEach((b) => b.classList.remove('sel')));
        Object.keys(answers).forEach((k) => delete answers[k]);
        resultBox.hidden = true;
      });
    }
  }
})();

/* Soft UI preview: sliding segmented thumb for desktop nav (no library) */
(() => {
  const nav = document.querySelector('.nav');
  if (!nav || !document.body.classList.contains('theme-soft-ui')) return;
  const thumb = document.createElement('span');
  thumb.className = 'nav-thumb';
  thumb.setAttribute('aria-hidden', 'true');
  nav.prepend(thumb);
  let current = null;
  const move = (el) => {
    if (!el) { nav.classList.remove('has-thumb'); return; }
    thumb.style.width = el.offsetWidth + 'px';
    thumb.style.transform = 'translateX(' + el.offsetLeft + 'px)';
    nav.classList.add('has-thumb');
  };
  const sync = () => {
    current = nav.querySelector('a.active');
    move(current);
  };
  nav.addEventListener('mouseover', (e) => {
    const a = e.target.closest('a');
    if (a) move(a);
  });
  nav.addEventListener('mouseleave', () => move(current));
  nav.addEventListener('focusin', (e) => {
    const a = e.target.closest('a');
    if (a) move(a);
  });
  nav.addEventListener('focusout', () => move(current));
  const mo = new MutationObserver(sync);
  nav.querySelectorAll('a').forEach((a) => mo.observe(a, { attributes: true, attributeFilter: ['class'] }));
  window.addEventListener('resize', sync, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
  sync();
})();

/* t24u preview stronger: path flow — draw thin connectors between the landing steps and
   between the agent flow nodes, following whatever layout the grid/flex produces
   (row, 2x2 or column). Measures positions only; never reorders content.
   Dot radius bumped one notch for clearer preview (still Soft UI). */
(() => {
  if (!document.body.classList.contains('theme-soft-ui')) return;
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const groups = [
    { root: document.querySelector('.steps-grid'), item: '.step-card' },
    { root: document.querySelector('.demo-flow'), item: '.flow-node' },
  ].filter((g) => g.root);

  const mk = (tag, attrs) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  };

  const boxes = (g) => {
    const base = g.root.getBoundingClientRect();
    return [...g.root.querySelectorAll(':scope > ' + g.item)].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        l: r.left - base.left, t: r.top - base.top, r: r.right - base.left, b: r.bottom - base.top,
        cx: (r.left + r.right) / 2 - base.left, cy: (r.top + r.bottom) / 2 - base.top,
        w: r.width, h: r.height,
      };
    });
  };

  const overlap = (a1, a2, b1, b2) => Math.min(a2, b2) - Math.max(a1, b1);

  // Build connector polylines in the gutters between consecutive items.
  const segments = (bs) => {
    const segs = [];
    for (let i = 0; i < bs.length - 1; i++) {
      const a = bs[i], b = bs[i + 1];
      const vOv = overlap(a.t, a.b, b.t, b.b);
      const hOv = overlap(a.l, a.r, b.l, b.r);
      if (b.l >= a.r - 1 && vOv > Math.min(a.h, b.h) * 0.5) {
        // same row, next is to the right
        const y = (Math.max(a.t, b.t) + Math.min(a.b, b.b)) / 2;
        segs.push([[a.r, y], [b.l, y]]);
      } else if (b.t >= a.b - 1 && hOv > Math.min(a.w, b.w) * 0.5) {
        // next is below, same column (or spans it)
        const x = (Math.max(a.l, b.l) + Math.min(a.r, b.r)) / 2;
        segs.push([[x, a.b], [x, b.t]]);
      } else if (b.t >= a.b - 1) {
        // row wrap: down from a into the row gutter, across, down into b
        const y = (a.b + b.t) / 2;
        segs.push([[a.cx, a.b], [a.cx, y], [b.cx, y], [b.cx, b.t]]);
      } else if (b.l >= a.r - 1) {
        const x = (a.r + b.l) / 2;
        segs.push([[a.r, a.cy], [x, a.cy], [x, b.cy], [b.l, b.cy]]);
      }
    }
    return segs;
  };

  const toPath = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');

  const draw = (g) => {
    let svg = g.root.querySelector(':scope > .flow-track');
    if (!svg) {
      svg = mk('svg', { class: 'flow-track', 'aria-hidden': 'true', focusable: 'false' });
      g.root.insertBefore(svg, g.root.firstChild);
    }
    const bs = boxes(g);
    const segs = segments(bs);
    const key = JSON.stringify(segs.map((s) => s.map((p) => p.map((v) => Math.round(v)))));
    if (svg.dataset.key === key) return;
    svg.dataset.key = key;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const W = g.root.clientWidth, H = g.root.clientHeight;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);
    const n = segs.length || 1;
    const dur = window.matchMedia('(max-width:819px)').matches ? 12 : 9;
    segs.forEach((pts, i) => {
      const d = toPath(pts);
      svg.appendChild(mk('path', { class: 'ft-seg', d }));
      const dot = mk('circle', { class: 'ft-dot', r: 4.2, cx: 0, cy: 0 });
      dot.style.offsetPath = 'path("' + d + '")';
      dot.style.setProperty('--ft-dur', dur + 's');
      // each dot travels during the first ~28% of its slot; slots run in order
      dot.style.setProperty('--ft-delay', (-(dur - (dur / n) * i)).toFixed(2) + 's');
      svg.appendChild(dot);
    });
    svg.classList.toggle('is-live', !reduce.matches);
  };

  const drawAll = () => groups.forEach(draw);
  let raf = 0;
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(drawAll); };

  drawAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  window.addEventListener('load', schedule);
  window.addEventListener('resize', schedule, { passive: true });
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(schedule);
    groups.forEach((g) => ro.observe(g.root));
  }
  if (reduce.addEventListener) reduce.addEventListener('change', () => {
    groups.forEach((g) => { const s = g.root.querySelector('.flow-track'); if (s) s.classList.toggle('is-live', !reduce.matches); });
  });

  // pause travelling dots while their track is offscreen
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { en.target.style.animationPlayState = ''; en.target.querySelectorAll('.ft-dot').forEach((d) => { d.style.animationPlayState = en.isIntersecting ? 'running' : 'paused'; }); });
    });
    groups.forEach((g) => io.observe(g.root));
  }
})();
