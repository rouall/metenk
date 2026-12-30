const references = [
  {
    authors: 'Munaretto, G., Stragà, M., Mäntylä, T., Mioni, G., & Del Missier, F.',
    year: '2022',
    title: 'External Time Monitoring in Time-Based Prospective Memory: An Integrative Framework',
    venue: 'Cognitive Science, 46(12), e13216',
    url: 'https://doi.org/10.1111/cogs.13216',
    note: {
      en: 'An integrative framework showing that remembering to act at a future time or after an interval depends heavily on external time monitoring — checking or being cued by clocks and reminders — rather than an internal sense of elapsed time alone.',
      zh: '提出外部时间监控的整合框架：要在未来某个时刻或经过一段时间后采取行动，高度依赖外部时间监控（时钟、提醒线索），单靠大脑内部的“时间感”并不可靠。'
    }
  },
  {
    authors: 'Vortac, O. U., Edwards, M. B., & Manning, C. A.',
    year: '1995',
    title: 'Functions of External Cues in Prospective Memory',
    venue: 'Memory, 3(2), 201–219',
    url: 'https://doi.org/10.1080/09658219508258966',
    note: {
      en: 'Examines how external cues support prospective memory by prompting retrieval of an intention at the right moment, reducing the load of self-initiated retrieval.',
      zh: '研究外部线索在前瞻记忆中的作用：在正确时刻触发意图提取，减轻大脑主动回忆未来任务的压力。'
    }
  },
  {
    authors: 'McBride, D. M., Beckner, J. K., & Abney, D. H.',
    year: '2011',
    title: 'Effects of delay of prospective memory cues in an ongoing task on prospective memory task performance',
    venue: 'Memory & Cognition, 39(7), 1222–1231',
    url: 'https://doi.org/10.3758/s13421-011-0105-0',
    note: {
      en: 'Shows that delaying a prospective memory cue during an ongoing task changes and can degrade prospective memory performance — a signal that arrives after the moment of need does less work.',
      zh: '研究表明，在进行中的任务里延迟出现前瞻记忆线索会改变并可能损害任务执行表现——错过需要时刻的提醒，作用会打折扣。'
    }
  },
  {
    authors: 'Gollwitzer, P. M.',
    year: '1999',
    title: 'Implementation intentions: Strong effects of simple plans',
    venue: 'American Psychologist, 54(7), 493–503',
    url: 'https://doi.org/10.1037/0003-066x.54.7.493',
    note: {
      en: 'Classic review of implementation intentions (“if situation X occurs, then I will do Y”), which delegate control of an action to a specified cue instead of relying on in-the-moment willpower.',
      zh: '关于“执行意图”（如果情境 X 出现，我就做 Y）的经典综述：把行动的控制权交给预先指定的线索，而不是依赖当下的意志力。'
    }
  },
  {
    authors: 'Leroy, S.',
    year: '2009',
    title: 'Why is it so hard to do my work? The challenge of attention residue when switching between work tasks',
    venue: 'Organizational Behavior and Human Decision Processes, 109(2), 168–181',
    url: 'https://doi.org/10.1016/j.obhdp.2009.04.002',
    note: {
      en: 'Demonstrates attention residue: switching back and forth between unfinished tasks leaves part of your attention behind on the previous task and lowers performance.',
      zh: '提出并验证“注意力残留”：在未完成任务之间来回切换时，一部分注意力会留在上一个任务上，降低当前任务表现。'
    }
  },
  {
    authors: 'Chrome for Developers',
    year: '2026',
    title: 'Chrome Extensions: chrome.alarms API reference',
    venue: 'Official Chrome Extensions documentation (last updated December 4, 2026)',
    url: 'https://developer.chrome.com/docs/extensions/reference/api/alarms',
    note: {
      en: 'Official reference for background alarm scheduling in extensions: alarms deliver events to extension background code so timing does not depend on keeping a webpage open in front of you.',
      zh: 'Chrome 官方扩展文档：扩展通过后台 alarms API 调度定时事件，提醒触发不依赖你一直停留在某个网页前台。'
    }
  }
];

