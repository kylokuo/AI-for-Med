# 海外乳腺癌 AI 产品与智能体：一手资料核查

核查日期：2026-12-03。目的：识别产品与业务机会，区分乳腺癌专病能力、真实流程接入和付费证据。以下页面均实际读取；公司自报指标不等于独立审计或临床验证。未检索到公开价目表时不估价。

## 核心判断

海外公开证据较强的商业化案例集中在乳腺影像筛查及其工作流，而患者导航的商业路径已经出现“患者免费、生命科学企业买单”。这些都不能自动等同于 LLM 自主智能体。五个案例中，Transpara、Vara、Lunit 和 iCAD 主要是算法与流程软件；Outcomes4Me 是 AI 患者导航平台，公开资料没有完整披露其自主规划与工具执行机制。

不能再把 Volpara 当作与 Lunit 相互独立的竞品；2025-11-06 官方已宣布统一品牌。iCAD、Kheiron 也应放在 RadNet/DeepHealth 体系下理解，而非按历史品牌数量计算独立竞争者。

## 竞品与商业证据对照

| 产品/主体 | 实际定位与乳腺专病性 | 流程入口 | 已核实的部署/临床证据 | 买单方与付费证据 | 不足以证明什么 |
|---|---|---|---|---|---|
| Lunit INSIGHT MMG + 原 Volpara 产品组合 | 乳片检测 AI，以及风险分层、图像质量、患者信息与报告工作流；非通用 LLM 智能体 | 筛查/影像科、医疗网络；原 Volpara 带来风险与质量工作流 | 2025-03-18 公司披露与阿布扎比 SEHA 签五年合同；范围覆盖14家医院及70余基层/门诊机构，预计五年分析10万余乳片 [G1] | 合同对方为医疗服务网络 SEHA；有明确多年度合同披露，金额/单片价未披露 | 计划覆盖机构数≠每家均已部署；预计处理量≠完成量；不能据此证明乳腺癌全病程 agent 收入 |
| ScreenPoint Transpara | 乳片读片支持、分流、密度与前片对照；乳腺专病，主要是影像 AI | 放射科乳片阅片与单/双读流程 | MASAI 随机试验及2026两年随访；FDA 数据库确认 Transpara 2.1.0 的 K241831，决定日2024-11-25 [G4-G6] | 医院/影像机构为直接用户；官网通过演示、IT 对接和渠道伙伴销售，具体合同价和收入未核实 | FDA 注册范围不等于所有新增功能全部获批；随机临床试验不等于客户采购或续约；不能推出死亡率降低 |
| Vara MG / Vara AI | 正常乳片分流、疑似漏诊 safety net、报告及连续监测；乳腺专病，非 LLM 对话 agent | 德国组织性筛查；影像工作流与质量监控 | PRAIM 是12中心、约46万人的真实世界实施研究；2026-09-02 公司宣布 Autonomous Triage CE 认证 [G7-G9] | 筛查机构/计划是目标客户；公司自报覆盖德国50%以上筛查，非独立合同台账，金额未披露 | 2025研究不是随机试验；自动无人阅片是新认证范围，不能用旧研究证明全国已按该方式运行；CE不等于指南已准入 |
| iCAD ProFound / DeepHealth | 检测、密度、风险乳腺影像产品及更大影像运营平台；非乳腺癌治疗 agent | 影像中心/放射科、PACS与阅片终端 | 2025-07-17 RadNet完成收购；公告称已安装1,500余医疗服务地点，产品组合部署50余国家 [G10-G11] | 医疗机构/影像服务商；既有安装基础及并购证据，未核实乳腺模块单独价格/续费 | 检测和风险模块监管不同；ProFound AI Risk明确非FDA-cleared，美国仅研究使用，不能笼统写全套FDA获批 |
| Outcomes4Me | 最初以乳腺癌为重要入口，现扩展多癌种的患者端 AI 导航；指南、症状/用药、临床试验与社区 | 院外患者上传/授权病历、理解方案、匹配试验/基因检测 | 官网提供免费 App；企业页有乳腺癌具体合作内容；2025-05-29 公司称28万余患者使用 [G12-G14] | 患者免费；面向生命科学企业的精准内容/营销、RWD、临床试验招募与PRO服务；公司称全球前十肿瘤药企中七家是客户 [G13-G14] | 使用者≠月活/付费患者；药企客户数不是审计收入；未见证据证明平台替代医生、改善生存或已形成医院EHR写回闭环 |

