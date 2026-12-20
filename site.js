const visits = [
  ['江苏德威涂料有限公司','涂料制造 · 机器视觉质检',[1],
    ['化工材料','已申报四星上云，涂料按客户要求定制。','成品靠目测，批次间的差异难以稳定判断。','用标准样品建立光谱图像参照，再与待检样品比对。','拟与企业核对检测可行性和预算。']],
  ['南通优睿半导体有限公司','2024.05.22 · 车间设备联网',[2],
    ['半导体','按图纸加工，已有 ERP 与 MES。','两套系统未贯通，部分数据需要手动转存。','先比较几个关键工序的数据传递方式，评估设备联网能省下哪些操作。','客户暂未将联网列为重点，计划带同业案例复访。']],
  ['江苏启安建设集团有限公司','2024.05.22 · 机房安全与备用线路',[3],
    ['建筑机电','企业自行建设楼宇网络，使用云桌面。','需要保障机房安全与办公网络连续性。','梳理机房管理与访问权限，讨论备用互联网线路。','明确机房安全与 100M 备用线路两个方向。']],
  ['南通中集太平洋海洋工程有限公司','2024.05.29 · 船舶制造与厂区人员定位',[4,5],
    ['船舶海工','厂区面积大，已有办公系统与专线。','人员分散，难以及时掌握所在区域。','从船舶行业巡检案例切入，比较安全帽、工牌和手机定位。','发现人员定位需求，待立项后细化方案。']],
  ['江苏神通阀门股份有限公司','2024.06.13 · 新厂区智能仓储',[6],
    ['机械装备','阀门按需定制，新厂区计划建设立体仓库。','AGV 与无人叉车需要稳定的移动通信。','结合智能仓储案例，讨论无线覆盖与 5G 专网。','计划在厂区建设推进后带仓储规划复访。']],
  ['江苏康耐特光学有限公司','光学制造 · 多仓库存管理',[7,8],
    ['光学制造','定制镜片分布在七个仓库，已试用扫码系统。','型号多，人工盘点要逐一核对数量与库位。','结合仓储案例，建议选取局部库区验证扫码出入库和库存追踪。','客户认可小范围试点建议，待细化方案。']],
  ['江苏吉莱微电子股份有限公司','半导体制造 · 设备互联与自动点检',[9],
    ['半导体','已有 ERP、MES，厂内设备达数千台。','人工点检耗时，移动设备布线困难。','讨论使用 5G 连接设备、支持点检数据采集。','客户关注持续通信费用，仍在评估。']],
  ['启东姚记扑克实业有限公司','印刷制造 · 质量检测与作业规范',[10],
    ['印刷包装','定制卡牌生产已实现部分自动化。','需要兼顾质量检查、操作规范和生产保密。','讨论机器视觉质检和作业行为识别的应用环节。','识别出两个改造方向，拟复访确认。']],
  ['江苏永银化纤有限公司','化纤制造 · 生产数据采集',[11,12],
    ['化工材料','已部署 MES，生产数据仍主要依赖人工统计。','系统缺少持续、完整的现场数据。','先补齐关键工序的数据采集，优先发挥现有系统的作用。','明确分步改造建议，待复访讨论。']],
  ['启东市威尔化纤有限公司','化纤制造 · 三星上云申报',[13,14],
    ['纺织服装','当地经发部门引荐的小微化纤企业。','企业关注上云申报条件及前期投入。','核对三星上云基本条件，说明申报与分阶段付费方式。','企业负责人当场表达签约意向。']],
  ['乔德（南通）纺织品有限公司','家纺制造 · 五星上云评估',[15],
    ['纺织服装','已有四星上云基础，曾投入机房改造。','需要判断已有投入是否满足五星申报要求。','与企业一起梳理投入情况，初步评估申报可行性。','双方达成合作意向，约定对接材料。']],
  ['广东鸿图南通压铸有限公司','精密压铸 · 五星上云申报服务',[16],
    ['汽车零部件','精密压铸企业，首次走访已形成合作意向。','申报前需进一步确认政策与合规要求。','邀请申报专家联合复访，逐项解读五星上云条件。','客户同意采用申报服务，后续准备材料和答辩。']],
  ['欧利宝纺织有限公司','纺织制造 · 四星上云申报服务',[17],
    ['纺织服装','已通过三星上云认定，使用 ERP 和财务系统。','需要核对投入与四星申报要求是否匹配。','联合财务梳理软件服务及网络通信支出，说明材料要求。','双方就四星上云服务达成合作意向。']],
  ['江苏芝麻工具有限公司','电动工具制造 · 新厂办公信息化',[18],
    ['机械装备','已采用机器质检，考勤与计件依赖人工核对。','目前团队规模小，全面引入 OA 的需求有限。','结合企业扩厂计划，讨论办公协同系统的引入时机。','将新厂投用前的规划阶段作为跟进节点。']],
  ['江苏凯帝商业设施有限公司','商业设施制造 · 产线条码追溯',[19,20],
    ['机械装备','日常安排主要依靠工作群。','难以掌握产品流转到了哪道工序、各环节耗时多久。','沿产线梳理作业流程，提出以条码记录工序流转。','客户认同追溯方向，双方开始讨论具体措施。']],
  ['点夺机电工程江苏有限公司','机电工程 · 备用电源与机房改造',[21],
    ['建筑机电','新上财务系统，同时有机房改造计划。','办公协同、系统对接和供电连续性需要排出优先级。','优先讨论备用电源与机房改造，准备联合厂商核对配置。','明确优先需求，拟带方案复访。']],
  ['南通优睿半导体有限公司','半导体封测 · 省级智能车间申报',[22],
    ['半导体','本次调研覆盖工单下发、领料和设备采集。','仓储仍依赖人工登记，需评估智能车间申报基础。','介绍省级智能车间要求，结合案例说明系统与数据准备工作。','客户有意了解申报服务方案及报价。']],
  ['启东中远海运海洋工程有限公司','海洋工程 · 智慧焊接试点',[23],
    ['船舶海工','厂区有约两千台焊机，另有定位与仓储需求。','希望了解焊接用气情况，判断节气空间。','提出用传感器监测气量、自动调节阀门，先选两台验证。','客户同意两台试用建议，实际节气效果待验证。']],
];

