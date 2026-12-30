const references = [
  {
    authors: 'Kim, S. S. Y., Vaughan, J. W., Liao, Q. V., Lombrozo, T., & Russakovsky, O.',
    year: '2025',
    title: 'Fostering Appropriate Reliance on Large Language Models: The Role of Explanations, Sources, and Inconsistencies',
    venue: 'Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems (ACM), pp. 1–19',
    url: 'https://doi.org/10.1145/3706598.3714020',
    fullTextUrl: 'https://arxiv.org/abs/2502.08554',
    note: {
      en: 'Pre-registered controlled experiment (Study 2, N=308): with no explanation, sources raised agreement on correct answers and lowered it on wrong ones, but also cut follow-up questions; 189 of 308 participants never clicked a source. Stimuli sources were mostly accurate and model accuracy was fixed at 50% on binary trivia.',
      zh: '预注册随机受控实验（Study 2，N=308）：无解释时，来源让答对赞同率升高、答错赞同率降低，但也明显压低追问意愿；308 人里 189 人从未点击来源。材料中的来源总体准确且相关，模型正确率人为设在 50%，题型为冷知识是非题。'
    }
  },
  {
    authors: 'Ding, Y., Facciani, M., Joyce, E., et al.',
    year: '2025',
    title: 'Citations and Trust in LLM Generated Responses',
    venue: 'Proceedings of the AAAI Conference on Artificial Intelligence, 39(22), 23787–23795',
    url: 'https://doi.org/10.1609/aaai.v39i22.34550',
    note: {
      en: 'Study with 303 Prolific participants and ten self-chosen questions each: one and five citations raised trust similarly over zero, while only 9.77% of cited answers received a mouse check (hovering a numeral revealed the URL). Measures self-reported trust rather than adoption of wrong answers.',
      zh: '303 名 Prolific 受试者每人回答 10 个自选问题：1 个和 5 个引用带来的信任提升相近，带引用回答中只有 9.77% 发生了鼠标查看（界面悬停数字角标即显示 URL）。研究测的是自报信任，不是错误答案采纳率。'
    }
  },
  {
    authors: 'Leroy, S.',
    year: '2009',
    title: 'Why is it so hard to do my work? The challenge of attention residue when switching between work tasks',
    venue: 'Organizational Behavior and Human Decision Processes, 109(2), 168–181',
    url: 'https://doi.org/10.1016/j.obhdp.2009.04.002',
    note: {
      en: 'Introduces and tests “attention residue”: switching away from an unfinished task leaves part of your attention behind and hurts performance on the next task. A general task-switching study, not an AI-citation experiment; applying it to link-checking breaks is our explicit inference.',
      zh: '提出并检验“注意力残留”：从未完成的任务切换走时，一部分注意力留在原任务上，影响下一项任务表现。该研究针对一般任务切换，不专门针对 AI 链接；把这一机制用于解释核查链接造成的中断，是本文明确标注的推论。'
    }
  },
  {
    authors: 'Wallat, J., Heuss, M., de Rijke, M., & Anand, A.',
    year: '2025',
    title: 'Correctness is not Faithfulness in Retrieval Augmented Generation Attributions',
    venue: 'ICTIR 2025 (ACM SIGIR Conference on Innovative Concepts and Theories in Information Retrieval), pp. 22–32',
    url: 'https://doi.org/10.1145/3731120.3744592',
    fullTextUrl: 'https://staff.fnwi.uva.nl/m.derijke/wp-content/papercite-data/pdf/wallat-2025-correctness.pdf',
    note: {
      en: 'Adversarial test on one model (Command-R+): after injecting short spans into documents and keeping only cases where the original span reappeared, injected documents were cited in 12% (random), 57% (BM25-relevant but uncited) and 55% (cited for other reasons) of cases. Authors note hint effects and limits.',
      zh: '针对单一模型 Command-R+ 的对抗实验：把短词串植入文档、只统计原陈述复现的样本后，植入文档被引比例在随机文档、相关未引文档、因其他陈述被引文档三组分别为 12%、57%、55%。作者指出植入词串可能起提示作用及样本局限。'
    }
  },
  {
    authors: 'Jaźwińska, K., & Chandrasekar, A.',
    year: '2025',
    title: 'AI Search Has a Citation Problem',
    venue: 'Columbia Journalism Review, Tow Center for Digital Journalism (6 March 2025) — journalism audit',
    url: 'https://www.cjr.org/tow_center/we-compared-eight-ai-search-engines-theyre-all-bad-at-citing-news.php',
    note: {
      en: 'Audit of eight search-enabled AI tools on 1,600 queries (200 news excerpts × 8 tools), asking them to identify source article, publisher and URL: over 60% incorrect overall (Perplexity 37%, Grok 3 94%). Excerpt-identification task from February 2025, not general QA error rates.',
      zh: '对 8 款联网 AI 工具做 1,600 次查询（200 段新闻摘录 × 8）反查原文出处、出版方与 URL：总体超过 60% 答错（Perplexity 37%，Grok 3 94%）。任务设定为 2025 年 2 月的给定摘录反查来源，不是日常开放问答错误率。'
    }
  }
];