## 1. Lunit / 原 Volpara：多年度筛查合同，比泛泛合作更有信息量

**G1 — Lunit，2025-03-18，五年 SEHA 合同。**

链接：https://www.lunit.io/en/media-hub/lunit-secures-multi-year-contract-with-uaes-largest-healthcare-network-to-power-national-ai-breast-cancer-screening-program/

原文要点：“has signed a multi-year contract”；“Under the five-year agreement”；部署范围为14医院、70余基层/门诊机构，五年预计分析10万余乳片。2022年起PoC后进入合同阶段。可证明公司明确披露签约及目标部署范围；不能证明合同价格、回款或全部完成部署。正文标题中“national”是公司的命名，不能据此扩大为全阿联酋统一采购。

**G2 — Lunit，2025-11-06，Volpara统一品牌。**

链接：https://www.lunit.io/en/media-hub/volpara-now-operates-under-lunit-brand-advancing-a-unified-vision-for-ai-cancer-intelligence/

原文明确“Volpara Health Technologies will now operate under the Lunit brand”，承接2024年收购。组合覆盖风险预测、早检、图像质量与精准医学。10,000余医疗机构/65余国家是公司整体组合自报，不能当作某个乳腺癌智能体的客户数。

**G3 — Lunit官网，页面未标单独发布日期，访问2026-12-03。**

链接：https://www.lunit.io/en

当前产品导航已包括 INSIGHT MMG/DBT、Density、Risk Pathways、Quality Management、Live、Mammography Reporting、Patient Hub。SCOPE属于病理/生物标志物产品组合，具体研究或诊断用途须逐模块核验，不能将 INSIGHT 的器械许可外推到 SCOPE 乳腺癌疗效预测。

业务含义：影像入口正在整合患者风险与质量工作流。对于新进入者，“在乳片检测模型上再加聊天框”的差异较弱；利用已存在的风险结果衔接异常结果追踪和后续就医，可能更符合合作分工，但这仍是待验证机会。

## 2. Transpara：随机试验证据充分，但不是自主全病程医生

**G4 — FDA K241831，决定日2024-11-25。**

链接：https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K241831

实际读取的数据库字段：Device Name “Transpara (2.1.0)”；分类为 “Radiological Computer Assisted Detection/Diagnosis Software For Lesions Suspicious For Cancer”；Decision “Substantially Equivalent”。这是器械软件监管事实，不是自主诊疗许可。官网也提及K232096，但本次仅独立读取K241831。

**G5 — ScreenPoint官网，访问2026-12-03。**

链接：https://screenpoint-medical.com/

检测面向2D/3D乳片，提供工作流集成，列出多个具体机构用户证言及渠道合作入口。公司自称30余国家使用；并非经审计逐客户清单。临床产品主张不能跨地区/版本套用，官网明确“Not all features are available in all countries”。

**G6 — Lund University，2026-01-30，MASAI最终两年随访报道。**

链接：https://www.lunduniversity.lu.se/article/ai-support-breast-cancer-screening-fewer-missed-cancer-cases

研究者所在大学公告，而非单一厂商宣传：约106,000女性参加MASAI随机试验；AI按风险将乳片分至单读或双读，同时提供疑似灶标记。既往报告显示检出率增加29%、读片工作量降低44%。最终随访间期癌为82例对93例，描述性减少12%；大学稿称大肿瘤19%更少、侵袭性16%更少、侵袭亚型27%更少。这里的“侵袭性/invasive”与“aggressive subtype”不能混译为同一个指标。试验是non-inferiority设计；不能将12%写成已证实显著优效，更不能推出死亡获益。

