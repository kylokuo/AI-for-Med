# 乳腺癌医疗智能体：临床证据与商业化边界核查

核查日期：2026-12-03。范围：乳腺癌专病 LLM、agentic 系统、MDT 准备、患者交互；以成熟影像 AI 作证据成熟度对照。本文件为主报告的原始证据底稿。

检索使用 Europe PMC REST API 的 PubMed/PMC 元数据与摘要，并对可用 PMC 全文补查。主要检索式包括 `TITLE_ABS:"breast cancer" AND ("large language model" OR "multi-agent" OR "multiagent" OR "agentic")`、乳腺癌+chatbot+randomized、乳腺癌+multidisciplinary+language，以及 MASAI、PRAIM。结果中排除 multi-agent 化疗、纯分子研究、无乳腺适用性论述。本文所述“未检得”只指本次检索覆盖，不能推导为全球不存在。

## 一、对产品决策最有用的判断

乳腺癌领域已经出现可核实的 agentic 产品原型和真实临床文书数据验证，但最扎实的近期用途是**病历结构化、病例摘要、循证资料维护**。治疗建议研究已有较多，但主要是回顾性病例或标准化/合成病例评分；高一致率不代表前瞻性改善结局。患者聊天工具确有真实随机试验，部分却属于固定内容或较早期 chatbot，不能作为新一代 LLM 自主诊疗的验证。

这一判断最可能在三处出错：检索未覆盖正在实施但未公开的研究；某些“LLM-CDS”已实际使用多智能体而论文架构未披露；产品功能迭代速度快于论文。最强反方是 2026 年通用 LLM 盲评和回顾性评分已非常强；但若出现乳腺癌专病 agent 在多中心真实诊疗中前瞻性降低严重错误、缩短诊疗时间并可重复的结果，才足以改变“优先辅助流程”的判断。

## 二、智能体与工作流：最直接证据

### E1. 乳腺病理报告抽取 agent：真实数据显著低于合成数据

- 文献：Hart SN, Bergamaschi TS. “Agent-based large language model system for extracting structured data from breast cancer synoptic reports: a dual-validation study.” *JAMIA Open*, 2026-02-17. DOI: 10.1093/jamiaopen/ooag016。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/41756715/)；[PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12932940/)；[Europe PMC 核验记录](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:41756715&format=json&resultType=core)。
- 架构：顺序执行的专用 LLM agents；CAP 规范化为 8 节、86 子节、229 字段；比较七种模型。
- 设计：864 个合成受控测试；90 份真实病理报告中的 6,651 个人工标注字段。
- 摘要原文关键句：“Real-world evaluation revealed field extraction recall ranging from 61.8% to 87.7%”；合成准确率 93.8%–99.0%。
- 边界：摘要把真实与合成差距描述为 11–32 个百分点；两类指标并非完全相同，应避免将其机械相减。即便最好模型，真实字段仍有约 12% 未召回。14B DeepSeek-R1 的真实召回 77.6%，高于 70B 的 70.4%，模型越大不必然越好。
- 产品意义：可以自动预填数据库/MDT 卡片；关键字段必须人工确认，尤其 ER/PR/HER2、分期、切缘、淋巴结。不能声称全自动高准确率临床数据底座。
- 未证明：多中心泛化、临床错误率下降、医院持续采购。

### E2. 乳腺癌 Living-OEP：明确 agentic 的循证平台，验证对象是文献数据

- 文献：Rugo H, Forsythe A, et al. “Development and validation of a human-supervised AI-augmented living oncology evidence platform: a breast cancer pilot study.” *ESMO Real World Data and Digital Oncology*, 2026-09-01. DOI: 10.1016/j.esmorw.2026.100770。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/42729682/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13563553/)。
- 架构：GPT-4.1、o3、Claude Sonnet-4；任务分解、自我调试、输出验证；人工主导并监督，模拟 Cochrane 标准的系统综述。
- 设计：训练材料为跨乳腺/肺/前列腺癌 29,236 份临床试验摘要；以 1,997 个人工标注作基准；8 个乳腺癌治疗场景比较其他聊天工具。**29,236 不是乳腺癌患者数，也不是乳腺癌专属摘要数。**
- 摘要原文：“review accuracy ranged from 95.1% to 97.2%”；“Extraction accuracy ranged from 51.1% to 99.4%, with three variables still undergoing iterative refinement.”
- 可支持：人工监督的循证更新和证据链接可作为产品核心；低质量字段仍需人工清洗。
- 未证明：作者明确要求未来研究评估 physician workflows、clinical decision-making 与落地影响；不能把文献抽取准确率当成治疗推荐准确率。

### E3. MDT 摘要平台：有节时信号，试验场景仍为模拟