const select = s => document.querySelector(s);
const photos = select('#photos');
const modal = select('dialog');
let index = 0;

let timer;
let paused = false;
let inView = false;
new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting;
  schedule();
}).observe(photos);
const png = new Set([4,5,6,7,13,14,15,16,17,19,20]);
const photoPath = id => 'assets/visits/image'+id+(png.has(id)?'.png':'.jpeg');
function schedule(){
  clearTimeout(timer);
  if(inView && visits.length>1 && !paused && !modal.open && !document.hidden) timer=setTimeout(()=>show(index+1),5000);
}
function show(next){
  index=(next+visits.length)%visits.length;
  const [name,topic,ids]=visits[index];

  select('#count').textContent=String(index+1).padStart(2,'0')+' / '+visits.length;
  select('#topic').textContent=topic;
  select('#company').textContent=name;
  select('#industry').textContent=notes[index][0];
  renderNotes(index);
  photos.replaceChildren(...ids.map((id,n)=>{
    const button=document.createElement('button');
    const img=new Image();
    img.src=photoPath(id);
    img.alt=name+'拜访现场 '+(n+1);
    button.title='点击放大';
    button.style.setProperty('--photo','url("'+img.src+'")');
    button.append(img);
    button.onclick=()=>{
      const large=modal.querySelector('img');
      large.src=img.src;
      large.alt=img.alt;
      modal.showModal();
      schedule();
    };
    return button;
  }));
  photos.animate([{opacity:.4,transform:'translateX(10px)'},{opacity:1,transform:'none'}],
    {duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:320});
  schedule();
}
select('#prev').onclick=()=>show(index-1);
select('#next').onclick=()=>show(index+1);
function pause(value){
  paused=value;
  select('#toggle').setAttribute('aria-label',paused?'继续轮播':'暂停轮播');
  select('#toggle').textContent=paused?'▶':'Ⅱ';
  schedule();
};
select('#toggle').onclick=()=>pause(!paused);
modal.onclick=()=>modal.close();
modal.onclose=schedule;
document.addEventListener('visibilitychange',schedule);
