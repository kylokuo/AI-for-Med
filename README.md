# AI for Med · 医疗 AI 研究与决策入口

围绕医疗 AI 行业、公司产品和专病应用的研究网站。将调研报告、竞品信息、医院采购与临床研究整理为可检索、可比较、可追溯来源的网页，支持产品分析和业务决策。

**[访问网站 →](https://kylokuo.github.io/AI-for-Med/)**

## 专题入口

| 专题 | 主要内容 | 在线访问 |
|---|---|---|
| 乳腺癌专区 | 国内外竞品、病程任务地图、医院采购、临床证据，以及治疗期管理和复诊资料整理两条切入路径 | [进入专区](https://kylokuo.github.io/AI-for-Med/breast-cancer.html) · [完整报告](https://kylokuo.github.io/AI-for-Med/breast-cancer-report.html) |
| 医疗 AI 决策桌面 | 行业与产品数据库、医生端和患者端竞品、产品机会及决策视图 | [进入工作台](https://kylokuo.github.io/AI-for-Med/医疗AI决策桌面.html) |
| 临床研究 × AI 调研 | 国内临床研究、AI 应用、太美产品与商业模式，以及院内外场景和证据对照 | [阅读调研](https://kylokuo.github.io/AI-for-Med/clinical-ai-research-dashboard.html) |
| 京东 × 阿里 × 讯飞 × 蚂蚁 | 公司产品模块、医院合作、交付方式，以及上线、采购和持续付费的证据边界 | [查看公司比较](https://kylokuo.github.io/AI-for-Med/jd-alibaba-iflytek-ai-medical.html) |

各专题独立维护，资料截止日期以对应页面和来源笔记为准。

## 如何阅读证据

项目优先使用医院、监管机构、采购公告、公司正式披露及原始研究，区分以下几类信息：

- **产品发布与能力宣称**：说明产品定位，不直接证明真实部署或临床效果。
- **医院实际使用**：说明流程和组织存在，不直接证明付费、规模化或因果获益。
- **采购与合同**：核查采购范围、买方及供应商，不将预算、成交额、回款和软件收入混用。
- **临床研究**：保留样本、人群、研究设计、任务和指标，区分模拟评价与真实临床结局。
- **商业持续性**：续约、持续使用和独立收入需另有证据，不能由合作、覆盖人数或融资额推定。

医疗大模型、影像 AI、传统辅助决策系统与智能体按实际能力分别讨论。内容用于行业与产品研究，不用于个体诊疗决策。

## 仓库结构

```text
.
├── index.html                         # 网站主页与专题入口
├── breast-cancer.html                 # 乳腺癌交互专区
├── breast-cancer-report.html          # 乳腺癌完整报告网页
├── 医疗AI决策桌面.html                 # 行业与产品决策工作台
├── 医疗AI智能体行业数据库.html          # 行业数据库页面
├── clinical-ai-research-dashboard.html # 临床研究 × AI 专题
├── jd-alibaba-iflytek-ai-medical.html  # 四家公司比较
├── assets/                            # 页面样式、交互数据、脚本与图片
├── research_notes/                    # 来源核查、证据底稿与开源评估
├── scripts/
│   └── build-breast-report.py         # 生成乳腺癌报告网页与来源数据
├── .github/workflows/deploy-pages.yml # GitHub Pages 自动部署
└── *.md                               # 调研报告与竞品分析
```

## 本地预览

网站以静态 HTML、CSS 和 JavaScript 为主，没有统一的前端构建步骤。安装 Python 3 后，在仓库根目录运行：

```bash
python -m http.server 8000 --bind 127.0.0.1
```

打开 [http://127.0.0.1:8000/](http://127.0.0.1:8000/)。预览其他专题时保持服务运行。

## 更新内容

一般专题直接修改对应 HTML，来源底稿保存在 `research_notes/`。乳腺癌专题的维护位置如下：

| 内容 | 维护文件 |
|---|---|
| 完整报告与编号来源 | [乳腺癌医疗智能体现状与业务机会.md](乳腺癌医疗智能体现状与业务机会.md) |
| 竞品、病程、研究摘要及流程节点 | [assets/breast-cancer-data.js](assets/breast-cancer-data.js) |
| 页面结构、交互与样式 | [breast-cancer.html](breast-cancer.html)、[assets/breast-cancer.js](assets/breast-cancer.js)、[assets/breast-cancer.css](assets/breast-cancer.css) |
| 报告网页及来源数据生成 | [scripts/build-breast-report.py](scripts/build-breast-report.py) |

修改报告后，在根目录执行以下命令，更新 `breast-cancer-report.html` 和 `assets/breast-cancer-sources.js`：

```bash
python scripts/build-breast-report.py
```

生成脚本目前按 31 项编号来源校验，并维护来源短标签；增删或重排来源时，需要同步修改脚本中的校验、标签映射及数据文件中的引用编号。交互专区的案例摘要不会由报告自动生成，需要同步维护。

新增专题时，在 `index.html` 添加入口，并检查桌面和手机布局、交互、来源链接及报告下载。

## 发布

仓库使用 GitHub Actions 发布到 GitHub Pages。推送至 `master` 分支后，工作流自动上传静态站点并部署，也可在 Actions 中手动运行。

- [部署工作流](.github/workflows/deploy-pages.yml)
- [查看部署状态](https://github.com/kylokuo/AI-for-Med/actions)
- [线上网站](https://kylokuo.github.io/AI-for-Med/)

当前工作流上传整个检出的仓库目录。提交前应确认待发布文件范围，并在部署完成后检查线上入口与新增页面。