- 文献：Lajmi N, Patel M, et al. “Simulation-Based Evaluation of a Large Language Model-Enabled Clinical Decision Support Platform in Oncology.” *JCO Clinical Cancer Informatics*, 2026-01-28. DOI: 10.1200/cci-25-00244。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/41604603/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12863596/)。
- 设计：来自英国、美国、西班牙、新加坡的 26 名肿瘤科医生；同一参加者分别使用 LLM-CDS 和模拟 EHR，为**合成乳腺癌病例**准备 MDT 摘要。
- 摘要原文：“6:55 v 8:47 minutes; P < .001”；完整性 3.93 vs 3.13，正确性和简洁性相似；87% 愿推荐，SUS 65.7；认知负荷差异不显著。
- 产品意义：最适合用 MDT 准备时长和摘要遗漏作为验收指标。此研究能支持开展院内试点，不能证明日常 EMR 集成、真实患者安全或真实年度 ROI。
- 分类边界：LLM 工作流辅助，不应在未核实架构时写成多智能体。

### E4. 长期治疗时间线抽取：较大真实队列、外部验证，仍不是自主诊疗 agent

- 文献：Tariq A, Sikha M, et al. “Open-Source Hybrid Large Language Model Integrated System for Extraction of Breast Cancer Treatment Pathway From Free-Text Clinical Notes.” *JCO Clinical Cancer Informatics*, 2025-06-27. DOI: 10.1200/cci-25-00002。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/40577660/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12208650/)。
- 设计：UMLS parser + 微调 LLM 的两阶段框架；Mayo 26,692 名乳腺癌患者内部开发验证；Stanford 随机 162 名患者外部验证。
- 结果：平均 AUROC 内部 0.942、外部 0.924；平均敏感度 79.2%、特异度 76.2%。开箱零样本 LLM 高特异、低敏感，专项适配有价值。
- 产品意义：适合病程整理、科研队列、随访时间线，数据治理可能形成差异化。作者提供 Docker/学术开源许可，不等于可直接商业使用，需另核许可证条款。

## 三、治疗推荐：强表面分数与真实诊疗仍有距离

### E5. TheSerenityBot：指南增强有效，但样本小且排除转移性患者

- 文献：Goh SSN, Mariappan R, et al. “Augmenting Large Language Models With National Comprehensive Cancer Network Guidelines for Improved and Standardized Adjuvant Therapy Recommendations in Postoperative Breast Cancer Cases.” *JCO Clinical Cancer Informatics*, 2025-11-05. DOI: 10.1200/cci-24-00243。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/41191848/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12604537/)。
- 设计：新加坡国立大学医院 50 名术后乳腺癌患者，回顾性，七类辅助治疗，对照 MDT；转移性病例排除。
- 结果：2023 NCCN 指南增强 Claude-2 的 TSB 总体准确度 0.89，原 Claude-2 0.86，GPT-4 0.78。
- 边界：某些细分建议差异显著，并非所有类别均提高；旧模型比较不能推出优于 2026 通用大模型。作者称 prospective trials ongoing，**正在进行不等于已有前瞻性阳性结果**。

### E6. 七中心盲评：专门医疗系统未必胜过通用模型

- 文献：Freudenberg J, Knitza J, et al. “AI-enabled clinical decision support in breast cancer care: a blinded multicenter benchmarking study comparing medically specialized with a general-purpose system.” *Journal of Medical Systems*, 2026-07-04. DOI: 10.1007/s10916-026-02434-w。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/42400697/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13332881/)。
- 设计：20 个标准化乳腺癌病例，七家大学乳腺中心专科医生盲评；Prof. Valmed、OpenEvidence、ChatGPT-5 Thinking。
- 结果：ChatGPT-5 Thinking 所有评价类别更高，在 96.4% 的“评价者×病例”组合排第一；OpenEvidence 3.6%，Prof. Valmed 0%。耗时分别 159±58、9±1、35±4 秒（原文模型顺序：ChatGPT、OpenEvidence、Prof.Valmed）。
- 重要边界：论文讨论 medically specialized/监管，不代表两款产品均获同一监管许可，须逐款核查。20 个标准化病例评分不是临床 RCT。
- 业务含义：只靠“医疗专用+RAG”标签不足以建立壁垒；工作流、验证、数据来源、成本和医生控制权更重要。此研究也反驳“一律专病模型优于通用模型”。

### E7. 多基因检测改变一致率：LLM 不能补回缺失的关键生物信息

