
(function () {
  const D = window.HM_SITE_DATA;
  let lang = +location.pathname.startsWith('/en/');
  const root=lang?'/en/':'/zh/';
  document.getElementById('book').textContent=lang?'Book ↗':'预约咨询 ↗';
  let activeView = 'overview';
  let fullScroll = true;
  let wizTopic = 'property';
  let wizPlace = 'QLD';
  let wizStage = 'planning';
  let mFilter = 'all';

  const t = p => Array.isArray(p) ? p[lang] : p;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const U = k => D.urls[k];

  const views = [
    { id: 'overview', label: ['总览', 'Overview'] },
    { id: 'practice', label: ['履历与执业', 'Bio & Practice'] },
    { id: 'honours', label: ['荣誉与教育', 'Honours & Edu'] },
    { id: 'media', label: ['媒体与社区', 'Media & Impact'] },
    { id: 'tools', label: ['在线法律工具', 'Legal Tools'] },
    { id: 'contact', label: ['联系与溯源', 'Contact'] }
  ];

  function syncViewVisibility() {
    document.body.classList.toggle('full-scroll', fullScroll);
    document.getElementById('layoutModeBtn').textContent = fullScroll
      ? (lang ? 'Tab view' : '分页浏览')
      : (lang ? 'Scroll view' : '连续浏览');
    document.querySelectorAll('.app-view').forEach(v => {
      v.classList.toggle('visible', fullScroll || v.dataset.view === activeView);
    });
    document.querySelectorAll('#viewTabs .v-tab').forEach(b => {
      b.classList.toggle('active', b.dataset.vid === activeView);
    });
  }

  function render() {
    document.documentElement.lang = lang ? 'en-AU' : 'zh-Hans';
    document.getElementById('viewTabs').ariaLabel=lang?'Sections':'页面导航';
    document.getElementById('langBtn').textContent = lang ? '简体中文' : 'English';
    document.getElementById('themeBtn').textContent = document.body.classList.contains('light')
      ? (lang ? 'Dark Mode' : '深色模式')
      : (lang ? 'Light Mode' : '浅色模式');

    document.getElementById('viewTabs').innerHTML = views.map(v =>
      `<button type="button" class="v-tab ${activeView === v.id ? 'active' : ''}" data-vid="${v.id}">${esc(t(v.label))}</button>`
    ).join('');
    document.querySelectorAll('#viewTabs .v-tab').forEach(b => {
      b.addEventListener('click', () => {
        activeView = b.dataset.vid;
        if (fullScroll) {
          const el = document.querySelector(`[data-view="${activeView}"]`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        syncViewVisibility();
      });
    });

    // VIEW 1: OVERVIEW
    document.getElementById('vOverview').innerHTML = `
      <div class="tech-hero">
        <div>
          <div class="eyebrow-row">
            <span class="glow-pill">BRISBANE · AUSTRALIA</span>


          </div>
          <h1>Huiming Lin</h1>
          <div class="cn-sub">林汇铭 · ${lang ? 'Founder & Managing Partner, Auslaw Partners' : '澳和律业创始人兼管理合伙人'}</div>
          <p class="lead">${esc(t(D.meta.lead))}</p>
          <p class="intro">${esc(t(D.meta.intro))}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="c-btn c-btn-gold" id="jumpTools">${lang ? 'Consultation checklist →' : '咨询准备清单 →'}</button>
            <a href="${U('bookings')}" target="_blank" rel="noopener noreferrer" class="c-btn">${lang ? 'Official Auslaw Booking ↗' : '澳和律业正式预约 ↗'}</a>
          </div>
        </div>
        <figure class="portrait-frame">
          <img src="${D.images.portrait}" fetchpriority="high" width="455" height="430" alt="${esc(t(D.meta.portraitAlt))}" />
          <figcaption>
            <span>${esc(t(D.meta.kicker))}</span>
            <a href="${U('firm')}" target="_blank" rel="noopener noreferrer">${esc(t(D.meta.portraitCredit))} ↗</a>
          </figcaption>
        </figure>
<div class="proof">${D.proofHighlights.map(x=>`<a href="${U(x.urlKey)}"><b>${x.year} ↗</b>${t(x.title)}</a>`).join('')}</div>
<div class="quick"><a href="${root}faq/">${lang?'Frequently asked questions':'常见法律问题'} <span>↗</span></a><a href="#vTools">${lang?'Prepare for a consultation':'准备咨询材料'} <span>↓</span></a></div>
      </div>
      <div class="juris-grid">
        ${D.about.registries.map(r => `
          <div class="j-card">
            <div class="j-code">${r.year} · ADMISSION</div>
            <strong>${esc(t(r.region))}</strong>
            <p>${esc(t(r.detail))}</p>
          </div>
        `).join('')}
      </div>
    `;
    document.getElementById('jumpTools').addEventListener('click', () => {
      activeView = 'tools';
      if (fullScroll) document.getElementById('vTools').scrollIntoView({ behavior: 'smooth' });
      syncViewVisibility();
    });

    // VIEW 2: PRACTICE & BIO
    document.getElementById('vPractice').innerHTML = `
      <div class="sec-title">
        <div><div class="j-code">01 · PROFILE &amp; PRACTICE</div><h2>${esc(t(D.about.title))}</h2></div>
        <p>${esc(t(D.about.subtitle))}</p>
      </div>
      <div class="card" style="margin-bottom:18px;">
        <p style="margin:0 0 12px;">${esc(t(D.about.p1))}</p>
        <p style="margin:0 0 16px;color:var(--muted);">${esc(t(D.about.p2))}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a class="c-btn" href="${U('firm')}" target="_blank" rel="noopener noreferrer">${lang ? 'Auslaw Partners Profile ↗' : '澳和律业个人档案 ↗'}</a>
          <a class="c-btn" href="${U('iland')}" target="_blank" rel="noopener noreferrer">${lang ? 'Shanghai I-LAND Profile ↗' : '上海中岛律师档案 ↗'}</a>
          <a class="c-btn" href="${U('qls')}" target="_blank" rel="noopener noreferrer">${lang ? 'QLS Firm Register ↗' : '昆士兰法律协会登记 ↗'}</a>
          <a class="c-btn" href="${U('hiac')}" target="_blank" rel="noopener noreferrer">${lang ? 'HIAC Arbitrator Panel ↗' : '海南国际仲裁院名册 ↗'}</a>
        </div>
      </div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin:18px 0">${(lang?['All','Australia','Cross-border','Technology']:['全部','澳洲','跨境','科技']).map((n,i)=>`<button class="c-btn" data-scope="${['all','au','cross','tech'][i]}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
      <div class="g-3">
        ${D.expertise.map(ex => `
          <article class="card" data-area="${ex.scope}">
            <div class="j-code">${ex.num} · ${ex.code}</div>
            <h3 style="margin:6px 0 8px;font-size:18px;"><a href="${root}${ex.code.toLowerCase()}/">${esc(t(ex.title))} ↗</a></h3>
            <p style="margin:0 0 12px;font-size:14px;color:var(--muted);">${esc(t(ex.desc))}</p>
            <ul style="margin:0;padding-left:16px;font-size:13px;">${ex.highlights[lang].map(h => `<li style="margin:4px 0;">${esc(h)}</li>`).join('')}</ul>
          </article>
        `).join('')}
      </div>
    `;

    // VIEW 3: HONOURS & EDUCATION
    document.getElementById('vHonours').innerHTML = `
      <div class="sec-title">
        <div><div class="j-code">02 · CREDENTIALS, HONOURS &amp; EDUCATION</div><h2>${lang ? 'Recognition & Academic Track' : '专业徽章、行业荣誉与跨国教育'}</h2></div>
        <p>${lang ? 'Every award badge and academic milestone links directly to its verifiable public record.' : '所有认证徽章、里程碑奖项与中英澳教育履历均附官方核验链接。'}</p>
      </div>
      <div class="g-4" style="margin-bottom:20px;">
        ${D.badges.map(b => `
          <article class="t-badge ${b.featured ? 'feat' : ''}">
            ${b.key
              ? `<div class="badge-light-pad"><img src="${D.images[b.key]}" width="92" height="92" loading="lazy" alt="${esc(t(b.title))}" /></div>`
              : `<div class="acaa-dark"><strong>2026</strong><small>ACAA WINNER</small></div>`}
            <div class="j-code" style="font-size:10.5px;">${b.status}</div>
            <h4><button class="c-btn" data-badge>${esc(t(b.title))} ⤢</button></h4>
            <p>${esc(t(b.desc))}</p>
            <a href="${U(b.urlKey)}" target="_blank" rel="noopener noreferrer">${esc(t(b.label))} ↗</a>
          </article>
        `).join('')}
      </div>
      <div class="g-2">
        <div class="card">
          <div class="j-code" style="margin-bottom:10px;">MILESTONES · 2021–2026</div>
          ${D.milestones.map(m => `
            <div class="m-item">
              <strong style="color:var(--gold);">${m.year}</strong>
              <div><div style="font-weight:700;font-size:14.5px;">${esc(t(m.title))}</div><div style="font-size:12.5px;color:var(--muted);">${esc(t(m.desc))}</div></div>
              <a href="${U(m.urlKey)}" target="_blank" rel="noopener noreferrer" style="color:var(--gold);font-size:12.5px;text-decoration:none;white-space:nowrap;">${lang ? 'Source ↗' : '出处 ↗'}</a>
            </div>
          `).join('')}
        </div>
        <div class="card">
          <div class="j-code" style="margin-bottom:10px;">EDUCATION · CN / UK / AU</div>
          ${D.education.map(e => `
            <div class="m-item">
              <strong style="color:var(--gold);font-size:12.5px;">${e.year}</strong>
              <div><div style="font-weight:700;font-size:14.5px;">${esc(t(e.school))}</div><div style="font-size:12.5px;color:var(--muted);">${esc(t(e.degree))}</div></div>
              <a href="${U(e.urlKey)}" target="_blank" rel="noopener noreferrer" style="color:var(--gold);font-size:12.5px;text-decoration:none;white-space:nowrap;">${lang ? 'Ref ↗' : '来源 ↗'}</a>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // VIEW 4: MEDIA & COMMUNITY
    const cats = [['all', ['全部', 'All']], ['news', ['新闻荣誉', 'News']], ['profile', ['专访观点', 'Profiles']], ['radio', ['SBS 广播', 'SBS Radio']]];
    document.getElementById('vMedia').innerHTML = `
      <div class="sec-title">
        <div><div class="j-code">03 · MEDIA, BROADCASTS &amp; COMMUNITY</div><h2>${lang ? 'Community Leadership & Public Insights' : '社区生态、媒体报道与普法观点'}</h2></div>
        <p>${lang ? 'Multicultural initiatives, Lawyer Tech digitisation and verifiable interviews.' : '涵盖澳和律业、澳洲法律评论、Lawyer Tech 与 SBS 中文《现场说法》节目。'}</p>
      </div>
      <div class="g-3" style="margin-bottom:22px;">
        ${D.community.map(c => `
          <article class="card">
            <h3 style="margin:0 0 8px;font-size:16.5px;">${esc(t(c.title))}</h3>
            <p style="margin:0 0 12px;font-size:13.5px;color:var(--muted);">${esc(t(c.desc))}</p>
            <a href="${U(c.urlKey)}" target="_blank" rel="noopener noreferrer" style="color:var(--gold);font-size:13px;font-weight:700;text-decoration:none;">${lang ? 'Explore public record ↗' : '查看公开资料 ↗'}</a>
          </article>
        `).join('')}
      </div>
      <div class="wiz-pills" style="margin-bottom:14px;" id="tMediaFilter">
        ${cats.map(([k, l]) => `<button type="button" class="wp ${mFilter === k ? 'active' : ''}" data-tmcat="${k}">${esc(t(l))}</button>`).join('')}
      </div>
      <div class="g-2" id="tMediaList">
        ${D.media.map(m => `
          <a class="card media-link ${mFilter !== 'all' && mFilter !== m.cat ? 'hidden' : ''}" data-cat="${m.cat}" href="${U(m.urlKey)}" target="_blank" rel="noopener noreferrer">
            <div class="j-code">${m.source}</div>
            <h3 style="margin:6px 0 6px;font-size:17px;">${esc(t(m.title))}</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--muted);flex:1;">${esc(t(m.desc))}</p>
            <span style="color:var(--gold);font-size:13px;font-weight:700;">${lang ? 'Read / Listen ↗' : '阅读 / 收听原文 ↗'}</span>
          </a>
        `).join('')}
      </div>
    `;
    document.querySelectorAll('#tMediaFilter .wp').forEach(b => {
      b.addEventListener('click', () => {
        mFilter = b.dataset.tmcat;
        document.querySelectorAll('#tMediaFilter .wp').forEach(x => x.classList.toggle('active', x === b));
        document.querySelectorAll('#tMediaList .media-link').forEach(x => x.classList.toggle('hidden', mFilter !== 'all' && x.dataset.cat !== mFilter));
      });
    });

    // VIEW 5: LEGAL-TECH TOOLS (Interactive Pill Wizard + AuslawGPT Terminal)
    document.getElementById('vTools').innerHTML = `
      <div class="sec-title">
        <div><div class="j-code">04 · CONSULTATION TOOLS</div><h2>${lang ? 'Prepare for a consultation' : '咨询准备与法律问答'}</h2></div>
        <p>${lang ? 'Choose a topic, location and stage to download a checklist. Your selections stay on this device.' : '选择事项、地区和当前阶段即可下载清单。所选内容仅在本机处理。'}</p>
      </div>
      <div class="g-2">
        <!-- Pill Wizard -->
        <div class="card">
          <div class="j-code" style="margin-bottom:6px;">SMART INTAKE WIZARD · LOCAL ONLY</div>
          <h3 style="margin:0 0 14px;font-size:20px;">${lang ? 'Instant Preparation Checklist Builder' : '三步点选：实时生成咨询准备清单'}</h3>
          <div class="wiz-group">
            <span class="wiz-label">${lang ? 'STEP 1 · SELECT LEGAL AREA' : '步骤 1 · 选择法律领域'}</span>
            <div class="wiz-pills">${D.intakeTopics.map(x => `<button type="button" class="wp ${wizTopic === x.id ? 'active' : ''}" data-wt="${x.id}">${esc(t(x.label))}</button>`).join('')}</div>
          </div>
          <div class="wiz-group">
            <span class="wiz-label">${lang ? 'STEP 2 · JURISDICTION' : '步骤 2 · 涉及地区'}</span>
            <div class="wiz-pills">${D.placeOptions.map(x => `<button type="button" class="wp ${wizPlace === x.id ? 'active' : ''}" data-wp="${x.id}">${esc(t(x.label))}</button>`).join('')}</div>
          </div>
          <div class="wiz-group">
            <span class="wiz-label">${lang ? 'STEP 3 · CURRENT STAGE' : '步骤 3 · 目前阶段'}</span>
            <div class="wiz-pills">${D.stageOptions.map(x => `<button type="button" class="wp ${wizStage === x.id ? 'active' : ''}" data-ws="${x.id}">${esc(t(x.label))}</button>`).join('')}</div>
          </div>
          <div class="term-box" id="wizOutput"></div>
        </div>

        <!-- AuslawGPT Terminal + Official Booking -->
        <div class="card">
          <div class="j-code" style="margin-bottom:6px;">AUSLAWGPT PREVIEW · OFFICIAL RESOURCES (NON-AI)</div>
          <h3 id="lookup" style="margin:0 0 8px;font-size:20px;">${lang ? 'Legal information & booking' : '法律资料检索与预约'}</h3>
          <p style="margin:0 0 12px;font-size:13.5px;color:var(--muted);">${lang ? 'Matches curated Australian government & court references. Local keyword search only. Do not enter confidential information.' : '当前匹配预先整理的澳洲官方权威资料（非生成式 AI）。请勿输入姓名或机密信息。'}</p>
          <div class="wiz-pills" style="margin-bottom:12px;">
            ${D.faq.map((f, i) => `<button type="button" class="wp" data-tfaq="${i}">${esc(t(f.q))}</button>`).join('')}
          </div>
          <form id="tQaForm" autocomplete="off">
            <textarea id="tQaInput" rows="3" maxlength="400" required placeholder="${lang ? 'Ask a general legal question (ZH or EN)...' : '输入中英文一般法律问题...'}"></textarea>
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
              <button type="submit" class="c-btn c-btn-gold">${lang ? 'Query Reference' : '检索参考信息'}</button>
              <button type="button" class="c-btn" id="tQaClear">${lang ? 'Clear' : '清空'}</button>
              <a href="${U('bookings')}" target="_blank" rel="noopener noreferrer" class="c-btn">${lang ? 'Official Booking Portal ↗' : '正式预约入口 ↗'}</a>
            </div>
          </form>
          <div class="term-box" aria-live="polite" id="tQaResult" hidden></div>
        </div>
      </div>
    `;

    function updateWizardOutput() {
      const area = D.intakeTopics.find(x => x.id === wizTopic);
      const place = D.placeOptions.find(x => x.id === wizPlace);
      const stage = D.stageOptions.find(x => x.id === wizStage);
      document.getElementById('wizOutput').innerHTML = `
        <div style="font-weight:800;color:var(--gold);margin-bottom:4px;">${lang ? 'LIVE CHECKLIST: ' : '实时清单：'}${esc(t(area.label))}</div>
        <div style="font-size:12px;color:var(--muted);margin-bottom:10px;">${esc(t(place.label))} · ${esc(t(stage.label))}</div>
        <ul style="margin:0 0 12px;padding-left:18px;">${area.items.map(it => `<li style="margin:4px 0;">${esc(t(it))}</li>`).join('')}</ul>
        ${wizStage === 'notice' ? `<p style="color:#f87171;font-weight:700;margin:0 0 10px;">${lang ? '⚠ Formal notice / deadline: contact a lawyer immediately.' : '⚠ 收到正式通知或临近截止期：请立即直接联系律师。'}</p>` : ''}
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="c-btn c-btn-gold" id="wizDl">${lang ? 'Download .txt' : '下载清单 (.txt)'}</button>
          <a href="${U('bookings')}" target="_blank" rel="noopener noreferrer" class="c-btn">${lang ? 'Continue to Booking ↗' : '继续正式预约 ↗'}</a>
        </div>
      `;
      document.getElementById('wizDl').addEventListener('click', () => D.downloadChecklist(lang, wizTopic, wizPlace, wizStage));
    }
    updateWizardOutput();
    const live=location.hostname==='huiming-lin.sites.auslaw.com.au';
    const ai=document.createElement('section');ai.id='interact';ai.className='card';ai.style.marginTop='20px';
    ai.innerHTML=`<h3>AuslawGPT · ${lang?'AI legal information':'AI 一般法律信息'}</h3><p>${lang?'General information only. Do not include personal or confidential details. This does not create a solicitor–client relationship.':'仅供一般参考，不构成法律意见或委托关系。请勿提交个人信息或保密资料。'}</p>`+(live?`<form id="ask"><textarea required maxlength="600" aria-label="AuslawGPT" rows="3"></textarea><button class="c-btn c-btn-gold" type="submit">${lang?'Ask AuslawGPT':'提交一般问题'}</button></form><div aria-live="polite" class="term-box" hidden></div>`:`<a class="c-btn" href="https://huiming-lin.sites.auslaw.com.au${root}#interact">${lang?'Open on Auslaw site':'前往澳和律业站点提问'} ↗</a>`);
    document.getElementById('vTools').append(ai);
    if(live){
      const form=ai.querySelector('form'),q=form.querySelector('textarea'),answer=ai.querySelector('.term-box'),T=(a,b)=>[a,b];
      const consent=document.createElement('label');consent.style.cssText='display:flex;align-items:flex-start;gap:8px;font-size:.9rem;margin:12px 0';const check=document.createElement('input');check.type='checkbox';check.id='ai-consent';consent.append(check,document.createTextNode(t(T('我确认不提交私人或机密资料，并同意将普通问题发送至 OpenAI 处理。','I confirm I will not submit private or confidential details and agree to send my general question to OpenAI for processing.'))));form.insertBefore(consent,form.querySelector('button'));
q.maxLength=600;
async function showAnswer(){const val=q.value.trim();if(!val)return;answer.hidden=false;answer.replaceChildren();const head=document.createElement('strong'),body=document.createElement('p');body.style.whiteSpace='pre-wrap';answer.append(head,body);if(!check.checked){head.textContent=t(T('请先确认','Please confirm first'));body.textContent=t(T('勾选同意后再提交普通问题。','Check the consent box before sending a general question.'));return}head.textContent=t(T('正在生成一般法律信息…','Generating general legal information…'));const button=form.querySelector('button[type=submit]');if(button)button.disabled=true;try{const r=await fetch('/api/legal-qa',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:val,consent:true})});const d=await r.json();head.textContent=t(T('AI 一般法律信息','AI general legal information'));if(!r.ok){body.textContent=d.error==='private_data'?t(T('检测到可能的个人资料，请删除后再试。','Possible personal data detected; remove it and try again.')):t(T('暂时无法回答该问题，请使用正式预约入口。','Unable to answer this question; use the official consultation link.'));return}body.textContent=d.answer;const link=document.createElement('a');link.href=d.source.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=d.source.label;const note=document.createElement('p');note.textContent=d.disclaimer;answer.append(link,note)}catch{head.textContent=t(T('暂时无法连接','Temporarily unavailable'));body.textContent=t(T('请稍后重试或预约律师。','Try later or book a lawyer.'))}finally{if(button)button.disabled=false}}
      form.onsubmit=e=>{e.preventDefault();showAnswer()};
    }
    document.querySelectorAll('[data-wt]').forEach(b => b.addEventListener('click', () => {
      wizTopic = b.dataset.wt;
      document.querySelectorAll('[data-wt]').forEach(x => x.classList.toggle('active', x === b));
      updateWizardOutput();
    }));
    document.querySelectorAll('[data-wp]').forEach(b => b.addEventListener('click', () => {
      wizPlace = b.dataset.wp;
      document.querySelectorAll('[data-wp]').forEach(x => x.classList.toggle('active', x === b));
      updateWizardOutput();
    }));
    document.querySelectorAll('[data-ws]').forEach(b => b.addEventListener('click', () => {
      wizStage = b.dataset.ws;
      document.querySelectorAll('[data-ws]').forEach(x => x.classList.toggle('active', x === b));
      updateWizardOutput();
    }));

    const tQaInput = document.getElementById('tQaInput');
    const tQaResult = document.getElementById('tQaResult');
    function runTQa() {
      const val = tQaInput.value.trim();
      if (!val) return;
      const hit = D.faq.find(x => x.keys.test(val));
      tQaResult.hidden = false;
      tQaResult.innerHTML = `<strong style="color:var(--gold);">${lang ? 'GENERAL REFERENCE (NON-AI)' : '参考信息（非 AI 生成）'}</strong><p style="margin:6px 0;">${esc(hit ? t(hit.a) : (lang ? 'Outside the four curated topics. Please use Official Booking to speak with a lawyer.' : '该问题不在当前四个主题范围内，请点击上方「正式预约入口」联系律师。'))}</p>${hit ? `<a href="${hit.url}" target="_blank" rel="noopener noreferrer" style="color:var(--gold);font-weight:700;">${esc(t(hit.source))} ↗</a>` : ''}`;
    }
    document.getElementById('tQaForm').addEventListener('submit', e => { e.preventDefault(); runTQa(); });
    document.querySelectorAll('[data-tfaq]').forEach(b => b.addEventListener('click', () => {
      tQaInput.value = t(D.faq[Number(b.dataset.tfaq)].q);
      runTQa();
    }));
    document.getElementById('tQaClear').addEventListener('click', () => { tQaInput.value = ''; tQaResult.hidden = true; });

    // VIEW 6: CONTACT & PUBLIC INDEX
    document.getElementById('vContact').innerHTML = `
      <div class="sec-title">
        <div><div class="j-code">05 · CONTACT &amp; SOURCES</div><h2>${lang ? 'Let’s connect.' : '保持联系与公开溯源索引'}</h2></div>
        <p>${lang ? 'Official public channels for legal engagement, cross-border cooperation and media enquiries.' : '网站仅作个人专业介绍；如需个案法律意见，请通过澳和律业正式渠道预约。'}</p>
      </div>
      <div class="g-2">
        ${D.contactLinks.map(c => `
          <a class="card media-link" href="${U(c.urlKey)}" target="_blank" rel="noopener noreferrer">
            <strong style="font-size:16px;color:var(--gold);margin-bottom:4px;">${esc(t(c.title))} ↗</strong>
            <span style="font-size:13.5px;color:var(--muted);">${esc(t(c.sub))}</span>
          </a>
        `).join('')}
      </div>
      <details class="refs-dark">
        <summary>${lang ? 'Public Source Verification Index (15 Official Records)' : '公开资料索引与说明（15 条官方出处）'}</summary>
        <ul>${D.publicRefs.map(r => `<li><a href="${U(r.urlKey)}" target="_blank" rel="noopener noreferrer">${esc(t(r.label))}</a></li>`).join('')}</ul>
        <p style="font-size:12px;color:var(--muted);margin:8px 0 0;">${lang ? 'Compiled from verifiable public sources through 28 December 2026. General profile only; not legal advice.' : '基于截至 2026 年 12 月 28 日可核实的公开信息整理，未包含私人住址、个人手机号或客户案件机密。'}</p>
      </details>
      <footer class="t-footer">
        <span>© 2026 Huiming Lin · ${lang ? 'Professional Profile · Not Legal Advice' : '个人专业网站 · 非法律意见'}</span>
        <span>Auslaw Partners · Brisbane · <a href="tel:1300012300">1300 012 300</a></span>
      </footer>
    `;

    syncViewVisibility();
    document.querySelectorAll('[data-scope]').forEach(b=>b.onclick=()=>{
      document.querySelectorAll('[data-scope]').forEach(x=>x.setAttribute('aria-pressed',x===b));
      document.querySelectorAll('[data-area]').forEach(x=>x.hidden=b.dataset.scope!=='all'&&x.dataset.area!==b.dataset.scope)
    });
    document.querySelectorAll('[data-badge]').forEach(b=>b.onclick=()=>{
      const d=document.createElement('dialog'),a=b.closest('article');
      d.innerHTML='<form method="dialog"><button class="c-btn">'+(lang?'Close':'关闭')+' ×</button></form><h2>'+b.textContent+'</h2>';
      a.querySelectorAll('img,p,a').forEach(x=>d.append(x.cloneNode(true)));document.body.append(d);d.onclose=()=>d.remove();d.showModal()
    });
  }

  document.getElementById('langBtn').addEventListener('click', () => { location.href=(lang?'/zh/':'/en/')+location.hash; });
  document.getElementById('themeBtn').addEventListener('click', () => {
    const isLight = document.documentElement.classList.toggle('light');
    document.body.classList.toggle('light', isLight);
    document.getElementById("themeBtn").textContent=isLight?(lang?"Dark mode":"深色模式"):(lang?"Light mode":"浅色模式");
  });
  document.getElementById('layoutModeBtn').addEventListener('click', () => {
    fullScroll = !fullScroll;
    syncViewVisibility();
  });

  render();
  document.querySelector('.cmd-brand').onclick=()=>{activeView='overview';syncViewVisibility()};
  document.querySelector('.quick a[href="#vTools"]').onclick=()=>{activeView='tools';syncViewVisibility()};
  if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