正式论文题名在大学稿中给出："Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading without AI in the MASAI study: a randomised, controlled, non-inferiority, single-blinded, population-based, screening-accuracy trial", The Lancet, 2026, DOI 10.1016/S0140-6736(25)02464-X。出版商页403，本次依据大学完整新闻与下述公司稿交叉核对，不虚构论文置信区间。

公司2026-01-30稿：https://screenpoint-medical.com/insights/final-results-masai-trial

公司稿与大学稿在“大肿瘤百分比”19%/21%有差异，因此正式交付不建议引用该细项；两者对82/93、29%、44%、12%主干一致。

## 3. Vara：2026新出现自主正常报告认证，落地仍受筛查规则约束

**G7 — Eisemann等，Nature Medicine，2025-01-07。**

链接：https://www.nature.com/articles/s41591-024-03408-6

题名："Nationwide real-world implementation of AI for cancer detection in population-based mammography screening"。全文实际读取。

PRAIM为德国12站点、多中心、真实世界、非劣实施性观察研究；50–69岁；119位放射科医生，自由选择是否使用AI，非随机分组。摘要样本463,094，正文实施分析461,818，AI组260,739。若需一个总数，写“约46.3万”并说明口径。模型调整后的癌检出率6.7/千对5.7/千，增加17.6%（95%CI 5.7%–30.8%）；召回率37.4/千对38.3/千，差异-2.5%（CI -6.5%至1.7%）。不能写成已证明显著降低召回。

真实研究中的“normal triage”依旧有放射科医生阅片。论文另模拟让正常标记乳片直接正常报告的情景，但明确是“fictitious scenario”；不能将模拟自动化写成研究已经无人阅片。论文对正常标记片与其他片的读片时间比较，也不是AI组/对照组整体读片时间随机比较。

**G8 — Vara官方，2026-09-02，自主分流认证说明。**

链接：https://news.vara.ai/p/behind-the-worlds-first-autonomous

公司创始人Jonas Muff署名，宣称Autonomous Triage获CE，可对明显正常乳片自动报告而无需人工阅片。ATMON持续监测站点阈值、硬件与临床信号，越界时回退至人工阅片。没有在本次读取到独立认证证书，故用“公司宣布获CE”，不写已独立核验证书。

最有价值的限制来自公司原文：“Screening programmes will not adopt autonomous triage in clinical practice tomorrow”；认证为筛查指南和前瞻研究提供框架，现有/新增客户可能还未切换。公司自报德国60%以上筛查、每月250,000余次，与首页“50%以上”不完全同口径，只能当公司自报的覆盖线索，不取更大值当事实。

**G9 — Vara主页/研究页，访问2026-12-03。**

链接：https://www.vara.ai/ 与 https://www.vara.ai/research

提供2D/DBT、plugin/workflow、ATMON监测，主要面向放射科医生、筛查计划和公共机构。注意主页动态数字抽取出现“100,000/1.0%”等占位数，且 https://www.vara.ai/publications/praim 页面正文混入另一回顾性模拟研究内容，不能据此引用PRAIM数字。正式研究指标以Nature全文为准。

## 4. iCAD/DeepHealth：成熟乳腺AI被影像运营平台整合

**G10 — iCAD主页，访问2026-12-03。**

链接：https://www.icadmed.com/

ProFound Breast Health Suite包含检测、密度、风险；面向2D/3D乳片，提供不同PACS/工作站输出与部署方案。主页明确：ProFound AI V3和PowerLook Density获得FDA clearance等；**ProFound AI Risk未获FDA clearance，美国仅研究使用**，虽然已有CE/加拿大许可。产品组合的风险模块不能借检测模块的许可宣传。

**G11 — RadNet/iCAD，2025-07-17，完成收购。**

链接：https://www.icadmed.com/about/news-events/press-releases/radnets-wholly-owned-subsidiary-deephealth-completes-acquisition-of-icad/