export default {
  slug: 'multiple-timers',
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
  readingMinutes: { en: 9, zh: 8 },
  category: { en: 'Timers & Productivity', zh: '计时与效率' },
  related: ['pomodoro-break', 'daily-reminders', 'prospective-memory'],
  product: 'clockmax',
  references,
  title: {
    en: 'How to Run Multiple Timers at Once',
    zh: '如何同时运行多个计时器？做饭、课堂、健身与并行任务实操指南'
  },
  description: {
    en: 'Need a pasta timer, an oven timer, and a break timer running at the same time? Here is how to run multiple timers at once in Chrome with clear labels, staggered starts, and distinct alerts — without mental time math.',
    zh: '锅里煮着面、烤箱在烤菜、还想卡个起身活动的时间，怎么同时运行多个计时器而不乱？这篇讲清多计时器的设置方法、命名与提醒策略、Chrome 实操步骤和容易踩的坑。'
  },
  keywords: {
    en: [
      'how to run multiple timers',
      'multiple timers at once',
      'multi timer chrome extension',
      'timer chrome extension',
      'multiple timers for classroom',
      'countdown timer with labels',
      'kitchen timer extension',
      'Clock Max multi timer'
    ],
    zh: [
      '如何同时运行多个计时器',
      '多计时器插件',
      '多个计时器同时计时',
      'chrome计时器插件',
      '电脑倒计时器',
      '课堂计时器',
      '厨房计时器软件',
      'Clock Max 多计时器'
    ]
  },
  summary: {
    en: [
      'Use countdown timers for relative intervals from now (“in 12 minutes”), alarms for fixed clock times (“at 3:00 PM”), and stopwatches for measuring elapsed time.',
      'Run parallel timers for external processes (oven, laundry, downloads), not to think about two mental tasks at once.',
      'Name every timer with the action you must take when it rings (“Pasta — drain”, not “Timer 2”), and start each one when its job actually begins.',
      'Keep active timers to two to five with clear purpose; let the browser trigger alerts in the background, and keep your computer awake.'
    ],
    zh: [
      '相对时长用倒计时器（“再过 12 分钟”），固定钟点用闹钟（“下午 3 点”），需要测量实际耗时用秒表。',
      '多个计时器适合同时盯“外部过程”（烤箱、洗衣机、下载进度），不适合让你同时思考两件脑力任务。',
      '每个计时器都用“响铃后要做的动作”命名（如“捞面”，而不是“计时器 2”），并在事情真正开始时分别启动。',
      '同时运行的计时器控制在 2～5 个以内、各司其职；让扩展在后台响铃，并保持电脑不进入睡眠。'
    ]
  },
  body: {
    en: `<p>It is 6:40 PM in the kitchen. The pasta needs another 11 minutes, the vegetables have 6 minutes left in the pan, and the oven bread should come out in 23. In a classroom it looks different: Group A has 4 minutes to finish their discussion, the next rotation starts in 12, and you promised to call time on the warm-up in 90 seconds.</p>
<p>Both situations have the same problem. None of these durations starts at the same moment, and none of them can be solved by “I will keep an eye on the time.” The moment you try to hold three countdowns in your head, you start doing mental subtraction instead of cooking, teaching, or resting.</p>
<p>You can solve this by running multiple timers at once — as long as each timer has a clear job, a clear label, and an alert you will actually respond to. Below is a practical guide to doing that in Chrome, including how to set it up in Clock Max and where browser timers have honest limits.</p>

<h2>First, know which tool you are actually reaching for</h2>
<p>Many timing mistakes happen because people use an alarm clock to do a timer's job, or a timer to measure elapsed time. Before opening an app, separate the three tools:</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Tool</th><th>What it answers</th><th>Good example</th><th>Poor example</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Countdown timer</strong></td><td>How long from now?</td><td>Boil eggs for 9 minutes</td><td>“I have to leave at 6:00 PM”</td></tr>
      <tr><td><strong>Alarm / clock reminder</strong></td><td>What clock time is it?</td><td>Meeting reminder at 3:00 PM</td><td>Setting 18:15 for pasta, then starting cooking 4 minutes late</td></tr>
      <tr><td><strong>Stopwatch</strong></td><td>How much time has passed?</td><td>Measure how long warm-up really took</td><td>Telling you to stop after 20 minutes by itself</td></tr>
    </tbody>
  </table>
</div>
<p>A countdown timer starts from <em>now</em>, so it stays tied to reality when you begin late. A wall-clock alarm rings at a fixed hour regardless of when you remembered to start the food. For anything that is already underway and needs a fixed duration — steeping tea, proofing dough, a classroom discussion — use a countdown timer. If you want to understand the difference between structured focus intervals and flexible timing, we cover that in <a href="/blog/pomodoro-guide.html">our practical Pomodoro guide</a>.</p>

<h2>Why external timers beat mental countdowns</h2>
<p>Psychologists call the ability to remember to do something at a future moment <em>prospective memory</em>. Time-based prospective memory — remembering to do something after 12 minutes — is harder than event-based cues because time has no natural shape. There is no door you walk through, no knock on the table. A 2022 integrative review of time-based prospective memory by Munaretto and colleagues emphasizes how much people rely on <strong>external time monitoring</strong> — clocks, calendars, and reminders — to bridge that gap <a href="#ref-1">[1]</a>.</p>
<p>External cues do two jobs. First, they reduce the mental effort of repeatedly checking yourself (“how long has it been?”). Research by Vortac, Edwards, and Manning on external cues found that cues help retrieve an intended action at the moment it is needed, instead of relying on self-initiated recall <a href="#ref-2">[2]</a>. Second, they must arrive on time: McBride, Beckner, and Abney showed that delaying a prospective memory cue during an ongoing task affects performance <a href="#ref-3">[3]</a>. A timer you discover five minutes after it silently finished has already failed at its main job.</p>
<p>There is also a decision cost. Gollwitzer's classic research on <em>implementation intentions</em> — plans in the form “when cue X happens, I will do Y” — shows that linking an action to a specific trigger works far better than vague resolve <a href="#ref-4">[4]</a>. That is why naming a timer “Drain pasta” works better than naming it “Timer 2”: the label pre-decides what you do when it rings. And because switching your attention back and forth leaves “attention residue” on your main task <a href="#ref-5">[5]</a>, you want to check <strong>one list of timers</strong>, not five browser tabs or three apps.</p>

<h2>Parallel processes are fine. Parallel thinking is not.</h2>
<p>Running multiple timers at once does not contradict single-task focus. They solve different problems.</p>
<ul>
  <li><strong>Parallel processes (good for multiple timers):</strong> the oven heats while rice boils and laundry finishes; a slide deck renders while a practice timer runs. These processes happen on their own. Timers watch them for you so you can work on one thing.</li>
  <li><strong>Parallel thinking (bad even with timers):</strong> trying to write a report, answer chat messages, and plan dinner at the same time. Three timers will not make your brain able to focus on three cognitive tasks simultaneously.</li>
</ul>
<p>A useful rule: give a timer to things that are happening <em>outside</em> your attention. Keep your own attention on one task — we explain why in <a href="/blog/multitasking-myth.html">why multitasking feels productive but isn't</a>.</p>

<h2>How to run multiple timers at once with Clock Max</h2>
<p>We built <strong>Clock Max</strong> with a dedicated Timer tab because switching between separate timer websites is exactly the kind of friction timers are supposed to remove. Clock Max is a free Chrome extension: it runs locally, needs no account, and works offline.</p>
<figure class="article-figure">
  <img src="/resource/preview-five.webp" alt="Clock Max Timer view showing Single Timer with a progress ring next to Multiple Timer with a list of labeled countdown timers" width="1024" height="640" loading="lazy" decoding="async">
  <figcaption>Clock Max Timer view: a single timer with its progress ring on the left, and Multiple Timer mode with a list of labeled timers on the right.</figcaption>
</figure>
<p>Here is the workflow, from installation to running your first set:</p>
<ol>
  <li><strong>Add Clock Max to Chrome.</strong> Open the <a href="https://chromewebstore.google.com/detail/amicbegakinicbbbjaocchcnphchogmk" target="_blank" rel="noopener noreferrer">Clock Max page on the Chrome Web Store</a> and click <strong>Add to Chrome</strong>. After installation, click the Clock Max icon in the browser toolbar.</li>
  <li><strong>Open the Timer tab.</strong> At the bottom of the popup you will see four tabs: <strong>Alarm</strong>, <strong>World Clock</strong>, <strong>Stopwatch</strong>, and <strong>Timer</strong>. Choose <strong>Timer</strong> — it is separate from Alarm, so countdowns will not clutter your morning wake-up alarms.</li>
  <li><strong>Use Multiple Timer view to create your set.</strong> The Timer section supports single timers and a multiple-timer list. In Multiple Timer view, each timer appears as a row with its duration, a label underneath, and its own play button on the right. Use the <strong>+</strong> button to add a new timer, or start from one of the quick preset buttons (such as 5, 10, or 30 minutes) and adjust from there.</li>
  <li><strong>Label each timer with the action, not a number.</strong> Replace default names like <code>New Timer</code> with specific labels: <code>Pasta</code>, <code>Vegetables</code>, <code>Oven</code> — or better, include the action: <code>Pasta — drain</code>, <code>Tea — remove leaves</code>. Custom labels for each timer are supported, and when three timers ring in the same afternoon, the label is the difference between acting immediately and guessing.</li>
  <li><strong>Start each timer when its real process begins.</strong> Tap the play control on each timer row as its task starts. You do not need to start them all together. If rice goes on at 6:05 and vegetables go into the pan at 6:22, start the rice timer at 6:05 and the vegetable timer at 6:22 — no mental offset math needed. A visual progress ring and remaining-time display let you glance at the list without opening another app.</li>
  <li><strong>Set notifications so you hear and see the right alert.</strong> Clock Max lets you choose notification sounds and volume, choose between popup or tab notifications, configure ring duration, and snooze alerts. Give timers that guard heat or safety a clear sound, and a gentler sound to soft breaks. In Chrome's background extension system, alerts are scheduled through the browser's alarms infrastructure so they are not tied to keeping one timer webpage open in front of you <a href="#ref-6">[6]</a>.</li>
  <li><strong>Reset or clean up finished timers.</strong> Once a dish is served or a round is over, stop and clear timers you no longer need. Reusing a clearly labeled list next time is faster than creating a brand-new set from scratch.</li>
</ol>
<p>You can read more about Clock Max's schedules and local storage on the <a href="/clockmax.html">Clock Max product page</a>.</p>

<h2>Four setups you can copy today</h2>
<h3>1. Cooking three things on one stove and oven</h3>
<p>Create three timers labeled by action: <code>Pasta 11m</code>, <code>Pan 6m</code>, <code>Oven 23m</code>. Start each only when its food goes in. Give the oven timer a sound you can hear over kitchen noise. Stagger the end times by at least a minute where the recipe allows, so you are not asked to drain pasta, flip vegetables, and take out a hot tray in the exact same second.</p>
<p><strong>Safety note:</strong> timers remind you; they do not supervise heat. Never leave a stove or oven unattended just because a timer is running.</p>

<h3>2. Classroom groups, workshops, and exams</h3>
<p>Teachers often need overlapping clocks: a 10-minute group task, a 2-minute warning before cleanup, and a 15-minute quiz window. Set a timer for each activity with labels your students understand (<code>Group work</code>, <code>Clean up</code>, <code>Quiz</code>). Keep the timer list visible or pair it with a clear sound cue, and tell students what a warning tone versus a final tone means before starting. Because Clock Max runs in Chrome on a laptop connected to a classroom projector, you do not need to install a separate desktop classroom app.</p>

<h3>3. Workout intervals and rest periods</h3>
<p>For strength training, set rest timers such as <code>Rest A 90s</code> and <code>Rest B 3m</code> so you do not drift from a 90-second rest into a four-minute phone scroll. For circuits, use short countdowns for work and recovery blocks and start each with one tap. For precision sports timing or officiating, use a dedicated sports timer; browser timers are best for training structure and rest discipline.</p>

<h3>4. Desk work with background processes</h3>
<p>Keep your main work in one focus block, and give external processes their own timers: <code>Export render</code> (12 minutes), <code>Laundry switch</code> (38 minutes), <code>Stand up</code> (50 minutes). Notice the difference: you are not trying to think about laundry while writing — the timer thinks about time <em>for</em> you, and only interrupts when there is a real action to take. For a daily routine of water, posture, and medication reminders at fixed times, see <a href="/blog/daily-reminders.html">how to handle daily reminders without relying on memory</a>.</p>

<h2>Honest limits: five things that can trip up browser timers</h2>
<ol>
  <li><strong>Sleep and shutdown stop timers.</strong> No timer running on a computer can ring while the computer is powered off or fully asleep. Before relying on a long timer, make sure your laptop lid and power settings will not put the machine to sleep mid-countdown. For waking up in the morning, use a dedicated bedside or phone alarm as your primary device.</li>
  <li><strong>System Do Not Disturb can hide alerts.</strong> Windows Focus, macOS Focus, or browser notification permission settings can suppress notification banners or sounds. If a timer seemed silent, check that Chrome has permission to send notifications and that your system's Focus or Do Not Disturb mode allows them.</li>
  <li><strong>Too many ringing timers become noise.</strong> Software lets you create many timers, but your attention has a limit. In practice, two to five active countdowns is a comfortable working set for most people. More than that, and you start ignoring the sound — which defeats the cue itself.</li>
  <li><strong>A label like “Timer 2” is not an instruction.</strong> Ten seconds after a bell rings, you should know the next physical step without re-reading notes. Write the verb: drain, flip, switch, stretch, submit.</li>
  <li><strong>Medication and medical timing need a backup.</strong> A browser timer can help remind you during the day, but it is not a medical device and cannot replace a clinician's instructions or a dedicated alarm you rely on overnight. Also make sure you know the snooze settings of any tool you use for time-sensitive reminders — for a broader system, read about <a href="/blog/prospective-memory.html">prospective memory and external reminders</a>.</li>
</ol>

<h2>A simple starting template</h2>
<p>If you only try one thing today, try this three-timer template the next time you cook or run a workshop:</p>
<ul>
  <li><strong>Main timer</strong> — the total duration of the main task (for example, 20 minutes).</li>
  <li><strong>Prep timer</strong> — the shorter process happening alongside it (for example, 8 minutes).</li>
  <li><strong>Check timer</strong> — an early look before the deadline (for example, at 15 minutes of a 20-minute task), so you can adjust instead of discovering a problem when time is up.</li>
</ul>
<p>Give each an action label, start each when its process starts, and let the timers do the remembering. If you want an overview of how Clock Max pairs timers with alarms and to-dos, visit <a href="/clockmax.html">Clock Max on metenk.com</a>.</p>`,

    zh: `<p>晚上 6 点 40 分，厨房里正忙得不可开交：锅里的面还要煮 11 分钟，平底锅里的青菜还剩 6 分钟，烤箱里的面包 23 分钟后出炉。换到课堂上也是一样：A 组讨论还剩 4 分钟，再过 12 分钟要轮换下一组，而 90 秒后的热身环节需要叫停。</p>
<p>这两件事的共同点是：它们的起始时刻不一样、结束时刻也不一样，靠“我盯着点时间”根本盯不住。只要你在脑子里同时装下三个倒计时，你就不再专心做饭或上课了，而是在不停做心算。</p>
<p>解决办法就是同时运行多个计时器——前提是每个计时器都有明确的任务、清楚的标签，以及响了以后你真会处理的提醒。下面这篇讲清楚：怎么在 Chrome 里用 Clock Max 设置多计时器，怎么用心理学研究里的方法减少漏接提醒，以及浏览器计时器有哪些必须知道的边界。</p>

<h2>第一步：先分清倒计时器、闹钟和秒表</h2>
<p>很多人计时出错，不是工具不好用，而是拿闹钟干了倒计时器的活。动手设置之前，先把三种工具分清楚：</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>工具</th><th>回答的问题</th><th>适合的场景</th><th>容易踩坑的用法</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>倒计时器</strong></td><td>从现在起还有多久？</td><td>鸡蛋煮 9 分钟</td><td>想“下午 6 点必须出门”却开了倒计时</td></tr>
      <tr><td><strong>闹钟 / 定时提醒</strong></td><td>到几点几分了？</td><td>下午 3 点开会提醒</td><td>设 18:15 煮面，结果晚了 4 分钟才下锅</td></tr>
      <tr><td><strong>秒表</strong></td><td>实际已经过了多久？</td><td>记录热身实际花了多久</td><td>指望它自己到 20 分钟响铃</td></tr>
    </tbody>
  </table>
</div>
<p>倒计时器从“现在”往后推，晚开始 3 分钟就晚响 3 分钟，始终跟着现实走。固定闹钟则只认钟点，不会因为你晚下锅而顺延。泡茶、发面、课堂讨论这类“事情一旦开始就持续固定时长”的过程，用倒计时器最准确。至于工作专注本身的节奏怎么定，可以看看我们的<a href="/zh/blog/pomodoro-guide.html">番茄工作法实操指南</a>。</p>

<h2>为什么外部计时比“脑子记着时间”靠谱</h2>
<p>心理学把“记得在未来某个时刻做一件事”叫<strong>前瞻记忆</strong>。其中，时间触发的前瞻记忆（“过 12 分钟后要关火”）比事件触发更难，因为流逝的时间本身没有形状——它不像推开一扇门那样有明显的提示。Munaretto 等人 2022 年发表的整合框架指出，人们完成这类时间任务，高度依赖<strong>外部时间监控</strong>——也就是时钟、日历和提醒工具，而不是单靠身体内部的时间感 <a href="#ref-1">[1]</a>。</p>
<p>外部线索帮我们省掉两件事。第一，省掉反复自我追问（“现在过去几分钟了？”）的脑力消耗。Vortac、Edwards 和 Manning 的研究表明，外部线索能在需要行动的时刻帮助提取意图，减轻主动回忆的压力 <a href="#ref-2">[2]</a>。第二，线索必须准时到达。McBride、Beckner 和 Abney 的研究发现，在进行中的任务里延迟出现提醒线索会影响任务表现 <a href="#ref-3">[3]</a>——计时器如果早早响完你没听见，等你发现时面已经坨了，它就没尽到责任。</p>
<p>还有一个更实际的问题：响了之后做什么。Gollwitzer 关于<strong>执行意图</strong>（“如果 X 情境出现，我就做 Y”）的经典研究表明，把行动绑定到一个具体信号上，远比笼统地下决心有效 <a href="#ref-4">[4]</a>。这就是为什么把计时器命名成“捞面”比命名成“计时器 2”有用得多——标签替你提前做好了决定。同时，Leroy 的研究提醒我们，频繁在不同任务之间切换会产生“注意力残留” <a href="#ref-5">[5]</a>：看时间也尽量集中在同一个列表里看，而不是在五个网页标签之间来回点。</p>

<h2>并行“过程”没问题，并行“思考”才内耗</h2>
<p>同时运行多个计时器，和“一次只做一件事”并不冲突，因为它们解决的问题不同。</p>
<ul>
  <li><strong>适合多计时器的：外部过程并行。</strong>烤箱在烤鸡、锅在煮粥、洗衣机在脱水；电脑在导出视频、你在收拾桌面。这些过程自己往前走，计时器替你盯着，好让你的注意力放在眼前一件事上。</li>
  <li><strong>不适合多计时器的：脑力任务并行。</strong>一边写方案、一边回消息、一边做计划——开再多计时器，也不能让大脑同时深度处理三件脑力任务。</li>
</ul>
<p>记住一个原则：把时间流逝交给计时器，把当前这件事留给自己。关于为什么“同时做几件事”的错觉很骗人也容易累，可以读读<a href="/zh/blog/multitasking-myth.html">多任务处理的误区</a>。</p>

<h2>在 Chrome 里用 Clock Max 同时运行多个计时器</h2>
<p>我们做 <strong>Clock Max</strong> 的时候专门做了一个独立的 <strong>Timer</strong> 标签页，就是为了解决“切来切去开好几个网页计时器”的麻烦。Clock Max 是免费的 Chrome 扩展，不需要注册账号，数据存在本地，断网也能用。</p>
<figure class="article-figure">
  <img src="/resource/preview-five.webp" alt="Clock Max 计时器界面：左侧为带进度圆环的单计时器，右侧为多个带标签计时器的列表" width="1024" height="640" loading="lazy" decoding="async">
  <figcaption>Clock Max 的 Timer 界面：左侧是单计时器圆环视图，右侧是 Multiple Timer 多计时器列表，每个计时器有独立标签与启动按钮。</figcaption>
</figure>
<p>下面按真实界面一步一步说怎么设置：</p>
<ol>
  <li><strong>安装并打开 Clock Max。</strong>打开 <a href="https://chromewebstore.google.com/detail/amicbegakinicbbbjaocchcnphchogmk" target="_blank" rel="noopener noreferrer">Chrome 应用商店的 Clock Max 页面</a>，点击「添加至 Chrome」。安装完成后，点击浏览器工具栏上的 Clock Max 图标。</li>
  <li><strong>点底部导航里的 Timer（计时器）。</strong>底部一排有四个标签：Alarm（闹钟）、World Clock（世界时钟）、Stopwatch（秒表）和 Timer。点 <strong>Timer</strong>——它和你的起床闹钟分开存放，临时计时的列表不会把早上的闹钟弄乱。</li>
  <li><strong>在多计时器视图里创建这一组计时器。</strong>Timer 里可以切单个计时器，也可以用多计时器列表。多计时器列表里，每一行显示剩余时间、下方的计时器名称，右边是这一行自己的播放按钮。点右下角的 <strong>+</strong> 新增计时器，也可以用快捷预设按钮（比如 5 分钟、10 分钟、30 分钟）先建好再微调。</li>
  <li><strong>把默认名字改成“响铃后要做的事”。</strong>别留着系统默认的 <code>New Timer</code>、<code>New Timer 2</code>，改成具体的标签：比如 <code>煮面</code>、<code>青菜</code>、<code>烤箱</code>，更进一步直接写动作——<code>面好·捞出</code>、<code>茶好·取出茶包</code>。每个计时器都支持自定义标签。一下午同时响三次的时候，看一眼标签就知道该往哪走。</li>
  <li><strong>每件事什么时候开始，就什么时候点启动。</strong>每一行右侧都有独立的播放按钮，不需要整组一起开。6:05 把米下锅，就 6:05 启动米饭计时器；6:22 青菜进锅，再启动青菜计时器——不用自己算“晚几分钟该设多少”，圆环进度和剩余时间一眼就能看清。</li>
  <li><strong>把提醒方式调到“听得见、分得清”。</strong>Clock Max 支持选择提示音和音量、选择弹窗提醒或标签页提醒、设置响铃时长和稍后提醒（贪睡）。守灶台、守高温的任务用清楚醒目的铃声，普通休息提醒用轻一点的声音。在 Chrome 的扩展机制里，计时提醒通过浏览器后台的 alarms 调度触发，不需要你一直把计时器页面停在最前面 <a href="#ref-6">[6]</a>。</li>
  <li><strong>用完的计时器及时停掉。</strong>菜端上桌、这一轮结束后，把不需要的计时器停掉或清掉。下次再用时，一排标好名字、改好时间的计时器就是你的固定模板，不用重新搭一遍。</li>
</ol>
<p>想了解更多关于提醒周期和本地存储的细节，可以查看 <a href="/zh/clockmax.html">Clock Max 产品介绍页</a>。</p>

<h2>四套可以直接照搬的实战配置</h2>
<h3>1. 一灶一炉同时做三道菜</h3>
<p>建三个按动作命名的计时器：<code>面条 11 分钟</code>、<code>炒菜 6 分钟</code>、<code>烤箱 23 分钟</code>，哪样东西下锅就启动哪一个。给烤箱设一个盖得过抽油烟机声音的铃声。只要菜谱允许，尽量让结束时间错开一两分钟——别安排自己在同一秒里一边捞面、一边颠勺、一边端滚烫烤盘。</p>
<p><strong>安全提醒：</strong>计时器负责提醒，不负责看管火候。绝对不能因为有了计时器就长时间离开正在开火的厨房。</p>

<h3>2. 课堂分组讨论、工作坊与限时练习</h3>
<p>老师上课时经常需要几套时间同时跑：小组讨论 10 分钟、收拾教具前 2 分钟提醒、随堂测验 15 分钟。给每项活动建一个标签学生看得懂的计时器（如 <code>小组讨论</code>、<code>收拾整理</code>、<code>限时测验</code>），配合响亮清晰的提示音。开始前先跟学生约好：提示音是“准备收尾”还是“时间到”。因为 Clock Max 直接跑在 Chrome 里，接上投影的笔记本打开就能用，不用额外装课堂软件。</p>

<h3>3. 健身组间休息与循环训练</h3>
<p>做力量训练时，最怕“休息 90 秒”刷手机刷成 4 分钟。设两个标签计时器：<code>休息 A 90 秒</code>、<code>休息 B 3 分钟</code>，组间一键重启。做循环训练时，给动作和恢复分别设定倒计时，到点响铃就切换。如果是正式比赛裁判或需要严格计时认证的场景，请用专业运动计时设备；浏览器计时器最适合日常训练的节奏管理。</p>

<h3>4. 办公桌上的“后台时间管家”</h3>
<p>自己的主任务保持在一个专注块里，把外部过程交给单独的计时器：<code>视频导出</code>（12 分钟）、<code>洗衣服晾晒</code>（38 分钟）、<code>起身活动</code>（50 分钟）。注意其中的区别：你不是要边写东西边惦记洗衣机，而是让计时器替你惦记时间，只在真有事情要做时才打断你。如果是每天固定时间的喝水、久坐和吃药提醒，可以接着读<a href="/zh/blog/daily-reminders.html">怎么把日常小事交给定时提醒</a>。</p>

<h2>诚实边界：浏览器计时器这五个坑要知道</h2>
<ol>
  <li><strong>电脑睡眠或关机，计时器就不会响。</strong>任何装在电脑上的计时软件，都没法在电脑关机或深度睡眠时发出声音。跑长计时器之前，确认电源设置不会在倒计时中途让电脑睡过去。早上起床这种不能出错的场景，请以床头的实体闹钟或手机闹钟为主。</li>
  <li><strong>系统“专注模式 / 免打扰”可能拦住提醒。</strong>Windows 专注助手、macOS 专注模式，或者 Chrome 的通知权限设置，都可能把通知横幅或声音拦住。如果感觉计时器“没响”，先检查 Chrome 是否允许发通知，以及系统免打扰是否开启。</li>
  <li><strong>同时响的计时器太多，等于都没响。</strong>软件允许你建很多计时器，但人的注意力有上限。实际使用中，2～5 个正在跑的倒计时通常是大多数人不乱的上限。再多的结果就是听到铃声直接划掉，提醒也就失效了。</li>
  <li><strong>“计时器 2”这样的标签不是指令。</strong>铃声响起 10 秒后，你应该不看笔记也知道下一步动作。标签里带上动词：捞出、翻面、切换、拉伸、提交。</li>
  <li><strong>吃药和医疗计时必须留备份。</strong>浏览器计时器可以在白天帮你搭把手，但它不是医疗器械，不能替代医生或药师交代的用药安排，也不建议单独承担深夜全靠它的关键提醒。对容易忘事的人来说，也可以看看我们写的<a href="/zh/blog/prospective-memory.html">前瞻记忆与外部提醒</a>。</li>
</ol>

<h2>今天就试的三计时器小模板</h2>
<p>如果今天只想试一次，下次做饭或者开会带活动时用这三件套就够了：</p>
<ul>
  <li><strong>主计时器</strong>——整件事的总时长（比如 20 分钟）。</li>
  <li><strong>子任务计时器</strong>——同步进行的较短环节（比如 8 分钟）。</li>
  <li><strong>提前检查计时器</strong>——在截止前留一点余量看一眼（比如 20 分钟的任务设在第 15 分钟看一眼），来得及调整，而不是等时间到了才发现出问题。</li>
</ul>
<p>给每一个写好动作标签，事情开始时各自点启动，剩下的交给计时器去记。想看看 Clock Max 怎么把计时器、闹钟和待办放在一起，可以访问 <a href="/zh/clockmax.html">metenk.com 上的 Clock Max 页面</a>。</p>`
  },
  faq: {
    en: [
      {
        q: 'Can I run multiple countdown timers at the same time in Chrome?',
        a: 'Yes. An extension with a multi-timer list such as Clock Max lets you create several timers, label each one, and start them independently so they run simultaneously in the background.'
      },
      {
        q: 'Do I need to keep the timer tab open for the timers to work?',
        a: 'You do not need to stare at a timer webpage. Browser extensions schedule background alerts through Chrome’s alarms API. However, your computer must stay awake and not shut down for alerts to sound.'
      },
      {
        q: 'How many timers should I run at once?',
        a: 'For most people, two to five active timers is a practical limit. Beyond that, overlapping sounds create alert fatigue and you are more likely to ignore a timer that matters.'
      },
      {
        q: 'Should I use multiple timers for multitasking?',
        a: 'Use multiple timers to track separate external processes (like cooking, laundry, or downloads), not to do several demanding mental tasks at the same time. For focused mental work, still work on one main task at a time.'
      },
      {
        q: 'Why do labels and sound choices matter so much?',
        a: 'A generic label like “Timer 2” forces you to figure out what finished after the bell rings. Labeling by action (“Drain pasta”) and using distinguishable sounds lets you act immediately, which is what implementation-intention research supports.'
      }
    ],
    zh: [
      {
        q: 'Chrome 里可以同时运行多个倒计时器吗？',
        a: '可以。像 Clock Max 这样带多计时器列表的扩展，允许你创建多个计时器、分别命名，并各自独立点启动，让它们同时在后台运行。'
      },
      {
        q: '计时器运行时，必须一直停留在计时器页面吗？',
        a: '不需要一直把计时网页放在前台。浏览器扩展通过 Chrome 后台 alarms 调度来触发提醒。但电脑必须保持开机且不能进入睡眠，计时器才能在设定时刻响起。'
      },
      {
        q: '同时开几个计时器最合适？',
        a: '对大多数人来说，2～5 个正在运行的计时器是比较实用的范围。再多的话，重叠铃声很容易造成提醒疲劳，真正重要的提醒也容易被忽略。'
      },
      {
        q: '多计时器适合用来做“多任务并行”吗？',
        a: '适合盯多个并行的外部过程（做饭、洗衣、文件导出），不适合逼自己同时思考多份脑力任务。需要动脑的主工作，还是一次专注做一件效果最好。'
      },
      {
        q: '为什么计时器标签和铃声设置很重要？',
        a: '“计时器 2”这种标签响了你还得反应一下它代表什么。改成动作标签（如“捞出面条”）并让关键任务有更清楚的提示音，能让你一听一看就知道下一步做什么，减少漏处理。'
      }
    ]
  }
};