- 文献：Buonaiuto R, Caltavituro A, et al. “Analysis of Large Language Model Decision Making in Hormone Receptor-Positive/Human Epidermal Growth Factor Receptor 2-Negative Early Breast Cancer.” *JCO Clinical Cancer Informatics*, 2026-03-06. DOI: 10.1200/cci-25-00230。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/41791000/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12986038/)。
- 设计：单中心日常病例 607 人 + 前瞻性多中心 PRO BONO 来源病例 237 人；比较 GPT-4o 与医生在 Oncotype DX 检测前后辅助治疗建议的一致性。
- 结果：检测前一致 68%、70%；检测后增至 93%、90%。检测前医生较模型更常建议化疗。
- 边界：**病例来自前瞻性队列，不等于本研究前瞻性随机让 AI 介入治疗。** 模型尤其难预测高基因风险，不能替代检测。
- 产品意义：缺字段追问、提示补充必要检测，可能比直接给方案更有价值。

### E8. 真实晚期病例评分：较好指南表达不等于更适合患者

- 文献：Li M, Yu Y, et al. “Large language models for breast cancer treatment planning: a blinded real-world evaluation of DeepSeek, ChatGPT, and oncologist recommendations.” *Frontiers in Digital Health*, 2026-06-30. DOI: 10.3389/fdgth.2026.1862730。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/42453682/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13366216/)。
- 设计：213 名 I–IV 期患者去标识记录，回顾性；三名盲评专家；DeepSeek V3.1、ChatGPT-5、既往实际医生方案。
- 结果：5 分评分 DeepSeek 4.91±0.36、ChatGPT 4.65±0.62、医生 3.82±0.63；随分期升高，AI 与医生一致程度下降，IV 期尤其涉及经济负担等现实约束。
- 边界：回顾性根据统一资料进行“指南标准化评分”，不能宣称 AI 实际诊疗优于医生；历史决策拥有的约束与模型输入未必对等。

补充反例：2023 年 10 病例研究曾出现将 HER2 1+、HER2 2+/FISH 阴性患者误列为需抗体治疗，DOI [10.1007/s00404-023-07130-5](https://doi.org/10.1007/s00404-023-07130-5)，[PubMed](https://pubmed.ncbi.nlm.nih.gov/37458761/)。该错误受模型版本、当时适应证和临床场景约束，不能直接概括为今日所有 HER2-low 抗体药物使用都错误。

## 四、患者端：有真实 RCT，但效果并非一致

### E9. 放疗教育 RCT：总体焦虑终点没有改善

- 文献：Lee J, Byun HK, et al. “A Study on Breast Cancer Patient Care Using Chatbot and Video Education for Radiation Therapy: A Randomized Controlled Trial.” *International Journal of Radiation Oncology, Biology, Physics*, 卷期年份 2025；首次在线 2024-12-26。DOI: 10.1016/j.ijrobp.2024.12.012。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/39732344/)。
- 设计：145 名患者完成分析；video+chatbot、video+paper、paper+chatbot、paper+paper 四组；APAIS 主终点，另 STAI、LASA。
- 摘要原文：“No significant interaction was observed between groups and time for the APAIS, STAI, or LASA.”
- 边界：≤50 岁、实际使用数字材料者有改善趋势，属于未预先计划的按方案亚组，不能替代总体阴性结果。不能营销为已证实普遍减轻乳腺癌焦虑。

### E10. 遗传检测前咨询 RCT：小样本可接受性支持

- 文献：Al-Hilli Z, Noss R, et al. “A Randomized Trial Comparing the Effectiveness of Pre-test Genetic Counseling Using an Artificial Intelligence Automated Chatbot and Traditional In-person Genetic Counseling in Women Newly Diagnosed with Breast Cancer.” *Annals of Surgical Oncology*, 2023-08-11. DOI: 10.1245/s10434-023-13888-4。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/37567976/)。
- 设计：39 人入组，37 人随机；chatbot 19、遗传咨询师 18；0–III 期且不符合 NCCN 检测标准的女性。
- 结果：知识评分中位数 11 vs 12，P=.09；满意度 30 vs 30，P=.19；全部接受检测。
- 可支持：标准化检测前教育可作为服务入口。**无显著差异不自动等于统计等效或非劣**；小样本和人群范围限制外推，不能替代阳性结果解释/复杂遗传咨询。

### E11. 化疗自我管理 RCT：有阳性研究，模型代际与研究质量须分开

- 文献：Tawfik E, Ghallab E, Moustafa A. “A nurse versus a chatbot ‒ the effect of an empowerment program on chemotherapy-related side effects and the self-care behaviors of women living with breast Cancer: a randomized controlled trial.” *BMC Nursing*, 2023-04-06. DOI: 10.1186/s12912-023-01243-7。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/37024875/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10077642/)。
- 设计：埃及单中心 150 人；ChemoFreeBot、护士教育、常规护理各 50；自报症状和自我照护行为。
- 结果：作者报告 chatbot 组症状和自我照护改善，但摘要事后检验 P 值符号存在内部不一致（写显著却出现 `p > .001`）；不能沿用其具体 P 值营销。注册是回顾性。
- 边界：对信息可及性支持较强，未证明降低急诊、住院、严重不良事件或成本；作者称 cost-effective 不能等同于完成经济学分析。早期 chatbot 不能证明 LLM agent 安全。

