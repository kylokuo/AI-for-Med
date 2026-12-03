'use strict';
const $ = s => document.querySelector(s);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sourceLinks = ids => ids.map(id => {
  const source = BCSources.find(item => item.id === id);
  return source ? `<a href="${esc(source.links[0])}" target="_blank" rel="noopener noreferrer" title="${esc(source.title)}">[${id}] ${esc(source.short)} ↗</a>` : '';
}).join('');
const evidenceNames={purchase:'采购结果',contract:'合同披露',live:'实际使用线索',study:'临床研究',regulatory:'监管记录',commercial:'商业服务披露',release:'发布/宣称'};
const evidenceClass={purchase:'teal',contract:'teal',live:'gray',study:'',regulatory:'',commercial:'amber',release:'rose'};
let selectedStage = 'care';
let selectedFlow = 'care';
let selectedStep = 0;
let lastOpener = null;

function renderStage(){
  $('#stage-tabs').innerHTML=BC.stages.map((stage,index)=>`<button type="button" class="stage-tab" data-stage="${stage.id}" aria-pressed="${stage.id===selectedStage}"><span class="step-index">0${index+1}</span><strong>${esc(stage.name)}</strong><small>${esc(stage.short)}</small></button>`).join('');
  const s=BC.stages.find(stage=>stage.id===selectedStage);
  $('#stage-detail').innerHTML=`<div class="stage-summary"><h3>${esc(s.name)}</h3><span class="tag ${s.id==='care'?'teal':''}">${esc(s.status)}</span></div><div><span class="mini-label">临床证据</span><p>${esc(s.clinical)}</p></div><div><span class="mini-label">商业信号</span><p>${esc(s.commercial)}</p></div><div><span class="mini-label">关键边界</span><p>${esc(s.boundary)}</p></div><div class="source-links">${sourceLinks(s.refs)}</div>`;
}

function renderCases(){
  const query=$('#case-search').value.trim().toLocaleLowerCase();
  const region=$('#region-filter').value;
  const stage=$('#stage-filter').value;
  const evidence=$('#evidence-filter').value;
  const rows=BC.cases.filter(c=>{
    const searchable=[c.name,c.type,c.lead,c.flow,c.buyer,c.known,c.gap,...c.stages.map(id=>BC.stages.find(s=>s.id===id).name)].join(' ').toLocaleLowerCase();
    return (region==='all'||c.region===region)&&(stage==='all'||c.stages.includes(stage))&&(evidence==='all'||c.evidence.includes(evidence))&&(!query||searchable.includes(query));
  });
  $('#result-count').textContent=`显示 ${rows.length} / ${BC.cases.length} 个案例`;
  $('#empty-state').hidden=rows.length!==0;
  $('#case-grid').innerHTML=rows.map(c=>`<article class="case-card"><div class="label-line"><span class="tag ${c.region==='china'?'':'rose'}">${c.region==='china'?'中国':'海外'}</span><small>${esc(c.date)}</small></div><p class="case-type">${esc(c.type)}</p><h3>${esc(c.name)}</h3><p class="lead">${esc(c.lead)}</p><div class="tag-row">${c.evidence.map(e=>`<span class="tag ${evidenceClass[e]}">${evidenceNames[e]}</span>`).join('')}</div><div class="case-bottom"><span class="brief">${c.refs.length} 项来源 · 有边界说明</span><button type="button" data-case="${c.id}" aria-label="查看${esc(c.name)}的证据详情">查看详情 ↗</button></div></article>`).join('');
}

function resetFilters(){
  $('#case-search').value='';
  ['region-filter','stage-filter','evidence-filter'].forEach(id=>$('#'+id).value='all');
  renderCases();
}

function openCase(id,opener){
  const c=BC.cases.find(item=>item.id===id);
  if(!c)return;
  lastOpener=opener;
  $('#dialog-content').innerHTML=`<div class="tag-row">${c.evidence.map(e=>`<span class="tag ${evidenceClass[e]}">${evidenceNames[e]}</span>`).join('')}</div><h2 id="dialog-title">${esc(c.name)}</h2><p class="case-type">${esc(c.type)} · ${esc(c.date)}</p><p class="lead">${esc(c.lead)}</p><h3>实际流程与入口</h3><p>${esc(c.flow)}</p><h3>谁买单，证据是什么</h3><p>${esc(c.buyer)}</p><h3>目前能确认</h3><p>${esc(c.known)}</p><div class="dialog-gap"><h3>不能据此推出</h3><p>${esc(c.gap)}</p></div><div class="dialog-lesson"><h3>对业务选择的意义</h3><p>${esc(c.lesson)}</p></div><h3>回到原始来源</h3><div class="source-links">${sourceLinks(c.refs)}</div>`;
  document.body.classList.add('dialog-open');
  $('#case-dialog').showModal();
}

