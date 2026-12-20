const notes=visits.map(v=>v[3]);
const fields=(labels,values)=>labels.map((label,i)=>'<div><dt>'+label+'</dt><dd>'+values[i]+'</dd></div>').join('');
function renderNotes(i){
 select('#story').innerHTML=fields(['企业现状','需求痛点','方案建议','沟通进展'],notes[i].slice(1));
}
function choices(id,items,render,numbered=false){
 const group=select(id);
 const buttons=items.map((text,i)=>{
   const btn=document.createElement('button');
   btn.innerHTML=(numbered?'<small>0'+(i+1)+'</small>':'')+text;
   btn.onclick=()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn)); render(i)};
   group.append(btn);
   return btn;
 });
 buttons[0].click();
 return buttons;
}
show(0);
const steps=[
 ['客户接触','明确走访目标，约到熟悉业务的人','区县客户经理、企业负责人、信息化负责人','区县客户经理负责引荐，我先了解对方管什么、这次想解决什么。回访老客户时，我从专线和云资源的使用情况聊起。初次接触时，我会说明免费智改数转诊断能帮企业梳理哪些问题，再商定去哪些部门看现场。','走访重点、对接人和现场安排'],
 ['需求调研','找出最费人力、最容易出错的环节','车间主管、仓管员、质检人员','我请车间主管挑一张工单，跟着它走一遍。仓库凭什么发料，工人在哪里报工，成品由谁检验？每到一处，我都要看上一道工序交来的记录，问清哪些数据还得抄一遍、出了差错由谁核对。','工单流转记录、重复操作和异常情况'],
 ['诊断分析','让一线人员核实问题出在哪里','业务经办人、部门主管、信息化负责人','我把现场记录写进智改数转诊断书，按业务顺序列出谁记录、谁汇总、谁复核。以考勤为例，我会把请假审批和月底核薪连起来看，请人事指出哪一步还要手工对表，把当天没问清的规则留到复访时确认。','智改数转诊断书、复访问题清单'],
 ['方案汇报','帮决策人判断哪几件事值得先做','企业决策人、信息化负责人','我从诊断书里选出三四项建议，按实施难度从低到高排进汇报 PPT。以考勤为例，给信息化负责人演示补卡申请如何流转，再给决策人看月底能少核对哪几张表、还有哪些工作要靠人工完成。','方案汇报 PPT、建议实施顺序'],
 ['需求确认','定下本期建设范围和投入预期','企业决策人、业务负责人、客户经理','客户选定方向后，我只围绕入选事项细谈。例如客户想先做办公自动化和三星上云，我会演示审批流程，估算所需人力、费用和周期，再逐项说明申报条件、材料、时间及不确定因素。','本期建设清单、初步估算和暂缓事项'],
 ['联合踏勘','核实技术条件，让厂商算准工作量','厂商售前专家、工艺人员、设备负责人','我带厂商专家回到现场，把方案里的每项功能落实到具体工位。以制造执行系统（MES）为例，我们跟着一件产品逐道核对工序，确认设备能直接读取哪些参数、哪些需要工人填报、采集设备装在哪里。','采集点位、设备参数和人工填报项'],
 ['商务报价','让客户看清每笔费用对应的功能和服务','厂商、客户经理、企业采购负责人','厂商根据踏勘结果细化方案，向联通报成本价。我对照功能清单核实设备数量、安装工作和服务范围。联通内部确定对外报价后，由客户经理主谈，我配合解释费用依据和需要企业配合的事项。','报价明细、功能范围和技术说明'],
 ['项目交接','把客户承诺和交付范围逐项对齐','客户经理、项目实施经理','我把演示过、合同已包含和客户决定暂缓的功能分开列明。例如，报价只含出勤和加班时数汇总，就要写清自动核薪不在本期范围内。同时交代谁管人事、谁管网络、谁能确认班次规则。','交付范围、企业对接人和待确认规则']
];
choices('#steps',steps.map(v=>v[0]),i=>{
 const [,goal,who,how,out]=steps[i];
 select('#step').innerHTML='<h3>'+goal+'</h3><p>'+how+'</p><dl>'+fields(['沟通对象','阶段产出'],[who,out])+'</dl>';
},true);
const questions=['厂里有考勤机吗？','员工请假或漏打卡，谁来补录？','主管审批后，人事从哪里看到结果？','换班或跨夜班时，排班与打卡记录不一致怎么办？','月底算工资的人，还要把哪几张表放在一起核对？'];
let q=0;
function ask(){
 if(q===questions.length){q=0;select('#questions').replaceChildren()}
 const item=document.createElement('li');
 item.textContent=questions[q++];
 select('#questions').append(item);
 const done=q===questions.length;
 select('#answer').hidden=!done;
 if(done)select('#answer').innerHTML='<p>如果瓶颈在月底核对，先把排班、审批和出勤数据关联起来，再用一个已结算月份验证差异。若现有方式足够简单，就把预算留给更迫切的环节。</p>';
 select('#ask').textContent=done?'重新演示 ↺':'继续追问 ↓';
}
select('#ask').onclick=ask;
ask();
const serviceButtons=document.querySelectorAll('#factory .plant-map button');
const servicePanels=document.querySelectorAll('#serviceInfo > div');
serviceButtons.forEach((button,i)=>{
 button.setAttribute('aria-pressed',String(!servicePanels[i].hidden));
 button.onclick=()=>{
  serviceButtons.forEach((btn,j)=>{
   btn.setAttribute('aria-pressed',String(i===j));
   servicePanels[j].hidden=i!==j;
  });
 };
});
function proof(parent,key,title,ext='jpg'){
 const a=document.createElement('a');
 a.href='assets/photo/work/view/view-'+key+'.'+ext;
 a.className='proof';
 a.dataset.cap=a.title=title;
 const img=new Image();
 img.alt=title;
 img.loading='lazy';
 img.src='assets/photo/work/thumbs/thumb-'+key+'.jpg';
 a.append(img);
 a.onclick=e=>{
  e.preventDefault();
  const large=modal.querySelector('img');
  large.src=a.href;
  large.alt=title;
  modal.showModal();
  schedule();
 };
 parent.append(a);
}
proof(select('#award'),'gh-site','光华杯现场');
proof(select('#award'),'gh-slides','光华杯参赛方案 PPT','png');
proof(select('#award'),'gh-cert','光华杯获奖证书');
proof(select('#cert'),'ii-cert','工业互联网技术（中级）证书');
const menu=select('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{
  if(!menu.contains(e.target))menu.setAttribute('aria-expanded','false');
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu.setAttribute('aria-expanded','false');
});

// 本地直接打开时，使用浏览器 PDF 阅读器预览并保存。
if(location.protocol==='file:'){
  const pdf=select('.download');
  pdf.removeAttribute('download');
  pdf.target='_blank';
  pdf.rel='noopener';
  pdf.textContent='简历 PDF ↗';
}

const workScenes=[
 ['product','新品内化'],['interview','需求洽谈'],['records','客户档案'],
 ['design','方案精修','png'],['presentation','对客宣讲'],['coaching','赋能一线']
];
for(const scene of workScenes) proof(select('#wall'),...scene);
if(location.protocol==='file:') select('#starNotice').hidden=false;