### E12. 新 LLM 情绪管理多中心试验仍为方案

- 文献：Luo M, Duan C, et al. “Efficacy of a large language model-driven application for emotion management in breast cancer patients (EMBRACE): protocol for a multicentre randomised controlled trial.” *BMJ Open*, 2026-10-28. DOI: 10.1136/bmjopen-2026-126107。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/42951296/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13723869/)。
- 本次已核实标题、日期和发表状态；摘要元数据缺失。只能列为前瞻性研究布局信号，不能当完成结果。

跨研究核验：Hui V, Tian L, et al. “Leveraging AI chatbots in supporting breast and ovarian cancer patients: A scoping review.” *Digital Health*, 2026. DOI [10.1177/20552076261451390](https://doi.org/10.1177/20552076261451390)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/42136929/)。19 篇入选，教育16、临床支持14、心理11（可重叠）；5 篇使用 LLM；用户满意度通常高但临床 RCT 效果混合。支持把体验指标和临床结局分开。

## 五、成熟度对照：影像 AI 有大规模真实证据，但不是 LLM agent

### E13. MASAI 2026 主终点：随机试验，间期癌非劣

- 文献：Gommers J, Hernström V, et al. “Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading without AI in the MASAI study: a randomised, controlled, non-inferiority, single-blinded, population-based, screening-accuracy trial.” *The Lancet*, 2026. DOI: 10.1016/S0140-6736(25)02464-X。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/41620232/)。
- 设计：瑞典 105,934 名女性随机，19 名排除；AI 分配单/双阅片并提供检测辅助，对照常规双阅片；NCT04838756。
- 结果：间期癌 1.55 vs 1.76/1000，比例比0.88，95%CI0.65–1.18，P=.41，达到预设20%非劣界值；敏感度80.5% vs73.8%，P=.031；特异度均98.5%。
- 严禁误读：**不能写显著降低间期癌12%**；描述上更少但CI跨1。没有死亡率终点结论，也不能直接外推中国更年轻/超声为主的人群或AI治疗建议。

### E14. PRAIM：46万例前瞻性真实部署，非随机

- 文献：Eisemann N, Bunk S, et al. “Nationwide real-world implementation of AI for cancer detection in population-based mammography screening.” *Nature Medicine*, 2025-01-07. DOI: 10.1038/s41591-024-03408-6。
- 来源：[PubMed](https://pubmed.ncbi.nlm.nih.gov/39775040/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11922743/)。
- 设计：德国12站点，119名放射科医生，50–69岁女性463,094人，其中260,739人AI支持；医生自主选择是否使用AI，观察性前瞻性实施研究。
- 结果：癌检出率6.7 vs5.7/1000，增加17.6%（95%CI5.7%–30.8%）；召回37.4 vs38.3/1000，非劣；活检PPV64.5% vs59.2%。
- 边界：非随机，有选择与混杂可能；不等于死亡率降低。可证明AI参与真实规模筛查工作流，不能证明所有产品或LLM agent达到同样成熟度。

## 六、商业产品应使用怎样的验证目标

| 拟做产品 | 现有直接证据 | 本地应补的关键验证 | 不宜使用的宣传替代指标 |
|---|---|---|---|
| 病例摘要/MDT准备 | 合成病例节时；真实文书抽取 | 全流程人工复核后净节时、关键字段漏错、医生采纳 | 单次模型生成速度、合成准确率 |
| 乳腺癌循证助手 | 人工监督资料综述和字段抽取 | 引文真实性、版本更新延迟、对真实决策的帮助 | 文献库规模、泛问答正确率 |
| 辅助治疗建议 | 回顾性一致率、标准病例盲评 | 真实病例前瞻性安全、缺字段拒答、药物可及性和患者意愿 | “比医生分数高”、MDT一致率即治愈率 |
| 院外随访/患者教育 | 有真实RCT，结果混合且多为旧式bot | 留存、按期复诊、报警处置率、护士负担、严重事件 | 满意度、聊天次数、未预设亚组阳性 |
| 自动科研数据库 | 大队列抽取+小型外部验证 | 关键字段真实召回、跨院迁移、标注复核成本 | AUROC代替所有字段准确率 |

本次未检得乳腺癌多智能体自主制定并执行治疗的、已完成的多中心随机临床获益证据。可将其视为当前公开证据缺口，不得写成“所有乳腺癌agent均无临床使用”。
