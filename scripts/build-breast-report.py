from pathlib import Path
import re, html, json

root=Path(__file__).resolve().parent.parent
md=(root/'乳腺癌医疗智能体现状与业务机会.md').read_text(encoding='utf-8')
tail=md.split('## 来源',1)[1]
sources=[]
shorts={1:'浙肿采购',2:'浙肿流程',3:'复旦成交',4:'采购范围',5:'医院上线',6:'大会发布',7:'医院试点',8:'瑞金系统',9:'病理模型',10:'个案门诊',11:'多年合同',12:'FDA 记录',13:'MASAI',14:'PRAIM',15:'自主分流',16:'收购公告',17:'产品范围',18:'患者服务',19:'企业支付',20:'商业披露',21:'品牌整合',22:'真实病理',23:'病程抽取',24:'MDT 效率',25:'循证平台',26:'指南增强',27:'模型对比',28:'资料完整性',29:'放疗教育',30:'遗传咨询',31:'监管通告'}
for line in tail.splitlines():
    match=re.match(r'^(\d+)\. (.+)',line)
    if not match: continue
    number=int(match[1]);text=match[2]
    links=re.findall(r'\[[^\]]+\]\((https://[^)]+)\)',text)
    title=re.sub(r'\[[^\]]+\]\([^)]+\)','',text)
    title=re.sub(r'\*','',title).strip('；。 ')
    title=re.sub(r'。{2,}','。',title)
    sources.append({'id':number,'title':title,'short':shorts[number],'links':links})
assert len(sources)==31 and all(s['links'] for s in sources)
(root/'assets'/'breast-cancer-sources.js').write_text('const BCSources = '+json.dumps(sources,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')

def inline(text):
    text=html.escape(text)
    text=re.sub(r'\[([^\]]+)\]\((https?://[^)]+)\)',lambda m:f'<a href="{m[2]}" target="_blank" rel="noopener noreferrer">{m[1]}</a>',text)
    text=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',text)
    text=re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)',r'<em>\1</em>',text)
    text=re.sub(r'\[([0-9]+)([–—,\-0-9]*)\]',lambda m:f'<a href="#reference-{m[1]}" aria-label="查看来源{m[1]}">[{m[1]}{m[2]}]</a>',text)
    return text

parts=[];toc=[];lines=md.splitlines();i=0;in_sources=False
while i<len(lines):
    line=lines[i].strip()
    if not line: i+=1;continue
    h=re.match(r'^(#{1,3}) (.*)',line)
    if h:
        level=len(h[1]);title=h[2];anchor=''
        if level==2:
            number=re.match(r'(\d+)\.',title)
            anchor='section-'+number[1] if number else ('references' if title=='来源' else 'abstract')
            toc.append((anchor,title));in_sources=title=='来源'
        parts.append(f'<h{level}'+(f' id="{anchor}"' if anchor else '')+f'>{inline(title)}</h{level}>');i+=1;continue
    if line.startswith('|'):
        table=[]
        while i<len(lines) and lines[i].strip().startswith('|'):
            row=[v.strip() for v in lines[i].strip().strip('|').split('|')];i+=1
            if all(re.fullmatch(r'[:\- ]+',v) for v in row):continue
            table.append(row)
        markup='<div class="table-wrap" role="region" aria-label="报告对照表" tabindex="0"><table><thead><tr>'+''.join('<th scope="col">'+inline(v)+'</th>' for v in table[0])+'</tr></thead><tbody>'
        markup+=''.join('<tr>'+''.join('<td>'+inline(v)+'</td>' for v in row)+'</tr>' for row in table[1:])
        parts.append(markup+'</tbody></table></div>');continue
    if re.match(r'^(?:- |\d+\. )',line):
        ordered=bool(re.match(r'^\d+\. ',line));tag='ol' if ordered else 'ul';items=[]
        while i<len(lines):
            current=lines[i].strip();match=re.match(r'^(\d+)\. (.*)' if ordered else r'^- (.*)',current)
            if not match:break
            ref=f' id="reference-{match[1]}"' if in_sources and ordered else ''
            items.append('<li'+ref+'>'+inline(match[2] if ordered else match[1])+'</li>');i+=1
        parts.append(f'<{tag}>'+''.join(items)+f'</{tag}>');continue
    paragraph=[]
    while i<len(lines) and lines[i].strip() and not re.match(r'^(#{1,3} |\||- |\d+\. )',lines[i].strip()):
        paragraph.append(lines[i].strip());i+=1
    parts.append('<p>'+inline(' '.join(paragraph))+'</p>')
navigation=''.join(f'<a href="#{anchor}">{html.escape(title)}</a>' for anchor,title in toc)
document='''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>完整报告 · 乳腺癌医疗智能体现状与业务机会 | AI for Med</title><link rel="icon" href="./favicon-tech-v2.svg"><link rel="stylesheet" href="./assets/breast-cancer.css"></head><body><a class="skip-link" href="#report">跳到报告正文</a><header class="topbar"><div class="shell top-inner"><a class="brand" href="./index.html"><span class="brand-mark" aria-hidden="true">×</span><span>AI for Med<small>乳腺癌专题 · 完整报告</small></span></a><nav aria-label="报告导航"><a href="./breast-cancer.html">← 交互式专区</a><a href="./index.html">研究入口</a><a href="./乳腺癌医疗智能体现状与业务机会.md" download>下载 Markdown ↓</a></nav></div></header><main class="shell report-layout"><aside class="report-nav"><strong>报告目录</strong>'''+navigation+'''</aside><article id="report" class="report-document">'''+''.join(parts)+'''</article></main><footer class="shell footer"><span>研究截至 2026-12-03 · AI for Med</span><a href="./breast-cancer.html">返回乳腺癌专区 →</a></footer></body></html>'''
(root/'breast-cancer-report.html').write_text(document,encoding='utf-8')
print(json.dumps({'sources':len(sources),'report_bytes':len(document.encode('utf-8')),'sections':len(toc)},ensure_ascii=False))