公司披露完成收购而非仅签意向；iCAD安装基础1,500余医疗服务地点，50余国家，旨在扩展到每年1,000万余乳片（后者为整合计划/规模表述，非全部既成处理量）。公告说明DeepHealth还整合Kheiron等乳腺AI资产，DeepHealth OS为云原生影像临床和运营工作流平台。可证明平台整合趋势及既有安装基础，不证明新增“agent”收入。

## 5. Outcomes4Me：患者免费，企业围绕触达、数据和临床研究付费

**G12 — Our Story，页面未标发布日期，访问2026-12-03。**

链接：https://outcomes4me.com/our-story/

患者授权/提供病历和病史后，平台按诊断与分期给出NCCN指南相关治疗选择、临床试验和潜在遗传检测信息。页面明确“Get Our Free App”；产品已非仅乳腺癌，但列出DCIS、早期/转移性、HER2、激素受体及绝经状态等乳腺癌内容体系。不要把“AI-driven platform”自动翻译为已实现自主agent。

**G13 — For Life Sciences，页面未标发布日期，访问2026-12-03。**

链接：https://outcomes4me.com/for-life-sciences/

企业产品明确列出：Content & Precision Marketing、Real-world Data、Clinical Trials，后者覆盖早期招募和后期PRO；介绍资格预筛、完整医疗记录/资格包与患者管理系统。存在具体Invitae基因检测合作、Foundation Medicine乳腺癌基因检测认知研究，以及HR+/HER2-转移性乳腺癌患者内容触达案例。所谓预筛效率5–10倍为公司案例宣传，未读取完整案例的方法，不作为已验证效率指标。

可证明企业提供何种采购价值，但没有公开逐客户合同金额、数据定价或独立乳腺癌业务收入。内容营销/药企触达与中立治疗导航之间存在潜在激励张力，这是商业模式需要审查的机制，不能因此断言产品已发生不当推荐。

**G14 — 公司融资/商业公告，2025-05-29。**

链接：https://outcomes4me.com/press-release/outcomes4me-secures-21m-in-funding-to-accelerate-ai-driven-innovation-and-drive-global-expansion-to-transform-cancer-care/

公告披露融资2,100万美元，总融资3,800万美元；28万余癌症患者使用；2022年商业化，全球前十肿瘤药企中七家为客户。这些是公司商业披露，强于单纯“签战略合作”，但没有审计收入、活跃用户、续费或乳腺癌亚群效果，不应用融资额衡量业务收入。2026主页“300,000+ patients supported”是更晚口径，也仍是公司自报。

## 横向业务含义及推翻条件

1. **影像筛查AI已有规模化证据，但自主大模型全病程智能体尚不能据此成立。** 最强反方是Vara新自主分流CE及DeepHealth工作流整合，说明自主执行可能先在窄任务成熟；若出现跨院真实使用、明确医疗器械范围和多年度独立采购的乳腺癌全病程 agent，应上调判断。
2. **患者导航有药企/生命科学企业支付路径，但不能假设中国可直接复制。** 最易错在美国基因检测可及性、临床试验渠道和数据授权规则；若中国公开采购、RWD合约与续费证明这一模式有稳定预算，可上调可复制性。若中立性/授权成本吃掉商业回报，应优先医院主导、企业仅买研究服务的替代路径。
3. **新进入者更适合寻找检测结果之后的流程缺口，而非再做一个同质检测/聊天工具。** 最强反方是大型影像平台正向风险/患者流程扩张。若它们已在目标医院完整覆盖异常结果追踪、病理确诊衔接与院外依从管理，所谓缺口不成立；需通过真实医院流程访谈验证。

## 检索边界

本次以官方站点导航、WordPress公开接口和原始文献直接核查为主。Shell中的Google仅返回JS跳转，Bing RSS出现明显不相关结果，未采信。Belong.life/Dave官网路径本次返回域名配置404；Kheiron旧官网取回403，不能据历史印象写当前功能/定价，因此未列为独立核实案例。Owkin现官网已突出AI Scientist/K Pro，与历史乳腺诊断产品组织归属可能不同，本次未完成产品转移核验，未列入当前乳腺癌临床竞品。检索失败不表示产品不存在或已经停业。
