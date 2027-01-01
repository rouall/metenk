const references = [
  {
    authors: 'Dempsey, P. C., Biddle, S. J. H., Buman, M. P., Chastin, S., Ekelund, U., et al.',
    year: '2020',
    title: 'New global guidelines on sedentary behaviour and health for adults: broadening the behavioural targets',
    venue: 'International Journal of Behavioral Nutrition and Physical Activity, 17, 151',
    url: 'https://doi.org/10.1186/s12966-020-01044-0',
    note: {
      en: 'The evidence review behind WHO’s 2020 adult sedentary-behaviour targets: reviewers found insufficient or low-certainty systematic review evidence on the frequency and/or duration of sedentary bouts or breaks to make specific recommendations.',
      zh: 'WHO 2020 成人久坐指南的证据评审文件：作者明确指出，关于久坐打断（或久坐段落）的频次和时长，系统综述证据不足或确定性偏低，无法据此提出具体数值建议。'
    }
  },
  {
    authors: 'Bull, F. C., Al-Ansari, S. S., Biddle, S., Borodulin, K., Buman, M. P., et al.',
    year: '2020',
    title: 'World Health Organization 2020 guidelines on physical activity and sedentary behaviour',
    venue: 'British Journal of Sports Medicine, 54(24), 1451–1462',
    url: 'https://doi.org/10.1136/bjsports-2020-102955',
    note: {
      en: 'Official summary of the WHO 2020 guidelines. Adults are advised to limit sedentary time and replace it with physical activity of any intensity (strong recommendation, moderate-certainty evidence); the authors explain that a quantified sedentary time threshold was considered but lacked sufficient evidence.',
      zh: 'WHO 2020 指南官方发表版：建议成人限制久坐并用任何强度的身体活动替代（强推荐、中等确定性证据）。作者解释，制定组曾认真考虑设定量化久坐时间上限，但证据不足。'
    }
  },
  {
    authors: 'Dunstan, D. W., Kingwell, B. A., Larsen, R., Healy, G. N., Cerin, E., et al.',
    year: '2012',
    title: 'Breaking Up Prolonged Sitting Reduces Postprandial Glucose and Insulin Responses',
    venue: 'Diabetes Care, 35(5), 976–983',
    url: 'https://doi.org/10.2337/dc11-1931',
    note: {
      en: 'Three-period randomized crossover trial in 19 overweight/obese adults (mean age 53.8, mean BMI 31.2): 2-minute light (3.2 km/h) or moderate-intensity walking every 20 minutes lowered 5-hour postprandial glucose iAUC by 24.1% and 29.6%, and insulin iAUC by 23%. The authors note it tested a single acute day with fixed bout length and frequency.',
      zh: '19 名超重/肥胖成人（平均年龄 53.8 岁、平均 BMI 31.2）的三周期交叉试验：每 20 分钟走 2 分钟（3.2 km/h 慢走或中强度步行），使 5 小时餐后血糖曲线下面积分别降低 24.1% 和 29.6%，胰岛素曲线下面积降低 23%。作者明确说明只测了 1 天且固定了间隔与时长。'
    }
  },
  {
    authors: 'Yin, M., Xu, K., Deng, J., Deng, S., Chen, Z., et al.',
    year: '2024',
    title: 'Optimal Frequency of Interrupting Prolonged Sitting for Cardiometabolic Health: A Systematic Review and Meta-Analysis of Randomized Crossover Trials',
    venue: 'Scandinavian Journal of Medicine & Science in Sports, 34(12), e14769',
    url: 'https://doi.org/10.1111/sms.14769',
    note: {
      en: 'Meta-analysis of 13 randomized crossover trials (211 participants, ages 24–66) comparing high-frequency breaks (≤30 min per sitting bout) with low-frequency breaks (>30 min): glucose improved modestly (Hedges’ g = −0.30, P = 0.03), while insulin, triglycerides, blood pressure, and femoral FMD did not differ significantly. GRADE certainty was low for all outcomes.',
      zh: '13 项随机交叉试验（共 211 名受试者，24～66 岁）meta 分析：把高频（每段 ≤30 分钟）与低频（每段 >30 分钟）打断对比，血糖小幅改善（Hedges’ g = −0.30，P = 0.03），胰岛素、甘油三酯、血压和股动脉血流介导舒张均无显著组间差异；所有结局 GRADE 证据等级为低。'
    }
  },
  {
    authors: 'Herold, F., Owen, N., Brakenridge, C. J., Kujach, S., & Gronwald, T.',
    year: '2025',
    title: 'Differentiating Physical Activity Frequency and Density—Commentary on: “Optimal Frequency of Interrupting Prolonged Sitting for Cardiometabolic Health: A Systematic Review and Meta-Analysis of Randomized Crossover Trials”',
    venue: 'Scandinavian Journal of Medicine & Science in Sports, 35(6), e70077',
    url: 'https://doi.org/10.1111/sms.70077',
    note: {
      en: 'Published scholarly commentary on Yin et al. (2024), addressing the distinction between physical-activity frequency and density, followed by an author rebuttal in the same journal (10.1111/sms.70078). Cited here to document an active methodological debate on how “frequency” is defined.',
      zh: '针对 Yin 等（2024）meta 分析发表的学术评论，讨论“活动频率”与“活动密度”的区分；原刊随后刊登了原作者回应（10.1111/sms.70078）。此处引用用于说明学界对“频率”口径本身仍有方法学讨论。'
    }
  },
  {
    authors: 'Vanherle, J., Franssen, G. H. L. M., Ivanova, A., Eijnde, B. O., & Franssen, W. M. A.',
    year: '2026',
    title: 'Optimizing physical activity bouts to interrupt sedentary behaviour for cardiometabolic health: a systematic review and meta-analyses of randomized controlled trials',
    venue: 'European Journal of Preventive Cardiology, 33(12), 2200–2216',
    url: 'https://doi.org/10.1093/eurjpc/zwag079',
    note: {
      en: 'PROSPERO-registered review of 144 RCTs (247 intervention arms, 2,216 participants; searched to February 2025). Frequent bouts favoured glucose reduction (SMD −0.22), whereas triglyceride reduction depended more on longer duration (>30 min) and/or higher intensity. Standing alone did not significantly improve acute cardiometabolic markers. All included trials were acute (1–7 day) laboratory studies.',
      zh: 'PROSPERO 预注册综述（144 项 RCT、247 个干预臂、2,216 名受试者，检索至 2025 年 2 月）：高频短间歇更有利于降血糖（SMD −0.22）；降甘油三酯更依赖更长时间（>30 分钟）或更高强度；单纯站立未显著改善急性心代谢指标。纳入研究均为 1～7 天的实验室急性试验。'
    }
  },
  {
    authors: 'Gale, J. T., Martin, H., Haszard, J. J., & Peddie, M. C.',
    year: '2026',
    title: 'The Acute Effects of Interrupting Prolonged Sitting With Regular Activity Breaks on Postprandial Glucose and Insulin in Adults: A Systematic Review and Meta-Analysis',
    venue: 'Obesity Reviews, 27(11), e70152',
    url: 'https://doi.org/10.1111/obr.70152',
    note: {
      en: 'Meta-analysis of acute laboratory crossover trials (53 eligible studies, 39 in the pooled meta-analysis) testing breaks every 15–20, 30, and 45–60 minutes. Glucose iAUC SMDs vs uninterrupted sitting were −0.51 (95% CI −0.83 to −0.19), −0.30 (−0.47 to −0.14), and −0.20 (−0.41 to 0.02; non-significant), respectively. Walking outperformed standing breaks (glucose SMD −0.33 vs −0.08, non-significant for standing).',
      zh: '急性实验室交叉试验 meta 分析（53 项符合纳入标准、39 项进入合并分析），按间隔分三档与连续久坐比较血糖曲线下面积 SMD：15～20 分钟档 −0.51（95% CI −0.83 至 −0.19）、30 分钟档 −0.30（−0.47 至 −0.14）、45～60 分钟档 −0.20（−0.41 至 0.02，不显著）。步行效果优于单纯站立（站立血糖 SMD −0.08，不显著）。'
    }
  },
  {
    authors: 'Meng, Y., Yang, W., Lu, S., An, Y., Zheng, X., et al.',
    year: '2026',
    title: 'Effects of different sedentary interruption strategies on blood glucose, insulin, and triglycerides: A network meta-analysis',
    venue: 'Journal of Sports Sciences, 44(23)',
    url: 'https://doi.org/10.1080/02640414.2026.2740976',
    note: {
      en: 'Network meta-analysis of 68 articles (72 trials, 1,369 participants; searched to March 1, 2026) classifying strategies by frequency, intensity, and activity type with GRADE/CINeMA certainty assessment. Multiple high-frequency strategies reduced glucose responses; fewer strategies reduced insulin; no strategy significantly improved triglycerides.',
      zh: '网状 meta 分析（68 篇文献、72 项试验、1,369 名受试者，检索至 2026 年 3 月 1 日），按频率、强度、活动类型给干预策略分类，并用 GRADE/CINeMA 评估证据确定性：多种高频打断策略降低血糖反应；能降低胰岛素的策略范围较窄；没有任何策略显著改善甘油三酯。'
    }
  },
  {
    authors: 'Leppe-Zamora, J., Ramos-Fuster, S., Muñoz-Monari, B., Roa-Alcaino, S., Sarmiento, O. L., et al.',
    year: '2025',
    title: 'The effect of computer prompt in breaks of sedentary behaviour among office workers: a systematic review and meta-analysis',
    venue: 'International Journal of Behavioral Nutrition and Physical Activity, 22, 75',
    url: 'https://doi.org/10.1186/s12966-025-01781-0',
    note: {
      en: 'Review of 18 RCTs with 1,164 office workers (searched to December 2024; median 30 participants per study, median 8-week duration). The computer-prompt-only subgroup reduced working sitting time by 11.79 min/day (95% CI 5.86 to 17.73 less); combined strategies (prompts plus sit-stand desks, etc.) reduced it by 19.11 min/day (0.37 to 37.86 less). Musculoskeletal pain results conflicted across two studies; overall GRADE certainty was low to moderate.',
      zh: '18 项 RCT、1,164 名办公室员工的 meta 分析（检索至 2024 年 12 月；单项研究中位样本量 30 人，干预中位时长 8 周）：仅电脑提醒子组使工作时段久坐平均减少 11.79 分钟/天（95% CI 减少 5.86～17.73 分钟）；联合策略子组减少 19.11 分钟（95% CI 减少 0.37～37.86 分钟）。2 项肌肉骨骼疼痛研究结果相互矛盾，总体 GRADE 证据确定性为低到中等。'
    }
  },
  {
    authors: 'Fang, Y., Li, H., Dong, P., & Wan, F.',
    year: '2026',
    title: 'Micro-exercise breaks every hour: a feasible strategy to improve metabolic health in sedentary office workers',
    venue: 'BMC Public Health, 26, 763',
    url: 'https://doi.org/10.1186/s12889-026-26484-4',
    note: {
      en: '12-week RCT in Nanchang, China (86 randomized, 79 completing; mean BMI 28.5) of 3-minute hourly micro-exercise breaks on workdays vs usual behaviour. At 12 weeks, fasting glucose (−0.31 mmol/L), 2-hour postprandial glucose (−0.58 mmol/L), and HOMA-IR (−0.42) improved vs controls, with 82% mean adherence. Caveats: bundled weekly motivational texts and training, no alternative-interval arm, unblinded participants, and no clinical trial registry preregistration.',
      zh: '中国南昌 12 周随机对照试验（入组 86 人、完成 79 人，平均 BMI 28.5）：工作日每小时做 3 分钟微运动对比维持原习惯。12 周后干预组空腹血糖（−0.31 mmol/L）、餐后 2 小时血糖（−0.58 mmol/L）与 HOMA-IR（−0.42）均优于对照组，平均依从率 82%。局限：干预打包了每周激励短信与培训，无其他间隔组对照，受试者未设盲，且未在临床试验注册库预注册。'
    }
  }
];

