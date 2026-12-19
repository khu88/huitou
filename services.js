'use strict';
(() => {
  const EMAIL = 'khu0829y@gmail.com';
  const QQ = '1620337221';
  const services = [
    {id:'api',number:'01',icon:'⌘',label:'API & SUPPORT',title:'API 中转与售后支持',
      description:'咨询低价稳定的 API 中转方案、模型接入和用量。需要售后帮助、洽谈 AI 合作或反馈会投问题，也可以在这里联系。',
      tags:['模型接入','售后支持','AI 合作','反馈与建议'],subject:'API 中转、售后与合作反馈',action:'邮件咨询与反馈'},
    {id:'paper',number:'02',icon:'✎',label:'RESEARCH & WRITING',title:'论文辅导与润色',
      description:'提供研究思路讨论、论文结构梳理与中英文润色。各专业硕博均可申请入驻阿里旗下的正规平台。兼职时薪最高可达 1000 元，实际时薪以平台岗位说明为准。欢迎通过邮箱或 QQ 咨询入驻流程和兼职机会。',
      tags:['研究讨论','结构与表达','硕博专家入驻','兼职推荐'],subject:'论文辅导、硕博专家入驻与兼职推荐咨询',action:'邮件咨询辅导或兼职'},
    {id:'account',number:'03',icon:'✦',label:'ACCOUNTS & MEMBERSHIPS',title:'成品号、会员低价代充值',
      description:'可选购 GPT 成品号、补充 Muse 额度，或办理 GPT、Grok、Gemini 和 Claude 会员代充。美区原生手机号可选实体 SIM 卡（全国包邮），也可开通 eSIM。',
      tags:['GPT 成品号','GPT 会员代充','Muse 额度','Grok 会员','Gemini','Claude','实体 SIM 卡全国包邮','eSIM 开通'],url:'https://xianglong.xyz/',action:'前往 xianglong.xyz 充值'},
    {id:'claude',number:'04',icon:'⌥',label:'CLAUDE SETUP',title:'Claude 美区远程部署与封号质保',
      description:'远程协助配置 Claude 美区环境、接入工具和排查问题。提供封号质保，具体期限、适用范围和处理方式请在部署前通过邮箱或 QQ 确认。',
      tags:['环境配置','工具接入','问题排查','封号质保'],subject:'Claude 美区远程部署与封号质保咨询',action:'邮件咨询部署与质保'}
  ];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const mailto = subject => `mailto:${EMAIL}?subject=${encodeURIComponent('会投 · '+subject)}`;
  let active = false, notify = () => {}, epoch = 0;

  function serviceLink(item) {
    const attrs = item.url
      ? `href="${esc(item.url)}" target="_blank" rel="noopener noreferrer"`
      : `href="${mailto(item.subject)}"`;
    return `<a class="svc-card-link" ${attrs}>${esc(item.action)} <span aria-hidden="true">↗</span></a>`;
  }

  function html() {
    return `<div id="services-root" class="svc-page">
      <section class="panel svc-contact" aria-labelledby="svc-contact-title">
        <div class="svc-contact-copy"><div class="svc-kicker">LET'S TALK</div><h2 id="svc-contact-title">服务咨询与反馈</h2><p>咨询服务、预约远程部署或反馈问题，可通过邮件或 QQ 联系。<br>选购成品号、补充额度或办理会员代充，请前往祥龙 AI。</p></div>
        <div class="svc-email-card">
          <div class="svc-contact-row">
            <div><span class="svc-email-label">联系邮箱</span><a class="svc-email" href="${mailto('服务与合作咨询')}">${EMAIL}</a></div>
            <div class="svc-email-actions">
              <a class="primary-button" href="${mailto('服务与合作咨询')}">写邮件联系 <span aria-hidden="true">↗</span></a>
              <button class="outline-button" type="button" data-service-copy="email">复制邮箱</button>
            </div>
          </div>
          <div class="svc-contact-row">
            <div><span class="svc-email-label">联系 QQ</span><span class="svc-email">${QQ}</span></div>
            <button class="outline-button" type="button" data-service-copy="qq">复制 QQ</button>
          </div>
          <p id="svc-copy-status" class="svc-copy-status" role="status" aria-live="polite">也可以复制 QQ 号，在 QQ 中搜索添加好友。</p>
        </div>
      </section>
      <div class="svc-section-heading"><h3>服务与支持</h3><span>选择你想了解的方向</span></div>
      <div class="svc-grid">${services.map(item=>`<article class="panel svc-card" data-service="${item.id}" aria-labelledby="svc-${item.id}-title"><div class="svc-card-top"><span class="svc-icon" aria-hidden="true">${item.icon}</span><span class="svc-number" aria-hidden="true">${item.number}</span></div><div class="svc-kicker">${item.label}</div><h3 id="svc-${item.id}-title">${item.title}</h3><p>${item.description}</p><ul class="svc-tags" aria-label="${esc(item.title)}服务方向">${item.tags.map(tag=>`<li>${tag}</li>`).join('')}</ul>${serviceLink(item)}</article>`).join('')}</div>
      <p class="svc-footnote">联系时请简述需求和期望时间，请勿发送账号密码、验证码或 API 密钥。</p>
    </div>`;
  }
  function mount(options={}) {active=true;epoch++;notify=options.notify||(()=>{});}
  function leave() {active=false;epoch++;}
  document.addEventListener('click', async event => {
    const button=event.target.closest('[data-service-copy]');
    if(!active||!button||button.disabled)return;
    const isQQ=button.dataset.serviceCopy==='qq';
    const version=epoch;button.disabled=true;
    let message;
    try {
      if(!navigator.clipboard?.writeText)throw new Error('clipboard_unavailable');
      await navigator.clipboard.writeText(isQQ ? QQ : EMAIL);
      message=isQQ ? 'QQ 号已复制，可在 QQ 中搜索添加好友。' : '邮箱已复制，可以粘贴到邮件应用。';
    } catch {message=isQQ ? '请选中上方 QQ 号手动复制。' : '请选中上方邮箱手动复制。';}
    if(active&&version===epoch){
      const target=document.querySelector('#svc-copy-status');
      if(target)target.textContent=message;
      notify(message);
    }
    if(button.isConnected)button.disabled=false;
  });
  window.ConfServices={html,mount,leave};
})();