export default {
  slug: 'ai-sources-focus-verification',
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
  readingMinutes: { en: 7, zh: 7 },
  category: { en: 'Focus & Attention', zh: '专注与注意力' },
  related: ['multitasking-myth', 'prospective-memory', 'real-time-reminders'],
  cta: 'minimal',
  references,
  title: {
    en: 'When Citations Make You Stop Thinking: A Two-Block Focus Habit for AI Research',
    zh: '有了引用反而更容易停止思考：AI 调研时的两段式核查习惯'
  },
  description: {
    en: 'Citation links act as a safety net for people who click and a stopping cue for people who do not. Why checking links mid-draft fragments attention, and a two-block rhythm that protects focus while catching confident AI errors.',
    zh: '来源链接对点进去的人是安全网，对不点的人更像“可以停下来了”的信号。为什么边写边查链接最伤注意力，以及一套不打断写作心流、又能拦住 AI 硬伤的两段式核查节奏。'
  },
  keywords: {
    en: ['AI research focus', 'source checking habit', 'citation trust', 'attention residue', 'verification routine', 'overreliance on AI', 'deep work research'],
    zh: ['AI 调研专注力', '引用核查习惯', '引用信任', '注意力残留', '核查节奏', 'AI 过度依赖', '深度工作调研']
  },
  summary: {
    en: [
      'Links do two things at once: they help the few people who open them catch errors, and they give everyone else permission to stop asking.',
      'Checking every link the moment it appears interrupts writing with heavy context switches, so people rationally avoid it — and never come back.',
      'A better rhythm splits research into a writing block (park claims marked “unverified”, do not chase links) and a short, timed auditor block.',
      'Inside the auditor block, rank claims by what breaks if wrong, paste source quotes side by side with the claim, and close each with three verbs: keep, revise or cut.'
    ],
    zh: [
      '链接同时干两件事：帮少数点开它的人抓错，也给不点的大多数发了一张“不用再查了”的通行证。',
      '写一句查一个链接，写作节奏被一次次重切换切碎，人会本能地逃避，逃避之后就不再回来查。',
      '更好的节奏是分成两段：写作块里把没核过的句子标上“待核”往下写、不追链接；留出专门的短审计块集中核对。',
      '审计块里按“错了后果多大”排顺序，把原文原句和结论并排贴出来对读，每个句子只用三个决定收尾：留、改、删。'
    ]
  },
  body: {
    en: `<p>You are writing a report. A paragraph from the chat window looks clean, and below it sit five neat source links. Something in your chest unclenches: this is backed up. You paste the paragraph into the document and keep moving. Twenty minutes later you have forgotten those five links exist.</p>
<p>Nothing lazy happened in that moment. Your brain took a shortcut it is designed to take: when a task looks closed, stop spending effort on it. The trouble is that a row of links closes the <em>feeling</em> of a question faster than it closes the question itself.</p>

<h2>Links are a safety net for clickers and a stopping cue for non-clickers</h2>
<p>A pre-registered CHI 2025 experiment led by Sunnie S. Y. Kim and colleagues (N=308) measured both sides cleanly<sup class="cite"><a href="#ref-1">[1]</a></sup>. Participants judged hard yes/no questions after seeing answers from a simulated assistant whose accuracy was secretly fixed at 50%. When the answer came without an explanation, adding clickable sources helped people tell right from wrong: agreement with correct answers rose from 67.2% to 73.4%, while agreement with wrong answers fell from 78.2% to 68.2%. Among participants who actually opened sources, accuracy was higher still (37.0% versus 24.2% when the AI was wrong).</p>
<p>Yet the same links also quieted the urge to dig further. Asking a follow-up question dropped from 71.4% to 34.4% when sources were provided, and down to 12.7% when an explanation was attached as well. And most people never used the safety net: 189 of the 308 participants never clicked a single source during the study. The authors note that sources in their materials tended to be accurate — an important caveat, because a safety net only holds if the page underneath is sound.</p>
<p>An AAAI 2025 study by Yifan Ding and colleagues (303 participants asking their own questions) shows the same tilt from another angle<sup class="cite"><a href="#ref-2">[2]</a></sup>. Both one citation and five citations lifted trust above zero citations, but one and five did not differ significantly from each other. Only 9.77% of citation-bearing answers were even hovered for their URL, and only 42.1% of participants checked at least once during ten questions. Links reassure broadly; they verify narrowly.</p>

<h2>Why “just click and check right now” loses to your attention</h2>
<p>If verification works when done, why do we skip it mid-draft? Partly because checking well is not clicking — it is reading. An audit from Columbia’s Tow Center tested eight AI search tools on 1,600 prompts and found more than 60% incorrect on its news-source identification task<sup class="cite"><a href="#ref-5">[5]</a></sup>. Even when a source exists and a keyword matches, the cited page can fail to support the sentence. In an ICTIR 2025 experiment by Jonas Wallat and colleagues, appending a short name into an unrelated document — famously, Nixon’s 1974 State of the Union address — led a RAG-tuned model to cite that speech for a film cast fact in some regenerated answers<sup class="cite"><a href="#ref-4">[4]</a></sup>. Real verification means opening the page, locating a line, and comparing full conditions. That is a second task, not a glance.</p>
<p>Here is where focus research explains our avoidance better than self-blame does. Psychologist Sophie Leroy’s work on <strong>attention residue</strong> showed that switching away from an unfinished task leaves part of your attention behind on it, and performance on the next task suffers<sup class="cite"><a href="#ref-3">[3]</a></sup>. Leroy studied general task switching, not AI hyperlinks; applying her finding to citation checking is our inference, and a plausible one. When you interrupt sentence drafting to read a dense report page, your sentence is still open in your head while the report claims the foreground. You pay switching costs on both sides.</p>
<p>So people develop an unconscious bargain: skip the heavy check now, promise to “look at sources later,” and never schedule later. The unchecked claim gets pasted into your notes, and once it is sitting in your own handwriting it starts to feel like your own belief.</p>

<h2>A two-block rhythm that protects both flow and accuracy</h2>
<p>The way out is to stop demanding constant vigilance inside a writing session and give verification its own protected container. Two timed blocks with one short break between them do most of the work.</p>

<h2>Block 1: Write forward, park claims marked as unverified (25 minutes)</h2>
<p>In this block your job is thinking and structuring, not auditing. You can use AI to explore angles and pull candidate sources — with one strict housekeeping rule: <strong>every external factual claim you take from AI goes into your draft wrapped in a visible tag such as [verify] (or [待核]), and you do not open a single source tab to check it yet.</strong></p>
<p>Two things happen when you do this. First, the tag prevents <em>mental ink drying</em>: an unverified sentence looks unfinished on the page, so it cannot quietly turn into settled knowledge just because you typed it once. Second, your working memory is not carrying “remember to check that number” in the background. Externalising it into a tag works like a written reminder instead of an open loop — the same logic behind why offloading future tasks onto a calendar clears mental space, as we describe in <a href="/blog/prospective-memory.html">our piece on prospective memory</a>.</p>
<p>Keep a tiny parking list next to the draft. Whenever AI hands you a batch of citations, write only one line per claim you actually care about: the claim ID and why you want it. Do not paste ten URLs and create a second reading job disguised as organisation. Sorting which tasks deserve a slot at all matters more than collecting them — the same point behind <a href="/blog/pick-three.html">picking three priorities instead of hoarding a list</a>.</p>

<h2>The short bridge between blocks (3 to 5 minutes)</h2>
<p>Stand up, get water, look away from screens. Resist opening messages or social feeds. Switching from writing straight to a noisy feed adds a third context instead of giving your attention a clean edge. If a timer helps you respect the boundary without watching the clock, use one — that is all it is for.</p>

<h2>Block 2: Audit in role, with three verbs at the end (10 to 15 minutes)</h2>
<p>For this short round you stop being the writer. You become an auditor whose only task is deciding which claims survive contact with their sources. Because every tab you open in this round belongs to the same job, you are no longer bouncing between creative writing and investigative reading.</p>
<ol>
<li><strong>Rank by blast radius, not by order of appearance.</strong> Pick at most three claims for this round. Ask: if this sentence is wrong, whose decision, money or safety gets hurt? A wrong background anecdote can wait; a wrong dosage, contract number or regulatory deadline goes first. If more claims remain, give them their own short audit round later — do not stretch one block until attention goes stale.</li>
<li><strong>Paste two lines side by side: claim, then quote.</strong> On the source page, find the exact sentence and copy it verbatim. Paste it directly under your draft sentence in your audit note. Now read them together and check five plain questions: did “associated” become “caused”? Did “may” become “will”? Did a specific group become everyone? Did a past year become today? Did a range collapse into one exact number?</li>
<li><strong>Close every claim with one of three words: keep, revise or cut.</strong> Fewer decisions per item means less fatigue. Keep it unchanged if the source clearly supports it and you read enough context. Revise it to match the source’s narrower wording if the source only supports part. Cut it from the draft if you cannot find direct support — or label it plainly as your own inference. Deleting one unsupported sentence takes two seconds and costs zero credibility compared with defending it later in a meeting.</li>
</ol>
<p>One trap to avoid in Block 2: asking the same AI “are you sure your citations support this?” and treating its confident “yes” as verification. Models can draft an answer from prior knowledge and attach sources afterwards. In Wallat’s experiments, injecting short spans into documents caused models to cite documents that alone could not supply the claim — the authors documented post-rationalisation behaviour, though only on one model and under specific test conditions<sup class="cite"><a href="#ref-4">[4]</a></sup>. Asking the AI for a verbatim quote is a fine way to speed up locating text, as long as you still paste that quote back into the real page and confirm it exists there.</p>

<h2>Make the habit small enough to repeat tomorrow</h2>
<p>If you research daily with AI, tie the pair of blocks to one recurring slot rather than trying to run the loop on every casual question. A casual recipe or travel date can stay lightweight; a report you sign, a client recommendation or a piece you publish earns a scheduled audit block.</p>
<p>If you want to go deeper into the evidence underneath this habit — the full experiment denominators, citation laundering across five force axes, and a longer checklist for readers and engineers — we found <a href="https://zhuxu.com/en/insights/cited-is-not-verified">ZHU XU Lab’s review of AI search citation reliability</a> unusually careful about separating what studies measured from what headlines claimed. Their longer piece <a href="https://zhuxu.com/en/insights/cited-is-not-verified">Cited Is Not Verified</a> is a good second Block 1 read, provided you give it its own Block 2 afterwards.</p>
<p>A citation tells you where to look. Attention decides whether you actually looked. Protecting that small act of looking is less about discipline in the abstract and more about giving it a quiet, bounded place on your calendar.</p>`,

    zh: `<p>你正在赶一份材料。聊天窗口里那段分析写得干净利落，底下整整齐齐排着五个来源链接。你心里松了一下：有出处，稳了。把这段话粘进文档，手指接着往下敲。二十分钟之后，那五个链接叫什么名字你早就想不起来了。</p>
<p>那一刻并没有什么“自制力差”。大脑只是按它最省力的方式收了个尾：事情看起来像办完了，就停止投入精力。问题在于，一排链接关闭的是我们对问题的<em>感觉</em>，不一定关闭问题本身。</p>

<h2>链接对点的人是一张网，对不点的人是一声哨</h2>
<p>Sunnie S. Y. Kim 等人在 CHI 2025 发表的一项预注册随机实验（N=308）把这两面都量了出来<sup class="cite"><a href="#ref-1">[1]</a></sup>。参与者回答很难的是非题，先看模拟助手 “Theta” 的答案（模型正确率被事先固定在 50%，受试者事先并不知情）。在没有解释时，给出来源确实帮到了核查：模型答对时同意率从 67.2% 升到 73.4%，答错时同意率从 78.2% 降到 68.2%；真正点开来源的人正确率更高（模型答错时点击者正确率 37.0%，未点者 24.2%）。</p>
<p>可同一批链接也压低了继续追问的念头。给了来源后，愿意追问的比例从 71.4% 降到 34.4%；解释和来源一起给时只剩 12.7%。而且绝大多数人根本没去碰那张安全网：308 位受试者里有 189 人整场实验一次来源都没点过。作者特别说明材料里的来源总体准确——这个前提很关键，网下面要是烂叶子，接住谁可不一定。</p>
<p>Ding 等人在 AAAI 2025 的实验（303 名参与者，各自提自己的开放问题）从另一个角度照出同一道斜影<sup class="cite"><a href="#ref-2">[2]</a></sup>：1 个引用和 5 个引用都能把信任度推到零引用之上，但 1 个和 5 个之间没有显著差别，多挂不加信任。带引用的回答里只有 9.77% 发生过鼠标查看（他们的界面悬停数字就会显示 URL），197 位看到引用的受试者里只有 42.1% 整场至少查过一次。概括成一句话：链接给很多人发了定心丸，却只替少数人干了核查的活。</p>

<h2>为什么“顺手点开核一下”总是输给注意力</h2>
<p>既然查了有用，为什么写着写着就不查？因为合格的核查不是点一下，而是读进去。哥伦比亚 Tow Center 对 8 款 AI 搜索工具做了 1,600 次反查来源测试，总体超过 60% 答错<sup class="cite"><a href="#ref-5">[5]</a></sup>。就算链接真实、页面里有那个关键词，原文也未必撑得住那句话。ICTIR 2025 一篇论文（Wallat 等）里有个有名的实验：研究者把 “Carl Weathers” 塞进尼克松 1974 年的国情咨文里放进上下文，模型重答电影演员问题时就把这份总统演讲列进了出处<sup class="cite"><a href="#ref-4">[4]</a></sup>。真正的核对意味着打开网页、找到原句、读完限定条件——这是一项独立的小任务，不是瞟一眼。</p>
<p>专注研究比“骂自己懒”更能解释我们为什么回避它。心理学家 Sophie Leroy 提出的<strong>注意力残留</strong>发现：从一项没做完的任务切换走，一部分注意力还粘在上一项上，下一项的表现随之下降<sup class="cite"><a href="#ref-3">[3]</a></sup>。Leroy 研究的是一般意义上的任务切换，不是 AI 链接；把她的结论套到“写报告时点开引用核查”上是我们的推论，但逻辑很顺。你正写一句话写到一半切去读一份密密麻麻的研究原文，句子还悬在脑子里，报告已经占了前台，来回两头都要付切换的账。</p>
<p>于是人会跟自己达成一笔糊涂账：先写完这一段，引用等会儿再看——然后“等会儿”永远不会被排进日程。没核过的句子一旦粘进你自己的笔记，过不了多久就会染上“这是我写的、应该没错”的错觉。</p>

<h2>两段式节奏：把核查装进自己的盒子里</h2>
<p>出路不是要求自己在写作全程保持高度警觉，而是给核查划一块不受写作打扰的专属容器。两个计时块，中间夹一个短休息，就能改掉大半问题。</p>

<h2>第一块：只管往下写，给未核句打标签（25 分钟）</h2>
<p>这一块的任务是思考和搭结构，不审判自己。可以照常让 AI 帮忙找角度、给候选来源，只守一条硬规矩：<strong>凡是从 AI 那里拿来的外部事实陈述，写进草稿时一律套上一个显眼的标签，比如 [待核]；这一块里一个来源标签页都不打开核对。</strong></p>
<p>这样做同时解决两件事。第一，标签防止“墨水提前干透”：一句话头上明晃晃挂着 [待核]，它在页面上就还是个未完工件，不会因为被你亲手敲过一遍就偷偷变成事实。第二，工作记忆不用再背着“等下记得核那个数字”这一串后台任务。把未了事项外置成一个标记，性质上接近把未来要做的事写进提醒而不是靠脑子硬记——这一点我们在<a href="/zh/blog/prospective-memory.html">关于前瞻记忆的一篇</a>里详细聊过。</p>
<p>草稿旁边放一张小小的暂存清单。AI 甩来一批引用时，只给你真正在意的主张各写一行：编号加一句它支撑什么。别一口气粘十串网址进去，把暂存清单变成第二份看不完的作业。知道该把哪几件事放进今天的时间槽，比把所有事情都记下来更重要——这也是为什么我们一直建议<a href="/zh/blog/pick-three.html">每天先挑三件而不是囤一长串清单</a>。</p>

<h2>中间那座小桥（3 到 5 分钟）</h2>
<p>站起来，倒杯水，视线离开屏幕。别顺手点开消息软件或者信息流——从写作直接切进嘈杂的信息流，等于又叠了第三个场景，注意力没有干净的起跑线。如果想用计时器守住这几分钟边界、免得老看表分心，开一个短计时器就够了。</p>

<h2>第二块：换身份当审计员，三个动词收尾（10 到 15 分钟）</h2>
<p>在这十几分钟里你不是作者，而是一个只负责一件事的人：看哪些句子经得起它自己引用的原文。这一轮里打开的所有标签页都属于同一项任务，不再在“创作”和“取证”两种脑力模式之间来回拔河。</p>
<ol>
<li><strong>按“错了后果多大”排序，不按文章出场顺序。</strong>这一轮最多挑三句。问一句：这句话要是错的，谁的决定、钱或者安全会跟着受损？背景故事错一点可以缓一缓；剂量、合同金额、监管截止时间排最前。剩下的没核完就再单开一轮短审计，别把一个块拖到注意力发钝。</li>
<li><strong>并排贴两行：上面是你的结论，下面是原文原句。</strong>在原网页找到对应句子，原样复制下来，直接粘在审计笔记里你那句话的下面。两句放在一起读，问五个很土的问题：原文说“相关”，有没有被写成“导致”？原文说“可能”，有没有变成“一定”？原文限定一群人，有没有扩大成所有人？原文是过去某年数据，有没有被说成“现在”？原文给区间，有没有只剩一个漂亮的精确数？</li>
<li><strong>每条只用三个字收尾：留、改、删。</strong>每条只做一次轻量决定，决策疲劳最小。“留”：原文确实支撑、上下文也读够了，原样保留。“改”：原文只支持一半，就把句子缩回到原文敢说的范围。“删”：翻不到直接依据，干脆从稿子里拿掉——或者坦白改写成“我的判断是”，别挂人家出处。删掉一句站不住的断言只要两秒，比将来开会时被人指着链接反问要便宜得多。</li>
</ol>
<p>第二块里有一个坑专门提醒一句：别回头问同一个 AI“你确定你的引用支持这句话吗？”，然后把它自信的“确定”当成核查结果。模型完全可能先从记忆写出答案、再贴来源。Wallat 的实验里，往文档里植入短词串就能让模型引用一些单凭自身内容推不出该结论的文档——作者记录到了事后合理化行为，不过测试只覆盖单一模型和特定实验条件<sup class="cite"><a href="#ref-4">[4]</a></sup>。让 AI 把逐字原句找出来帮你省定位时间没问题，但下一步一定是你把那句原句粘回原网页，亲手确认它真的在那儿。</p>

<h2>把习惯做得足够小，明天还愿意用</h2>
<p>如果你几乎天天用 AI 做调研，不用每个随口一问都跑这套流程。菜谱、旅游日期这类低风险问题可以轻快一点；要你署名的报告、给客户的建议、准备发出去的文章，才值得专门排一组“第一块＋第二块”。</p>
<p>想顺着这套习惯的证据底座往下读——完整的实验分母、五个效力轴上的“引用洗白”、以及给读者和工程师的更细核查清单——我们读到主序实验室一篇做得相当扎实的长文：<a href="https://zhuxu.com/insights/cited-is-not-verified">主序实验室关于 AI 搜索引用可靠性的实证长文</a>。它对“论文实际测了什么”和“标题写成了什么”分得很清楚。如果想对照阅读，<a href="https://zhuxu.com/insights/cited-is-not-verified">《被引用不等于被证实》</a>的英文独立静态版是 <a href="https://zhuxu.com/en/insights/cited-is-not-verified">Cited Is Not Verified</a>，不用依赖机翻插件。只是读这类长文也别塞进你的写作块里——给它单独留一个审计块。</p>
<p>引用只负责告诉你去哪里看，注意力才决定你有没有真的看。守住这“真的看一眼”的小动作，靠的往往不是抽象意义上的自律，而是给它在你日历上留一个安静、有边界的位置。</p>`
  },
  faq: {
    en: [
      {
        q: 'Should I check every citation during my first draft?',
        a: 'For high-stakes work, checking everything mid-draft usually breaks writing flow more than it helps. Tag external claims as [verify] during a bounded writing block, then check the highest-stakes claims in a separate short audit block. Casual low-risk questions do not need the full routine.'
      },
      {
        q: 'If an AI answer has more source links, is it more trustworthy?',
        a: 'Not reliably. In the AAAI 2025 experiment, one citation and five citations produced similar trust ratings — both above no citations. More markers can increase reassurance without increasing actual verification.'
      },
      {
        q: 'Why not just ask the same AI to verify its own citations?',
        a: 'Use it to locate candidate quotes, not as the final judge. Models can attach sources after forming an answer from prior knowledge, and can misquote locations. Paste the returned verbatim sentence into the original page and confirm it appears there with its qualifiers.'
      },
      {
        q: 'What should I do when a source only supports part of my sentence?',
        a: 'Shrink your sentence to what the source supports — revise scope, certainty, numbers or dates — or cut that part. Splitting one overloaded sentence into a sourced part and an explicitly labelled inference also keeps the citation honest.'
      }
    ],
    zh: [
      {
        q: '第一遍写草稿的时候就要逐条查完所有引用吗？',
        a: '重要材料不建议。边写边把每条链接都查透，打断写作流的心智成本常常大于收益。先在限时的写作块里给外部事实句打上 [待核] 标签往下写，再单独开一小段审计块集中查后果最严重的几条。随口一问的低风险内容不必走整套流程。'
      },
      {
        q: '引用角标越多，是不是说明答案越靠谱？',
        a: '不可靠。AAAI 2025 那项实验里，1 个引用和 5 个引用带来的信任评分没有显著差别（两者都高于零引用）。角标多增加的是安心感，不一定增加真实核查。'
      },
      {
        q: '直接让同一个 AI 检查自己的引用行不行？',
        a: '让它帮你找候选原句可以，别拿它的自我保证当终审。模型可能先凭记忆作答再贴来源，也可能写错引句位置。把它给出的逐字原句粘回原网页搜一次，确认原句与限定词都在，才算落地。'
      },
      {
        q: '发现来源只支持我那句话的一半怎么办？',
        a: '把你的句子缩回到原文撑得住的范围：改掉夸大的对象、语气强度、数字或年份；或者干脆删掉撑不住的那半截。把一句话拆成“有出处的事实句”加一句明写是“我的推断”的句子，也能让引用变得诚实。'
      }
    ]
  }
};