export default {
  slug: 'how-often-stand-up',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readingMinutes: { en: 21, zh: 17 },
  category: { en: 'Sedentary Behaviour & Evidence', zh: '久坐与证据核查' },
  related: ['daily-reminders', 'prospective-memory', 'pomodoro-break'],
  product: 'clockmax',
  references,
  title: {
    en: 'How Often Should You Get Up from Your Desk?',
    zh: '久坐提醒多久一次？指南与随机对照试验的证据'
  },
  description: {
    en: 'No major guideline sets an exact sitting-break minute limit. Here is what WHO reviews, 2026 meta-analyses of 15–20, 30, and 45–60-minute breaks, computer-prompt RCTs, and a 12-week trial in China actually found.',
    zh: '主流指南并没有规定“每隔几分钟必须起身”。本文核对 WHO 证据评审、2026 年针对 15–20、30、45–60 分钟三档间隔的 meta 分析、纯电脑提醒的 RCT 汇总以及中国 12 周随机试验，把能确定的结论和不能确定的边界说清楚。'
  },
  keywords: {
    en: [
      'how often should you get up from desk',
      'how often should you stand up from desk',
      'how often should you get up from desk at work',
      'sedentary break frequency',
      'sit stand ratio desk',
      'computer prompt sedentary break',
      'micro breaks frequency',
      'stand up reminder interval'
    ],
    zh: [
      '久坐提醒间隔多久一次',
      '久坐多久起来一次',
      '久坐提醒多久提醒一次',
      '电脑定时提醒休息',
      '久坐提醒间隔',
      '每30分钟起来活动',
      '每小时起身活动',
      '久坐打断研究'
    ]
  },
  summary: {
    en: [
      'WHO 2020 recommends limiting sedentary time and replacing it with activity of any intensity, but sets no minute interval: reviewers judged evidence on break frequency and duration insufficient or low-certainty.',
      'In 2026 meta-analyses of acute trials, breaks every 15–20 or 30 minutes lowered postprandial glucose significantly vs uninterrupted sitting; the 45–60-minute group did not reach statistical significance, though between-group superiority is not firmly proven.',
      'Standing up without moving produced little acute metabolic benefit in pooled trials; light walking was more effective. Triglyceride responses follow different rules from glucose.',
      'For a practical starting point: walk for 2–3 minutes every 20–30 minutes when metabolic impact is the priority, or use a 30–60-minute reminder schedule you will actually obey. Fewer reminders acted on beat frequent reminders ignored.'
    ],
    zh: [
      'WHO 2020 建议限制久坐、用任何强度的活动替代，但没有规定分钟间隔：评审方认定“打断频次与时长”的证据不足或确定性低。',
      '2026 年急性试验 meta 分析显示：每 15–20 分钟或每 30 分钟活动一次，餐后血糖改善有统计学显著性；45～60 分钟档未达到统计学显著，但这不等于已严格证明档与档之间谁一定优于谁。',
      '光站起来不走动，合并试验中的急性代谢收益很弱；步行更有效。甘油三酯的改善规律与血糖不同。',
      '实用起点：若优先照顾血糖代谢，每 20～30 分钟起身走 2～3 分钟；若担心频繁打断工作，用 30～60 分钟且你能长期执行的提醒计划。能被照做的提醒，胜过被关掉的密集提醒。'
    ]
  },
  body: {
    en: `<p>Short answer: no major health authority gives an official number of minutes. If your main goal is post-meal blood glucose, acute-trial data from 2026 point most consistently to <strong>walking for 2 to 3 minutes every 20 to 30 minutes</strong>. In real office work, a 30 to 45 minute interval you can follow beats a 20 minute schedule you mute on day three. And the popular rule “stand up every 45 to 60 minutes” did not reach statistical significance for glucose or insulin in the 2026 subgroup data.</p>
<p>That sounds contradictory only if you expect one study to give a final stopwatch setting. The evidence comes in layers: guidelines that explain what they cannot quantify yet, laboratory trials that measure blood markers for a few hours, and workplace trials that test whether people actually respond to software prompts. Those layers give different answers. Below is what each layer measured, with sample sizes and confidence intervals included.</p>

<h2>1. What WHO 2020 actually says</h2>
<p>The World Health Organization’s 2020 guideline on sedentary behaviour tells adults to limit the amount of time spent being sedentary and to replace sedentary time with physical activity of any intensity, including light intensity. That recommendation carries a <strong>strong recommendation, moderate-certainty evidence</strong> rating. It does not say 30 minutes, 45 minutes, or 60 minutes <a href="#ref-2">[2]</a>.</p>
<p>The guideline developers published their evidence review separately so readers can check why. In that review, Dempsey and colleagues state plainly that there was insufficient or low-certainty systematic review evidence on the <em>frequency and/or duration</em> of sedentary bouts or breaks to make specific recommendations <a href="#ref-1">[1]</a>. In the main guideline paper, Bull and colleagues add that a quantified time threshold was considered seriously but dropped because the evidence was insufficient, varied by how sitting was measured, and would likely differ by health outcome and population <a href="#ref-2">[2]</a>.</p>
<p>Other national bodies write their advice the same way. Australia’s Department of Health, in its <a href="https://www.health.gov.au/topics/physical-activity/24-hour-movement-guidelines-for-all-australians" target="_blank" rel="noopener noreferrer">24-hour movement guidelines</a> and accompanying FAQ, suggests practical substitutes for uninterrupted sitting (standing or moving during routine tasks or phone calls, walking during one-on-one meetings) rather than assigning a mandatory alarm interval.</p>
<p>So if a website tells you “WHO recommends standing every 30 minutes,” that attribution is wrong. Thirty minutes comes from research trials and reviews, which we can examine directly.</p>

<h2>2. The 2026 interval data: 15–20, 30, and 45–60 minutes compared</h2>
<p>The most relevant interval comparison comes from Gale and colleagues (2026), published in <em>Obesity Reviews</em> <a href="#ref-7">[7]</a>. The team searched five databases up to October 2024 for acute laboratory randomized crossover trials lasting under 24 hours, where participants sat uninterrupted and also completed short activity breaks (under 10 minutes each, at least 3 breaks over 3 hours). Fifty-three studies met the eligibility criteria and 39 were included in the pooled meta-analysis. The authors grouped break intervals into three bands: every 15–20 minutes, every 30 minutes, and every 45–60 minutes.</p>
<p>The table below shows each band compared with <strong>uninterrupted sitting</strong>. Values are standardized mean differences (SMD): in this literature, roughly 0.2 is a small effect, 0.5 a moderate effect, and 0.8 a large effect. Negative values favour taking breaks. “Studies” refers to effect-size entries over study clusters used in the multilevel model.</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Break interval</th><th>Glucose iAUC SMD (95% CI)</th><th>Insulin iAUC SMD (95% CI)</th><th>Result vs sitting</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Every 15–20 min</strong><br>(15 entries / 12 clusters)</td><td>−0.51 (−0.83 to −0.19)<br>I² = 75.0%</td><td>−0.41 (−0.77 to −0.06)<br>I² = 56.9%</td><td>Significant for both glucose and insulin</td></tr>
      <tr><td><strong>Every 30 min</strong><br>(30 entries / 21 clusters)</td><td>−0.30 (−0.47 to −0.14)<br>I² = 80.0%</td><td>−0.28 (−0.49 to −0.07)<br>I² = 91.4%</td><td>Significant, smaller point estimate</td></tr>
      <tr><td><strong>Every 45–60 min</strong><br>(12 entries / 10 clusters)</td><td>−0.20 (−0.41 to 0.02)<br>I² = 65.1%</td><td>−0.17 (−0.40 to 0.06)<br>I² = 37.9%</td><td>Confidence intervals cross 0: not significant</td></tr>
    </tbody>
  </table>
</div>
<p>iAUC stands for incremental area under the curve, the standard way labs summarize how far blood glucose or insulin rises after a test meal over a set period. These figures come from Table 2 and section 3.4.2 of the review <a href="#ref-7">[7]</a>.</p>
<p>Three details in that table matter for choosing your reminder setting:</p>
<ol>
  <li><strong>Both 15–20 and 30 minute intervals beat sitting. The 45–60 minute band did not show a statistically reliable average benefit.</strong> The confidence intervals for 45–60 minutes barely include zero (−0.41 to 0.02 for glucose, −0.40 to 0.06 for insulin). Statistically, we cannot rule out a small benefit, but this grouping did not demonstrate one.</li>
  <li><strong>The bands were compared separately against sitting, not cleanly head-to-head.</strong> Point estimates look better at 15–20 minutes (−0.51) than at 30 minutes (−0.30), and the authors report a consistent direction toward more frequent breaks. Yet subgroup heterogeneity is high (I² from 57% to 91%), meaning results vary a lot across trials even within a band. In section 4.1 the authors explicitly note that much of this heterogeneity remained unexplained after subgroup analysis. Reading −0.51 versus −0.30 as proof that 20 minutes is “proven superior” to 30 minutes would overstate the analysis.</li>
  <li><strong>Effects differ by population.</strong> In the same table, healthy-weight participants (2 clusters for glucose) had a glucose SMD of +0.12 (95% CI −0.25 to 0.49), while overweight and mixed-weight groups showed significant reductions (−0.34 and −0.29). The obesity-only glucose estimate was larger (−0.52) but its confidence interval crossed zero (−1.07 to 0.03) because few studies were included. Who you are changes the size of the effect.</li>
</ol>

<h2>3. Why “stand up” reminders fail if you only stand</h2>
<p>A postural change from sitting to standing feels like compliance with a health rule. Metabolically, it is weak. In Gale et al. (2026), breaks involving <strong>standing alone</strong> produced a glucose SMD of −0.08 (95% CI −0.48 to 0.32) and an insulin SMD of −0.21 (95% CI −3.94 to 3.51), both far from statistical significance. <strong>Walking breaks</strong> performed better: glucose SMD −0.33 (95% CI −0.48 to −0.17) and insulin SMD −0.44 (95% CI −0.62 to −0.27) <a href="#ref-7">[7]</a>.</p>
<p>The 2026 review by Vanherle and colleagues in the <em>European Journal of Preventive Cardiology</em> (144 randomized trials, 247 intervention arms, 2,216 participants) reached the same conclusion about standing: standing by itself did not provide enough activity stimulus to improve acute cardiometabolic markers. That review found that frequent activity bouts reduced glucose (SMD −0.22, 95% CI −0.27 to −0.16), and suggested that brief, repeated bouts work better for glucose than longer, less frequent ones <a href="#ref-6">[6]</a>.</p>
<p>The energy-expenditure numbers explain why. Citing indirect-calorimetry measurements, Gale and colleagues report that continuous standing increases energy expenditure by only about <strong>0.07 kcal per minute</strong> over sitting, whereas a full sit-to-stand-and-sit transition raises expenditure by roughly <strong>0.32 kcal per minute</strong> <a href="#ref-7">[7]</a>. Standing still recruits postural muscles lightly; walking contracts large leg muscles repeatedly. When a reminder rings, walk to refill water, walk to a colleague’s desk, or do a short set of bodyweight movements. Simply hovering upright over your keyboard adds very little.</p>

<h2>4. Frequency versus total activity: why trials disagree</h2>
<p>Many articles cite one famous experiment to justify “every 20 minutes”: Dunstan et al. (2012) in <em>Diabetes Care</em> <a href="#ref-3">[3]</a>. It is worth reading what that trial actually did. Nineteen overweight/obese adults completed the three-period randomized crossover protocol (11 men, 8 women; mean age 53.8 years, mean BMI 31.2 kg/m²). Each participant completed a full day of uninterrupted sitting and two intervention days: walking on a treadmill for 2 minutes every 20 minutes at either light intensity (3.2 km/h on a level surface) or moderate intensity (speed range 5.6–6.4 km/h described in the paper). After an initial 2 hours of sitting and a standardized test drink (75 g glucose, 50 g fat), the 5-hour incremental area under the curve for glucose fell by <strong>24.1%</strong> with light walking and <strong>29.6%</strong> with moderate walking (both vs uninterrupted sitting; P &lt; 0.01 and P &lt; 0.0001). Insulin iAUC fell by <strong>23%</strong> in both break conditions (both P &lt; 0.0001).</p>
<p>Three caveats from the authors’ own discussion limit what you can conclude from that number:</p>
<ul>
  <li><strong>It measured one acute day.</strong> The authors state that implications cannot be extrapolated to long-term exposures.</li>
  <li><strong>It fixed both bout length and interval.</strong> Their limitations section explicitly notes that they did not systematically vary bout frequency or duration, and calls for dose-response studies. The trial never compared every 20 minutes against every 40 or 60 minutes.</li>
  <li><strong>It added total movement at the same time as it added frequency.</strong> Over the protocol, the break conditions completed 14 separate 2-minute walks, or <strong>28 minutes of extra walking</strong>, while the control condition completed zero. When you add 28 minutes of activity, you cannot cleanly separate the effect of “being interrupted more often” from the effect of “moving more minutes overall.”</li>
</ul>

<p>That distinction is not wordplay. In 2024, Yin and colleagues pooled 13 randomized crossover trials with 211 participants aged 24 to 66 and compared high-frequency protocols (sitting bouts of ≤ 30 minutes between breaks) directly against low-frequency protocols (&gt; 30 minutes) <a href="#ref-4">[4]</a>. Their headline result favours higher frequency for glucose: Hedges’ g = −0.30 (95% CI −0.57 to −0.03, P = 0.03). Yet three qualifications sit right next to that headline in their abstract:</p>
<ul>
  <li><strong>The prediction interval crosses zero.</strong> The authors report PI [−1.01, 0.41] with I² = 42%. A confidence interval describes the average across included studies; a prediction interval estimates the range where a new similar study’s effect could plausibly land. A prediction interval running from −1.01 to +0.41 means future settings may see anything from a clear benefit to no benefit.</li>
  <li><strong>Insulin and other cardiometabolic markers did not show significant differences between frequencies.</strong> Insulin g = −0.22 (P = 0.35), triglycerides g = 0.11 (P = 0.29), blood pressure g = −0.06 (P = 0.69), and femoral artery flow-mediated dilation g = −0.42 (P = 0.47).</li>
  <li><strong>All outcomes were graded low-certainty on GRADE.</strong> The abstract states this explicitly: “The quality of evidence was low GRADE for all outcomes.”</li>
</ul>
<p>In May 2025, Herold and colleagues published a scholarly commentary on Yin et al. in the same journal, titled <em>Differentiating Physical Activity Frequency and Density</em>, focused on the distinction between physical-activity frequency and activity density when classifying interruption protocols <a href="#ref-5">[5]</a>. The original authors published a <a href="https://doi.org/10.1111/sms.70078" target="_blank" rel="noopener noreferrer">formal rebuttal</a> discussing “density,” frequency, and inter-bout intervals. We mention this exchange because it shows an active methodological disagreement over how “optimal frequency” is even defined and classified, not a settled consensus that hides in plain sight.</p>

<h2>5. Blood glucose and blood lipids do not follow the same rule</h2>
<p>If your main target is fasting lipids rather than post-meal glucose, frequent short breaks are not the strongest lever. In the large 2026 Vanherle meta-analysis (144 RCTs, 2,216 participants, acute 1–7 day laboratory protocols, PROSPERO-registered CRD42023495310), glucose regulation benefited most from frequent bouts, with a significant frequency-by-duration interaction pointing toward shorter, more frequent breaks. Triglyceride reductions, on the other hand, tracked with longer bout duration (&gt; 30 minutes) and/or higher intensity, and increasing the frequency of short bouts did not add extra lipid-lowering benefit <a href="#ref-6">[6]</a>.</p>
<p>A 2026 network meta-analysis by Meng and colleagues in the <em>Journal of Sports Sciences</em> (68 articles, 72 trials, 1,369 participants, databases searched through March 1, 2026) compared combined strategies classified by frequency, intensity, and activity type under GRADE/CINeMA <a href="#ref-8">[8]</a>. Its abstract reports:</p>
<ul>
  <li><strong>Glucose:</strong> several high-frequency strategies significantly reduced glucose responses, including light-intensity resistance, moderate-intensity aerobic, light-intensity aerobic, vigorous-intensity aerobic, and light-intensity standing breaks (alongside low-frequency moderate-intensity aerobic breaks).</li>
  <li><strong>Insulin:</strong> the list of effective strategies was narrower (high-frequency moderate-intensity aerobic, light-intensity aerobic, light-intensity resistance, and low-frequency moderate-intensity aerobic breaks).</li>
  <li><strong>Triglycerides:</strong> no strategy significantly improved triglyceride responses.</li>
</ul>
<p>Read those two 2026 syntheses side by side and a clear picture emerges. Sitting breaks are a modest tool for acute blood-glucose regulation, most responsive when you get up often and move large muscles. They are not a reliable substitute for longer or more intense exercise when it comes to blood lipids, and acute lab biomarkers should not be equated with reduced heart attacks or diabetes diagnoses years later. Both Vanherle et al. and Gale et al. explicitly warn that their pooled studies were acute laboratory protocols (1 to 7 days or under 24 hours) and cannot be assumed to translate directly into long-term clinical outcomes <a href="#ref-6">[6]</a><a href="#ref-7">[7]</a>.</p>

<h2>6. Laboratory evidence versus office reality: do computer prompts work?</h2>
<p>Everything above assumes the person gets up when told. In a metabolic lab, a researcher runs the timer and supervises the walk. In an office, a notification pops up on screen and you decide whether to click dismiss. Whether prompts change behaviour is an empirical question, and we have a dedicated 2025 meta-analysis for it: Leppe-Zamora and colleagues in the <em>International Journal of Behavioral Nutrition and Physical Activity</em> <a href="#ref-9">[9]</a>.</p>
<p>From 17,880 database records, the authors included 18 randomized controlled trials covering <strong>1,164 office workers</strong>, published between 2012 and 2024. Ten studies tested computer prompts alone; eight tested combined strategies such as computer prompts plus height-adjustable desks. Median intervention length was <strong>8 weeks</strong> (range 1 to 24 weeks), and median study size was only <strong>30 participants</strong>. Seventeen of the 18 trials were conducted in high-income countries.</p>
<p>Here are the results that actually bear on how you set reminders:</p>
<ul>
  <li><strong>Pure prompts reduced sitting modestly.</strong> For the computer-prompt-only subgroup, objectively measured sitting at work dropped by an average of <strong>11.79 minutes per day</strong> (95% CI: 5.86 to 17.73 minutes less). Combined strategies reduced sitting by 19.11 minutes/day (95% CI: 0.37 to 37.86 minutes less), a wide interval whose upper bound barely clears zero. The abstract’s overall pooled figure across both subgroups was −12.46 minutes/workday (95% CI: −18.12 to −6.80).</li>
  <li><strong>What intervals did the prompt-only trials use?</strong> They scheduled breaks of <strong>1 to 10 minutes every 30 to 60 minutes</strong>. None of this subgroup evidence tells you that a 20-minute alert outperforms a 45-minute alert in a real office.</li>
  <li><strong>Physical activity increased, but other outcomes stayed flat.</strong> Across three RCTs reporting steps, prompts were associated with roughly <strong>1,030 more steps per workday</strong> (95% CI: 816 to 1,244 more steps). Yet job satisfaction, job performance, work limitations, and overall quality of life showed no significant differences between groups.</li>
  <li><strong>Musculoskeletal pain results were contradictory.</strong> Only two studies measured it: one found a significant reduction in body discomfort in the experimental group, while another found differences favouring the control group for musculoskeletal disorders in the shoulders, wrists/hands, and ankles/feet. Anyone claiming a timed reminder “proven to prevent neck and shoulder pain” is going beyond this evidence.</li>
  <li><strong>Certainty of evidence was low to moderate overall on GRADE</strong>, driven by risk of bias, varying protocols, and methodological limits.</li>
</ul>
<p>A realistic takeaway: software prompts work as a nudge that trims about 12 minutes of sitting off a workday, not as a guaranteed posture or pain intervention. And the more often prompts interrupt deep work without being honoured, the more likely you are to train yourself to dismiss them.</p>

<h2>7. A 12-week trial from China: hourly 3-minute micro-exercise</h2>
<p>Most prompt meta-analyses pool short interventions in Western, mostly high-income workplaces. A 2026 randomized controlled trial in <em>BMC Public Health</em> by Fang and colleagues adds a 12-week dataset from Nanchang, China <a href="#ref-10">[10]</a>. Eighty-six sedentary office workers aged 25–55 (mean age 37.8, mean BMI 28.5) were randomized 1:1; 79 completed the study (40 in the intervention group, 39 in control). Mean adherence to the protocol was <strong>82%</strong> (range 65–97%).</p>
<p>The intervention asked participants to take <strong>one 3-minute micro-exercise break every hour during workdays</strong>, triggered by hourly reminders. The exact routine used in the paper was six exercises performed in sequence for 30 seconds each <a href="#ref-10">[10]</a>:</p>
<ol>
  <li><strong>Marching in place</strong> (30 s)</li>
  <li><strong>Desk push-ups or wall push-ups</strong> (30 s)</li>
  <li><strong>Chair squats or desk squats</strong> (30 s)</li>
  <li><strong>Standing heel raises</strong> (30 s)</li>
  <li><strong>Arm circles and shoulder rolls</strong> (30 s)</li>
  <li><strong>Gentle torso twists</strong> (30 s)</li>
</ol>
<p>After 12 weeks, compared with the usual-behaviour control group, the intervention group showed lower fasting blood glucose (<strong>MD −0.31 mmol/L</strong>, 95% CI −0.42 to −0.20), lower 2-hour postprandial glucose (<strong>MD −0.58 mmol/L</strong>, 95% CI −0.75 to −0.41), and lower insulin resistance (<strong>HOMA-IR MD −0.42</strong>, 95% CI −0.55 to −0.29), all with P &lt; 0.001. Waist circumference (−2.1 cm) and systolic blood pressure (−3.9 mmHg) also improved relative to control.</p>
<p>Before turning that into a universal rule, look at five design facts from the full text:</p>
<ul>
  <li><strong>No competing interval group.</strong> Participants were compared with people maintaining usual habits. There was no every-20-minute or every-30-minute arm, so this trial proves hourly micro-exercise can work, not that hourly beats half-hourly.</li>
  <li><strong>The intervention was a package, not just an interval.</strong> Participants received a 45-minute group training session at baseline, a laminated exercise guide, a paper compliance log, hourly smartphone reminders, and weekly motivational text messages. We do not know how much of the effect came from the hourly cadence versus training and weekly encouragement.</li>
  <li><strong>Participants were heavier and metabolically at risk on average.</strong> Mean BMI was 28.5 kg/m², and 40.5% of completers met fasting glucose criteria for prediabetes (5.6–6.9 mmol/L) at baseline. The authors explicitly caution against assuming the same metabolic effect sizes in normal-weight, metabolically healthy people.</li>
  <li><strong>Blinding limits.</strong> Laboratory personnel and outcome assessors were blinded, but participants and intervention facilitators could not be blinded, leaving room for performance and reporting effects (especially on self-rated productivity and energy).</li>
  <li><strong>No trial-registry preregistration.</strong> The paper’s trial registration section states that the study passed ethics review (NCHVC-2024RT-2419) but was not registered in a clinical trial registry. Unregistered trials require extra caution about selective outcome reporting.</li>
</ul>
<p>Even with those limits, the study is useful in a way lab crossovers are not: ordinary office workers used <strong>hourly reminders plus a concrete 3-minute routine</strong> for 12 weeks with 82% average adherence. The routine gives you something specific to do when a reminder rings, which is often the missing half of a break prompt.</p>

<h2>8. Translating this into a reminder schedule you will keep</h2>
<p>Given the evidence, here is how I would choose an interval and how to build it in Clock Max, without pretending one setting fits every job.</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Your situation</th><th>Interval to try</th><th>What to do when it rings (2–3 min)</th></tr>
    </thead>
    <tbody>
      <tr><td>Metabolic focus / long sedentary stretches with flexible work</td><td>Every 20–30 min</td><td>Walk away from the desk for 2–3 min (water refill, corridor lap), not standing at your desk</td></tr>
      <tr><td>Standard office work where 20 min breaks flow</td><td>Every 30 min</td><td>1–3 min walk or the 6-move 3-minute circuit above on alternating hours</td></tr>
      <tr><td>Deep work, writing, coding, meetings that cannot pause</td><td>Every 45–60 min</td><td>Commit to a real 3-minute movement break rather than an hourly stand-and-stretch. If you often ignore 30-min alarms, this is a workable floor</td></tr>
      <tr><td>Pomodoro users on 25/5 cycles</td><td>Every 25 min</td><td>Use your existing 5-minute break to stand and walk (not scroll your phone at the desk). A 50/10 cycle leaves 50-minute sitting stretches</td></tr>
    </tbody>
  </table>
</div>
<p>If you use structured Pomodoro sessions, the length of the work block already sets your sitting stretch: 25-minute rounds sit near the 20–30 minute window naturally, whereas 90-minute deep-work blocks sit right inside the 45–60 minute band that did not reach significance in Gale et al. We cover how to tune focus rounds and breaks in our <a href="/blog/pomodoro-guide.html">Pomodoro guide</a>. If you also run separate timers for coffee, laundry, or cooking, see <a href="/blog/multiple-timers.html">how to run multiple timers at once</a> so your break timer does not get mixed up with kitchen timers.</p>

<h2>9. Setting recurring break alarms in Clock Max (developer notes)</h2>
<p>We make Clock Max, so here is exactly how I would configure it for a sedentary-break schedule and where its limits are. Clock Max runs locally in Chrome, stores reminders on your device, needs no account, and works offline.</p>
<figure class="article-figure">
  <img src="/resource/preview-one.webp" alt="Clock Max Alarm list showing custom labels, repeat-day schedules, and individual toggle switches" width="1024" height="640" loading="lazy" decoding="async">
  <figcaption>The Clock Max Alarm list: each entry has its own time, label, repeat schedule, and on/off switch. This is the cleanest place for fixed workday break cadences.</figcaption>
</figure>
<p><strong>Option A: fixed clock times for predictable work hours (recommended for every 30 or 45 minutes).</strong> Use the <strong>Alarm</strong> tab rather than the countdown Timer. Clock Max supports selecting multiple times at once and recurring daily, weekly, weekday/weekend, and custom schedules precise to the minute. Pick specific wall-clock times inside your working hours, batch-create them, and set them to repeat on weekdays so you do not rebuild them each morning. For example:</p>
<ul>
  <li><strong>Every 45 minutes, 09:00–12:00 and 14:00–18:00:</strong> 09:45, 10:30, 11:15, 12:00, 14:45, 15:30, 16:15, 17:00, 17:45. Eight reminders across the day instead of one every 45 minutes cutting across lunch and meetings.</li>
  <li><strong>Hourly 3-minute routine (the Fang et al. cadence):</strong> 10:00, 11:00, 12:00, 14:00, 15:00, 16:00, 17:00, on weekdays only.</li>
</ul>
<p>Give each reminder a label that tells you what to do immediately, such as <code>Walk 3 min</code> or <code>Stand + corridor lap</code>, rather than leaving a generic label you skim past. In settings, choose between popup or tab notifications, pick a sound you can hear over background music, and set snooze interval and repeat count. A short, bounded snooze (for example 5 minutes, a couple of times at most) lets you finish a sentence without training yourself to swipe notifications away. You can read more about schedules on the <a href="/clockmax.html">Clock Max product page</a> or <a href="https://chromewebstore.google.com/detail/amicbegakinicbbbjaocchcnphchogmk" target="_blank" rel="noopener noreferrer">install it from the Chrome Web Store</a>.</p>
<p><strong>Option B: relative countdowns for irregular start times.</strong> If your sitting starts at unpredictable moments, open the <strong>Timer</strong> tab and set a 30-, 45-, or 60-minute countdown. A countdown timer starts from <em>now</em>, so it adapts to late starts. Keep in mind how countdown timers behave: a single timer rings when its countdown finishes, so you restart the next round after your walk (or use snooze) rather than expecting an untracked habit to run itself indefinitely. Use Option A if you do not want to touch the app after the walk.</p>
<p><strong>Two technical things that can silence any browser reminder:</strong> first, your computer must stay awake; a Chrome extension cannot ring through system sleep or a powered-off laptop. Second, Windows Focus, macOS Focus, or Chrome notification permissions can block banners or audio. Test one reminder five minutes ahead before relying on it during an afternoon of meetings.</p>
<p>If your goal is broader than sitting (water, medication times, eye breaks), the principles of combining a few fixed rhythms are covered in <a href="/blog/daily-reminders.html">our guide to daily reminders without mental load</a>. Keeping one piece’s scope distinct helps: that guide is about daily habit design; this article is strictly about the evidence for break intervals.</p>

<h2>10. Medical boundaries worth stating plainly</h2>
<p>This evidence concerns short-term metabolic and behavioural outcomes in adults. It does not establish a treatment for type 2 diabetes, obesity, hypertension, or chronic back pain. If you take insulin or sulfonylureas and plan to increase physical activity substantially, talk to your prescribing clinician about glucose monitoring and medication adjustment, because added muscle activity can lower blood glucose. Persistent pain, dizziness, or cardiovascular symptoms warrant medical assessment, not a different timer interval.</p>
`,
    zh: `<p>先给结论：目前没有任何主流健康指南规定“每隔几分钟必须起身”。如果主要看餐后血糖指标，2026 年急性试验汇总的结论更支持<strong>每 20～30 分钟起身走动 2～3 分钟</strong>。放到日常办公里，一个你能长期照做的 30～45 分钟提醒，比三天后就被你关掉的 20 分钟提醒有用。网上常说的“每 45～60 分钟起来活动”，在 2026 年的分组汇总数据里没有达到统计学显著。</p>
<p>这句话看起来矛盾，是因为不同研究回答的根本不是同一个问题。国际指南说明“现有证据能支持到哪一步”，实验室交叉试验测“几个小时里的血糖变化”，办公室随机试验测“人听到软件提醒后到底会不会起身”。这三层证据给出的答案各有边界。下面把各层的样本量、效应值和局限逐一说清楚。</p>

<h2>1. WHO 指南为什么只让你“少坐”，不告诉你“每几分钟起身”</h2>
<p>世界卫生组织（WHO）2020 年发布的身体活动与久坐行为指南，对成年人的久坐建议是：限制久坐时间，并用任何强度的身体活动替代久坐，包括轻度活动。这一条属于<strong>强推荐、中等确定性证据</strong>。指南全文没有写 30 分钟、45 分钟或 60 分钟 <a href="#ref-2">[2]</a>。</p>
<p>指南制定方单独发表了一份证据评审报告，解释为什么没有给出分钟数。Dempsey 等人在报告中明确写道：关于久坐段落的<strong>频次和/或时长</strong>（也就是多久打断一次、打断多久），现有的系统综述证据不足或证据确定性偏低，无法据此提出具体的数值推荐 <a href="#ref-1">[1]</a>。Bull 等人在主指南文章里也提到，制定组曾认真讨论过设定量化的时间阈值，最终放弃的原因包括证据不充分、久坐测量方式不一致，而且合适的阈值很可能随健康结局指标和人群不同而变化 <a href="#ref-2">[2]</a>。</p>
<p>其他国家的官方口径也类似。澳大利亚卫生部门在<a href="https://www.health.gov.au/topics/physical-activity/24-hour-movement-guidelines-for-all-australians" target="_blank" rel="noopener noreferrer">《24 小时活动指南》</a>及其常见问答里，给的是可直接替换久坐的具体做法（打电话或做常规事务时站起来走动、一对一会议尽量边走边开），同样没有规定一个必须执行的响铃间隔。</p>
<p>所以，如果一篇文章写着“WHO 建议每坐 30 分钟起身一次”，这个出处是错的。“30 分钟”来自科研试验和综述，我们直接看原始研究是怎么测的。</p>

<h2>2. 2026 年 meta 分析：15–20、30、45–60 分钟三档间隔的数据</h2>
<p>直接回答“间隔多久”这个问题的最新证据，来自 Gale 等人 2026 年发表在 <em>Obesity Reviews</em> 的系统综述与 meta 分析 <a href="#ref-7">[7]</a>。作者检索了截至 2024 年 10 月的五个数据库，纳入急性实验室随机交叉试验（实验时长不超过 24 小时）：同一批受试者既要经历连续久坐，也要完成定时短活动休息（每次少于 10 分钟，3 小时内至少休息 3 次）。共有 53 项研究符合纳入标准，其中 39 项进入合并分析。作者把提醒间隔分成三档：每 15～20 分钟、每 30 分钟、每 45～60 分钟。</p>
<p>下表是这三档分别与<strong>连续久坐对照组</strong>比较的结果。指标采用标准化均数差（SMD），在这个领域通常把 0.2 左右看作小效应、0.5 左右看作中等效应、0.8 左右看作大效应；负值代表活动休息组优于久坐组。括号内为 95% 置信区间（95% CI）。</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>活动间隔</th><th>血糖增量曲线下面积 SMD（95% CI）</th><th>胰岛素 SMD（95% CI）</th><th>相对连续久坐的结果</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>每 15～20 分钟</strong><br>（15 条效应记录 / 12 个研究簇）</td><td>−0.51（−0.83 至 −0.19）<br>I² = 75.0%</td><td>−0.41（−0.77 至 −0.06）<br>I² = 56.9%</td><td>血糖和胰岛素均显著改善</td></tr>
      <tr><td><strong>每 30 分钟</strong><br>（30 条效应记录 / 21 个研究簇）</td><td>−0.30（−0.47 至 −0.14）<br>I² = 80.0%</td><td>−0.28（−0.49 至 −0.07）<br>I² = 91.4%</td><td>均显著改善，点估计幅度较小</td></tr>
      <tr><td><strong>每 45～60 分钟</strong><br>（12 条效应记录 / 10 个研究簇）</td><td>−0.20（−0.41 至 0.02）<br>I² = 65.1%</td><td>−0.17（−0.40 至 0.06）<br>I² = 37.9%</td><td>置信区间跨过 0，未达统计学显著</td></tr>
    </tbody>
  </table>
</div>
<p>表里的“增量曲线下面积”（iAUC）是代谢实验室常用的指标：喝下标准测试餐后的一段时间内，血糖或胰岛素浓度高出基线部分的累计面积，用来概括餐后反应的强度。以上数据取自该综述的表 2 和第 3.4.2 节 <a href="#ref-7">[7]</a>。</p>
<p>读这张表时，有三点必须说清楚，否则很容易得出过于绝对的结论：</p>
<ol>
  <li><strong>15～20 分钟和 30 分钟两档都显著优于久坐，45～60 分钟这一档没有表现出统计上可靠的平均效果。</strong>45～60 分钟档的置信区间刚好擦过 0（血糖 −0.41 至 0.02，胰岛素 −0.40 至 0.06）。这不代表完全没有好处，只代表这组汇总数据没能证明它有明确效果。</li>
  <li><strong>这三档是各自与“连续久坐”比出来的，并没有做干净的两两直接优劣判决。</strong>从点估计看，15～20 分钟档（−0.51）比 30 分钟档（−0.30）降得更多，作者也指出“更频繁打断效果更好”的方向一致。但每一档内部的异质性都很高（I² 在 57%～91% 之间，说明同一档内不同试验的结果差异不小）。作者在讨论第 4.1 节专门承认：很多异质性来源在亚组分析后仍然没能解释。因此，把 −0.51 和 −0.30 直接解读成“20 分钟已被严格证明优于 30 分钟”，超出了这项统计分析的结论范围。</li>
  <li><strong>不同体重和代谢人群的反应不一样。</strong>同一张表里，正常体重组（血糖仅 2 个研究簇）的血糖 SMD 是 +0.12（95% CI −0.25 至 0.49），而超重和混合体重组有显著下降（分别为 −0.34 和 −0.29）。肥胖组的点估计更大（−0.52），但置信区间跨过 0（−1.07 至 0.03），因为纳入的研究很少。一个人的基线代谢状态，会改变他能看到的效果大小。</li>
</ol>

<h2>3. 只“站起来”不走动，收益有多小</h2>
<p>很多人听到“久坐提醒”，响铃后在椅子上把屁股抬起来站十秒，就算完成任务了。从代谢指标看，这样做收益很弱。</p>
<p>在 Gale 等人（2026）的亚组分析中，<strong>单纯站立休息</strong>（不走路）的血糖 SMD 只有 −0.08（95% CI −0.48 至 0.32），胰岛素 SMD 为 −0.21（95% CI −3.94 至 3.51），两者置信区间都很宽且明显跨过 0，没有统计学意义。相比之下，<strong>步行休息</strong>的效果明确：血糖 SMD −0.33（95% CI −0.48 至 −0.17），胰岛素 SMD −0.44（95% CI −0.62 至 −0.27）<a href="#ref-7">[7]</a>。</p>
<p>另一篇 2026 年发表在《欧洲预防心脏病学杂志》（<em>European Journal of Preventive Cardiology</em>）的大型综述也得出了相同结论。Vanherle 等人汇总了 144 项随机对照试验（247 个干预臂、2,216 名受试者），发现高频次的活动间歇能降低血糖（SMD −0.22，95% CI −0.27 至 −0.16），而<strong>单纯站立</strong>不足以提供足够刺激来改善急性心代谢指标 <a href="#ref-6">[6]</a>。</p>
<p>能量消耗数据能解释原因。Gale 等人在讨论中引用了间接测热法数据：持续站立比坐着每分钟只多消耗约 <strong>0.07 千卡</strong>；而完整做一次“起身再坐下”的动作，每分钟能耗增加约 <strong>0.32 千卡</strong> <a href="#ref-7">[7]</a>。站着不动只是轻微调用维持姿势的小肌群，走路则需要大腿和臀部大肌群反复收缩。所以提醒响的时候，起身去接杯水、走到同事工位说句话，或者做一组原地动作，都比站在原地有效得多。</p>
<h2>4. “频率”与“活动总量”分不开：为什么试验结论不完全一致</h2>
<p>很多科普文章引用一项经典试验来论证“每 20 分钟起身”：Dunstan 等人 2012 年发表在《糖尿病护理》（<em>Diabetes Care</em>）上的研究 <a href="#ref-3">[3]</a>。值得把它的具体做法读清楚。完成全部三周期交叉试验的有 19 名超重或肥胖成年人（男 11 人、女 8 人，平均年龄 53.8 岁，平均 BMI 31.2 kg/m²）。每个人分别体验三种条件：连续久坐、每 20 分钟在跑步机上走 2 分钟（慢走强度 3.2 km/h、平地）、每 20 分钟走 2 分钟中强度步行（文中给出的速度范围为 5.6～6.4 km/h）。受试者先静坐 2 小时，喝下标准测试饮料（75 g 葡萄糖、50 g 脂肪），随后测 5 小时的增量曲线下面积。结果：慢走组血糖 iAUC 比连续久坐低 <strong>24.1%</strong>，中强度步行组低 <strong>29.6%</strong>（两组 P 值分别为 &lt; 0.01 和 &lt; 0.0001）；两种步行组的胰岛素 iAUC 都低了 <strong>23%</strong>（均 P &lt; 0.0001）。</p>
<p>但作者在讨论部分自己写了三条限制，直接决定这个“20 分钟”能不能当标准答案：</p>
<ul>
  <li><strong>只测了 1 天的急性反应。</strong>作者明确指出，结果不能直接外推到长期暴露。</li>
  <li><strong>实验把单次时长和间隔都固定了。</strong>局限部分原文写明没有系统改变频次和时长，并呼吁后续做剂量-反应关系研究。这项试验从头到尾没有比较过“每 20 分钟”和“每 40 分钟”哪个好。</li>
  <li><strong>它同时改变了“打断次数”和“总活动量”。</strong>整个实验流程里，干预组完成了 14 次、每次 2 分钟的步行，累计多走了 <strong>28 分钟</strong>，而连续久坐组走了 0 分钟。多走了 28 分钟之后，效果里有多少来自“经常打断坐姿”、多少来自“活动总量本身变多了”，单看这一个实验分不出来。</li>
</ul>

<p>这正是近年学界争论的焦点之一。2024 年 Yin 等人把 13 项随机交叉试验（共 211 名受试者，24～66 岁）放在一起，直接比较高频打断方案（两段活动之间的久坐间隔 ≤ 30 分钟）和低频方案（久坐间隔 &gt; 30 分钟） <a href="#ref-4">[4]</a>。摘要里的主结果是血糖更好：Hedges’ g = −0.30（95% CI −0.57 至 −0.03，P = 0.03）。但同一段摘要里还有三个不能省略的信息：</p>
<ul>
  <li><strong>预测区间（PI）跨过了 0。</strong>作者报告的预测区间是 [−1.01, 0.41]，I² = 42%。95% 置信区间估计的是“已有这些研究的平均效果落在哪”，而预测区间估计的是“下一项类似试验的结果可能落在哪”。从 −1.01 到 +0.41 的范围意味着，换个研究场景，下一次试验既可能看到明显改善，也可能看不到效果。</li>
  <li><strong>其他指标没有显示出频次差异。</strong>胰岛素 g = −0.22（P = 0.35）、甘油三酯 g = 0.11（P = 0.29）、血压 g = −0.06（P = 0.69）、股动脉血流介导舒张（FMD）g = −0.42（P = 0.47），全部无统计学显著差异。</li>
  <li><strong>所有结局的 GRADE 证据质量都是“低”。</strong>摘要原文写得很直接：“The quality of evidence was low GRADE for all outcomes.”</li>
</ul>
<p>2025 年 5 月，Herold 等人在同一本期刊发表学术评论（标题为 <em>Differentiating Physical Activity Frequency and Density</em>），讨论的核心正是解读方案时如何区分“活动频率”与“活动密度（density）” <a href="#ref-5">[5]</a>；Yin 等原作者随后在同一期刊发表了<a href="https://doi.org/10.1111/sms.70078" target="_blank" rel="noopener noreferrer">正式回应</a>，围绕密度、频率和间歇间隔的定义展开说明。把这场同期刊的学术往来列出来，是想说明一点：“最优间隔”在定义和分类口径上本身就还在讨论中，远没有网上说得那么板上钉钉。</p>

<h2>5. 血糖、胰岛素和甘油三酯，规律并不一样</h2>
<p>如果你的关注点从餐后血糖换成甘油三酯，高频短间隔的效果就没那么直接了。</p>
<p>前面提到的 Vanherle 等人 2026 年综述（144 项随机对照试验、2,216 人，全部为 1～7 天的实验室急性研究，PROSPERO 预注册号 CRD42023495310）发现：血糖改善最依赖更高的打断频次，且频率与时长存在显著交互作用，结果倾向于“单次更短、次数更多”的方案 <a href="#ref-6">[6]</a>。但甘油三酯下降更依赖<strong>更长的单次活动时长（&gt; 30 分钟）和/或更高的运动强度</strong>；把短间歇的次数增加，并没有带来额外的降脂收益。</p>
<p>Meng 等人 2026 年发表在《体育科学杂志》（<em>Journal of Sports Sciences</em>）的网状 meta 分析则把“频率 × 强度 × 活动类型”拆开比较（68 篇文献、72 项试验、1,369 名受试者，检索截至 2026 年 3 月 1 日，按 GRADE/CINeMA 评估证据确定性） <a href="#ref-8">[8]</a>。摘要给出的结果很具体：</p>
<ul>
  <li><strong>血糖：</strong>多种高频打断策略显著降低了血糖反应，包括轻强度抗阻活动、中强度有氧、轻强度有氧、高强度有氧、轻强度站立休息，以及低频中强度有氧。</li>
  <li><strong>胰岛素：</strong>能显著改善胰岛素的策略范围更窄，主要是高频中强度有氧、轻强度有氧、轻强度抗阻，以及低频中强度有氧。</li>
  <li><strong>甘油三酯：</strong>没有任何一种策略显著改善甘油三酯反应。</li>
</ul>
<p>把这两篇 2026 年综述放在一起看，结论就很清楚：起身活动对<strong>急性餐后血糖</strong>有帮助，频次高的方案通常更占优；想靠碎片式短间隔降低甘油三酯，证据不支持。另外要强调，Vanherle 和 Gale 的作者都在文中提醒，纳入的都是几小时到几天的实验室指标，不能直接等同于“十年后得心梗或糖尿病的概率降低了多少” <a href="#ref-6">[6]</a><a href="#ref-7">[7]</a>。</p>

<h2>6. 实验室有效，不等于办公室里人听劝：纯电脑提醒的效果边界</h2>
<p>以上所有实验室试验都有一个共同前提：有研究人员在旁边安排时间、看着受试者走动。真实办公室里，屏幕上弹出一个提醒，点不点“忽略”全看你自己。</p>
<p>专门测“电脑提醒能不能让人少坐”的研究，可以看 Leppe-Zamora 等人 2025 年发表在《国际行为营养与身体活动杂志》（<em>IJBNPA</em>）的 meta 分析 <a href="#ref-9">[9]</a>。作者从 17,880 条检索记录中纳入 18 项随机对照试验、共 <strong>1,164 名办公室员工</strong>（发表年份 2012～2024）。其中 10 项只测试电脑软件提醒，另外 8 项测试的是联合方案（例如电脑提醒加升降桌）。干预时长中位数为 <strong>8 周</strong>（范围 1～24 周），单项研究的中位样本量只有 <strong>30 人</strong>，18 项里有 17 项在高收入国家开展。</p>
<p>跟我们设置提醒最相关的几条结果如下：</p>
<ul>
  <li><strong>只靠电脑提醒，每天能少坐约 12 分钟。</strong>在“纯电脑提醒”子组里，客观测量的工作时段久坐时间平均减少 <strong>11.79 分钟/天</strong>（95% CI：减少 5.86～17.73 分钟）。联合策略子组减少 <strong>19.11 分钟/天</strong>（95% CI：减少 0.37～37.86 分钟，区间上限只比 0 大一点点）。摘要里那个常被引用的 −12.46 分钟（95% CI −18.12 至 −6.80）是两个子组合并后的数值，不是纯提醒单独的数值。</li>
  <li><strong>纯提醒试验用的间隔区间是 30～60 分钟，每次休息 1～10 分钟。</strong>也就是说，这组真实办公室研究并没有去比较“20 分钟提醒”和“30 分钟提醒”谁让打工人起身的比例更高。</li>
  <li><strong>步数确实多了，但其他指标大多没变。</strong>3 项报告步数的 RCT 合并后，每天约多走 <strong>1,030 步</strong>（95% CI：多 816～1,244 步）；但工作满意度、工作表现、工作受限情况和总体生活质量，组间都没有显著差异。</li>
  <li><strong>肌肉骨骼疼痛的结果是反着来的。</strong>只有 2 项研究测量了这个指标：一项发现实验组身体不适显著减少，另一项却发现对照组在肩部、手腕/手部和脚踝/足部的肌肉骨骼问题反而更少。所以如果有人宣称“定时提醒已证实能防治肩颈痛”，至少这篇 2025 年的汇总数据撑不起这句话。</li>
  <li><strong>主要结局的 GRADE 证据确定性总体为低到中等</strong>，原因包括偏倚风险、干预方案差异大和方法学局限。</li>
</ul>
<p>更贴近现实的理解是：电脑提醒是一个能帮忙把每天久坐砍掉十来分钟的“轻推”，不是保证改善体态或疼痛的灵药。如果你设得太密、次次忽略，最后大概率是养成看到通知就关的习惯。</p>

<h2>7. 一项中国 12 周随机试验：每小时 3 分钟微运动</h2>
<p>西方高收入国家办公室的数据多，中国本土的长周期试验相对少。Fang 等人 2026 年发表在《BMC 公共卫生》（<em>BMC Public Health</em>）的随机对照试验补上了一组来自江西南昌的 12 周数据 <a href="#ref-10">[10]</a>。研究纳入 86 名 25～55 岁的久坐办公室员工（平均年龄 37.8 岁、平均 BMI 28.5），按 1:1 随机分组，79 人完成（干预组 40 人、对照组 39 人）。整个试验的<strong>平均依从率为 82%</strong>（个人范围 65%～97%）。</p>
<p>干预组在工作日<strong>每小时做 1 次 3 分钟微运动</strong>，并用每小时手机提醒触发。论文里写明的一套动作顺序如下，每个动作 30 秒，连续做完正好 3 分钟 <a href="#ref-10">[10]</a>：</p>
<ol>
  <li><strong>原地踏步</strong>（30 秒）</li>
  <li><strong>推桌俯卧撑或推墙俯卧撑</strong>（30 秒）</li>
  <li><strong>椅式深蹲或桌边深蹲</strong>（30 秒）</li>
  <li><strong>站姿提踵（踮脚尖）</strong>（30 秒）</li>
  <li><strong>手臂绕环与转肩</strong>（30 秒）</li>
  <li><strong>轻柔躯干扭转</strong>（30 秒）</li>
</ol>
<p>12 周后，与维持日常习惯的对照组相比，干预组的空腹血糖组间差为 <strong>−0.31 mmol/L</strong>（95% CI −0.42 至 −0.20），餐后 2 小时血糖组间差为 <strong>−0.58 mmol/L</strong>（95% CI −0.75 至 −0.41），胰岛素抵抗指标 HOMA-IR 组间差为 <strong>−0.42</strong>（95% CI −0.55 至 −0.29），三项 P 值均 &lt; 0.001。腰围（−2.1 cm）和收缩压（−3.9 mmHg）相对对照组也有下降。</p>
<p>不过，要把这套方案当成自己的参考之前，建议先看全文中这五个方法学事实：</p>
<ul>
  <li><strong>没有设置其他间隔组。</strong>对照组是“维持平常行为”。试验里没有每 20 分钟或每 30 分钟的组，所以它证明了“每小时 3 分钟这套方案可行且有效”，证明不了“每小时比每半小时更好”。</li>
  <li><strong>干预是一整套打包措施，不只是间隔本身。</strong>参与者在开始前接受了 45 分钟集体动作培训，拿到了塑封动作挂图和纸质打卡记录表，靠每小时手机提醒触发，而且研究人员每周还会发激励短信。效果里有多少来自每小时一次的节奏、多少来自培训和每周鼓励，拆不开。</li>
  <li><strong>受试者平均体重偏高、代谢风险偏大。</strong>平均 BMI 28.5 kg/m²，完成者里有 40.5% 基线空腹血糖落在糖尿病前期范围（5.6～6.9 mmol/L）。作者自己在局限里提醒：不能把这么大的代谢降幅直接套到体重正常、代谢健康的人身上。</li>
  <li><strong>盲法限制。</strong>检验人员和结局评估人员设了盲，但参与者和干预带教人员没法设盲，主观自评的精力和生产力指标容易受心理预期影响。</li>
  <li><strong>未做临床试验注册库预注册。</strong>论文的试验注册栏明确写明：研究通过了伦理审查（批准号 NCHVC-2024RT-2419），但没有在临床试验注册库登记。对于未预注册的试验，解读成堆的阳性结果时多留一分谨慎是合理的。</li>
</ul>
<p>即便有这些折扣，这项研究仍有实验室试验替代不了的价值：普通办公室员工把“每小时提醒 + 一套明确的 3 分钟动作”坚持了 12 周，平均依从率 82%。很多人在久坐提醒上失败，不是因为间隔分钟数错了，而是提醒响了以后不知道该干什么、要干多久。给出具体动作清单，正好补上这一环。</p>

<h2>8. 怎么选自己的间隔：按工作场景对号入座</h2>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>你的工作状态</th><th>建议先试的间隔</th><th>响铃后做什么（2～3 分钟）</th></tr>
    </thead>
    <tbody>
      <tr><td>关注餐后血糖、工作节奏比较灵活</td><td>每 20～30 分钟</td><td>离开工位走 2～3 分钟（接水、走廊走一圈），不要原地站着不动</td></tr>
      <tr><td>普通办公，觉得半小时起身不会太打断思路</td><td>每 30 分钟</td><td>走动 2～3 分钟；或者每小时整点做一次上面的 3 分钟微运动</td></tr>
      <tr><td>写作、编程、开会，30 分钟提醒经常被忽略</td><td>每 45～60 分钟</td><td>至少保证一次真正走动的 3 分钟休息，别只站起来抻一下腰。虽然这档在餐后血糖汇总里未达显著，但比次次关掉的闹钟强</td></tr>
      <tr><td>习惯用番茄钟（25/5）</td><td>每 25 分钟（借用现有休息段）</td><td>把 5 分钟休息真的用来离开椅子走动，而不是坐着刷手机；如果你用 50/10，连续静坐段已经有 50 分钟</td></tr>
    </tbody>
  </table>
</div>
<p>用番茄钟的人可以直接借现成的休息段：25 分钟的专注块天然落在 20～30 分钟区间附近，但前提是休息那 5 分钟人离开了座位；如果你把专注块拉到 90 分钟，连续静坐时间就落在了 45～60 分钟档里。专注节奏怎么调，可以参考我们的<a href="/zh/blog/pomodoro-guide.html">番茄工作法实操指南</a>。如果你还要同时跑做饭、洗衣等其他计时器，看<a href="/zh/blog/multiple-timers.html">如何同时运行多个计时器</a>，免得把休息提醒和其他计时器弄混。</p>

<h2>9. 开发者实操：在 Clock Max 里怎么设这类提醒</h2>
<p>我们是 Clock Max 的开发者，下面只写它现在真实支持的设置方式，顺便说清边界。Clock Max 在 Chrome 本地运行，不需要注册账号，所有提醒存在设备本地，断网也能用。</p>
<figure class="article-figure">
  <img src="/resource/preview-one.webp" alt="Clock Max 闹钟列表界面，显示每条提醒的时间、标签、重复周期与开关" width="1024" height="640" loading="lazy" decoding="async">
  <figcaption>Clock Max 的 Alarm（闹钟）列表：每条提醒有独立的时间、标签、重复周期和开关，适合管理固定工作时段的定时提醒。</figcaption>
</figure>
<p><strong>方式 A：固定钟点提醒，适合规律的上班时间（推荐设每 30 或 45 分钟）。</strong>用底部的 <strong>Alarm</strong> 标签，不要用倒计时 Timer。Clock Max 支持一次多选时间批量创建，并支持按每天、每周、工作日/周末或自定义日期重复，时间精确到分钟。按你的工作时段挑出具体的钟点批量建好，设为工作日或每天自动重复，第二天不用再手动重开。举两个可以直接抄的例子：</p>
<ul>
  <li><strong>每 45 分钟一次，避开午休（09:00–12:00、14:00–18:00）：</strong>09:45、10:30、11:15、12:00、14:45、15:30、16:15、17:00、17:45。把提醒限制在你的工作时段内，午休和下班时间就不会被响铃打扰。</li>
  <li><strong>整点 3 分钟微运动（参考上面南昌研究的节奏）：</strong>工作日设 10:00、11:00、12:00、14:00、15:00、16:00、17:00。</li>
</ul>
<p>标签直接写响铃后要做的动作，比如 <code>走 3 分钟</code> 或 <code>起身接水</code>，不要留默认名称，免得一眼扫过去没反应。在设置里选好弹窗提醒或标签页提醒、选一个盖得过背景音乐的提示音，并把<strong>稍后提醒（贪睡）的间隔和次数</strong>设好。比如设 5 分钟、最多延两次：手头写到一半的句子可以写完，但不会一路往后推一个小时。更多周期说明可以看 <a href="/zh/clockmax.html">Clock Max 产品页</a>，或在 <a href="https://chromewebstore.google.com/detail/amicbegakinicbbbjaocchcnphchogmk" target="_blank" rel="noopener noreferrer">Chrome 应用商店安装</a>。</p>
<p><strong>方式 B：相对时长倒计时，适合开始时间不固定。</strong>如果你没法按固定钟点工作，打开底部的 <strong>Timer</strong> 标签，设一个 30、45 或 60 分钟的倒计时。倒计时从“现在”开始算，什么时候坐下开工就什么时候开始。要说清楚一个细节：倒计时器到点响一次，你走回来后需要重新点下一段（或者用稍后提醒续一下）。如果你想要“走回来以后完全不用再碰软件，到点自动接着响”，方式 A 的固定钟点闹钟更省事。</p>
<p><strong>两个会让任何浏览器提醒“失声”的技术前提：</strong>第一，电脑不能进入睡眠或关机，浏览器扩展没法在电脑睡着的时候发声。第二，Windows 专注助手、macOS 专注模式或者 Chrome 的通知权限，都可能把横幅或提示音拦住。正式指望它之前，先设一个 5 分钟后的提醒实测能不能听到声音、看到弹窗。</p>
<p>如果你的需求不只是起身活动，还包括喝水、吃药时间，可以接着看<a href="/zh/blog/daily-reminders.html">怎么把日常小事交给定时提醒</a>。两篇文章分工不同：那篇讲日常习惯怎么组合，这篇专门核查“间隔分钟数”的证据。</p>

<h2>10. 医疗边界说清楚</h2>
<p>本文汇总的是成年人的短期代谢指标和久坐行为研究结果，不能作为治疗 2 型糖尿病、肥胖症、高血压或慢性腰背痛的治疗方案。如果你正在使用胰岛素或磺脲类降糖药，并准备明显增加身体活动量，请先和开药的医生沟通血糖监测与药物剂量调整，因为肌肉活动增加会降低血糖。如果已经存在持续疼痛、头晕或心血管方面的不适，应该去做医学评估，调整计时器解决不了。</p>
`
  },
  faq: {
    en: [
      {
        q: 'Is a 30-minute or a 45-minute stand-up reminder better?',
        a: 'For post-meal glucose, 30-minute intervals have the stronger acute evidence. In the 2026 Gale meta-analysis, breaks every 30 minutes beat uninterrupted sitting significantly (glucose SMD −0.30, 95% CI −0.47 to −0.14), while the 45–60-minute band did not (−0.20, 95% CI −0.41 to 0.02). However, bands were compared separately against sitting rather than conclusively head-to-head. Choose 30 minutes if you can follow it; if 45-minute reminders get ignored, the longer interval you obey is more useful in practice.'
      },
      {
        q: 'Does standing up without walking count as a break?',
        a: 'It changes your posture, but metabolic gains are small. In pooled acute trials, standing-only breaks did not significantly lower glucose (SMD −0.08, 95% CI −0.48 to 0.32), whereas walking breaks did (SMD −0.33, 95% CI −0.48 to −0.17). When your reminder rings, walk a short loop rather than just rising from your chair.'
      },
      {
        q: 'What does WHO recommend for sitting break frequency?',
        a: 'The WHO 2020 guideline recommends limiting sedentary time and replacing it with physical activity of any intensity, but gives no exact minute interval. The guideline developers state that evidence on the frequency and duration of sedentary breaks was insufficient or low-certainty for setting specific numbers.'
      },
      {
        q: 'Is an hourly 3-minute micro-exercise break enough?',
        a: 'It has 12-week trial support as a workable routine. In a 2026 trial in Nanchang, China, office workers doing a 6-move 3-minute routine hourly on workdays had lower fasting glucose, 2-hour postprandial glucose, and HOMA-IR after 12 weeks (mean adherence 82%). That trial had no 20- or 30-minute comparison arm and bundled weekly motivational messages, so it supports feasibility and benefit versus doing nothing, not superiority over shorter intervals.'
      },
      {
        q: 'Can I use a Pomodoro timer instead of a separate stand-up reminder?',
        a: 'Yes, if you actually leave your chair during breaks. A 25/5 cycle puts you up roughly every 25 minutes, close to the 20–30-minute window. Longer focus cycles such as 50/10 or 90-minute blocks create 50- to 90-minute stretches of sitting; insert short walking breaks or reset reminders if you use them.'
      }
    ],
    zh: [
      {
        q: '久坐提醒设每 30 分钟好，还是每 45 分钟好？',
        a: '如果主要看餐后血糖证据，30 分钟更有把握。2026 年 Gale 的 meta 分析里，每 30 分钟打断一次与连续久坐相比血糖改善显著（SMD −0.30，95% CI −0.47 至 −0.14），45～60 分钟档未达显著（−0.20，95% CI −0.41 至 0.02）。但各档是分别跟久坐比，并未严格证明 30 分钟在所有场景都优于 45 分钟。能照做的话优先试 30 分钟；如果 30 分钟的提醒总被你点掉，改成你真正会起身执行的间隔更实际。'
      },
      {
        q: '响铃后只站起来不走动，算有效休息吗？',
        a: '从代谢指标看收益很弱。汇总急性试验显示，只站立不走动对血糖的改善不显著（SMD −0.08，95% CI −0.48 至 0.32），而步行休息有效（SMD −0.33，95% CI −0.48 至 −0.17）。站起来伸展一下姿势没坏处，但想让血糖受益，最好离开座位走几步。'
      },
      {
        q: 'WHO 对久坐起身间隔是怎么规定的？',
        a: 'WHO 2020 指南建议限制久坐时间、用任何强度的身体活动替代久坐，但没有规定具体分钟数。指南证据评审方明确解释：关于打断频次与时长的证据不足或确定性偏低，不足以制定具体数值。'
      },
      {
        q: '每小时活动 3 分钟的方案靠谱吗？',
        a: '有 12 周随机对照试验支持它可行且有益。2026 年南昌一项试验中，办公室员工在工作日每小时做一套 6 动作、共 3 分钟的微运动，12 周后空腹血糖、餐后 2 小时血糖和 HOMA-IR 均优于对照组，平均依从率 82%。不过该研究没有设置 20 或 30 分钟的对照间隔，而且干预里还包含每周激励短信和集中培训，因此它支持“值得照做”，不支持“每小时一定比半小时好”。'
      },
      {
        q: '可以直接用番茄钟代替久坐提醒吗？',
        a: '可以，前提是休息时间你真的离开座位。25/5 的番茄钟大约每 25 分钟起身一次，天然落在 20～30 分钟区间附近。但如果你用 50/10 或 90 分钟的大段专注，连续静坐时间就有 50～90 分钟，最好在中间加一次起身走动，或者单独设提醒。'
      }
    ]
  }
};