function renderFlow(){
  const flow=BC.flows[selectedFlow];
  document.querySelectorAll('[data-flow]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.flow===selectedFlow)));
  $('#flow-title').textContent=flow.title;
  $('#flow-intro').textContent=flow.intro;
  $('#flow-risk').textContent=flow.risk;
  $('#flow-refs').innerHTML=sourceLinks(flow.refs);
  $('#flow-steps').innerHTML=flow.steps.map((step,index)=>`<button type="button" class="flow-step" data-step="${index}" aria-pressed="${index===selectedStep}"><b>0${index+1}</b>${esc(step[0])}</button>`).join('');
  const step=flow.steps[selectedStep];
  $('#flow-detail').innerHTML=`<div><h4>${esc(step[0])} · 产品承担</h4><p>${esc(step[1])}</p></div><div><h4>医护控制</h4><p>${esc(step[2])}</p></div><div><h4>验收看什么</h4><p>${esc(step[3])}</p></div>`;
}

function renderStudies(){
  $('#study-grid').innerHTML=BC.studies.map(s=>`<article class="study-card"><div class="mini-label">${esc(s.design)}</div><h3>${esc(s.name)}</h3><div class="study-metric">${esc(s.metric)}</div><div class="study-label">${esc(s.label)}</div><p>${esc(s.text)}</p><div class="study-limit">${esc(s.limit)}</div><div class="source-links">${sourceLinks(s.refs)}</div></article>`).join('');
}

function renderSources(){
  const query=$('#source-search').value.trim().toLocaleLowerCase();
  const rows=BCSources.filter(s=>(s.title+' '+s.id).toLocaleLowerCase().includes(query));
  $('#source-list').innerHTML=rows.length?rows.map(s=>`<article class="source-item" id="source-${s.id}"><span>[${s.id}]</span><div><p>${esc(s.title)}</p>${s.links.map((url,index)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${index?'补充来源':'打开原文'} ↗</a>`).join('')}</div></article>`).join(''):'<p class="source-empty" role="status">没有匹配的来源，请尝试其他关键词。</p>';
}

$('#case-total').textContent=BC.cases.length;
$('#source-total').textContent=BCSources.length;
renderStage();renderCases();renderFlow();renderStudies();renderSources();
document.querySelectorAll('[data-refs]').forEach(el=>el.innerHTML=sourceLinks(el.dataset.refs.split(',').map(Number)));
$('#stage-tabs').addEventListener('click',event=>{
  const button=event.target.closest('[data-stage]');
  if(!button)return;
  selectedStage=button.dataset.stage;renderStage();
  document.querySelector(`[data-stage="${selectedStage}"]`).focus({preventScroll:true});
});
$('#case-search').addEventListener('input',renderCases);
['region-filter','stage-filter','evidence-filter'].forEach(id=>$('#'+id).addEventListener('change',renderCases));
$('#reset-filters').addEventListener('click',resetFilters);
$('#empty-reset').addEventListener('click',()=>{resetFilters();$('#case-search').focus();});
$('#case-grid').addEventListener('click',event=>{const button=event.target.closest('[data-case]');if(button)openCase(button.dataset.case,button);});
$('#close-dialog').addEventListener('click',()=>$('#case-dialog').close());
$('#case-dialog').addEventListener('close',()=>{document.body.classList.remove('dialog-open');if(lastOpener&&lastOpener.isConnected)lastOpener.focus({preventScroll:true});});
$('#case-dialog').addEventListener('click',event=>{if(event.target===$('#case-dialog')){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.target.close();}});
document.querySelector('.segmented').addEventListener('click',event=>{
  const button=event.target.closest('[data-flow]');if(!button)return;
  selectedFlow=button.dataset.flow;selectedStep=0;renderFlow();button.focus({preventScroll:true});
});
$('#flow-steps').addEventListener('click',event=>{
  const button=event.target.closest('[data-step]');if(!button)return;
  selectedStep=Number(button.dataset.step);renderFlow();document.querySelector(`[data-step="${selectedStep}"]`).focus({preventScroll:true});
});
$('#source-search').addEventListener('input',renderSources);
