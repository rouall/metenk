const references = [
  {
    authors: 'Pielot, M., Church, K., & de Oliveira, R.',
    year: '2014',
    title: 'An in-situ study of mobile phone notifications',
    venue: 'Proceedings of MobileHCI ’14, pp. 233–242',
    url: 'https://doi.org/10.1145/2628363.2628364',
    note: {
      en: 'One-week field study with 15 mobile-phone users: an average of 63.5 notifications per day, mostly from messengers and email; most notifications were viewed within minutes whether or not the phone was on silent.',
      zh: '对 15 位手机用户进行的为期一周实地研究：平均每天 63.5 条通知，多数来自聊天软件与邮件；无论手机是否静音，大多数通知在几分钟内就会被查看。'
    }
  },
  {
    authors: 'Leroy, S.',
    year: '2009',
    title: 'Why is it so hard to do my work? The challenge of attention residue when switching between work tasks',
    venue: 'Organizational Behavior and Human Decision Processes, 109(2), 168–181',
    url: 'https://doi.org/10.1016/j.obhdp.2009.04.002',
    note: {
      en: 'Introduces “attention residue”: when people switch away from a task, part of their attention stays on the previous task and can hurt performance on the next one.',
      zh: '提出“注意力残留”概念：人从一项任务切换到另一项时，一部分注意力仍停留在前一项任务上，进而影响下一项任务的表现。'
    }
  },
  {
    authors: 'Stothart, C., Mitchum, A., & Yehnert, C.',
    year: '2015',
    title: 'The attentional cost of receiving a cell phone notification',
    venue: 'Journal of Experimental Psychology: Human Perception and Performance, 41(4), 893–897',
    url: 'https://doi.org/10.1037/xhp0000100',
    note: {
      en: 'Participants were told to ignore incoming phone notifications; even so, simply receiving a notification slowed their performance on an attention-demanding task.',
      zh: '实验要求参与者忽略收到的手机通知；但仅仅“收到通知”本身，就降低了他们在注意力任务中的表现。'
    }
  },
  {
    authors: 'Kushlev, K., Proulx, J., & Dunn, E. W.',
    year: '2016',
    title: '“Silence Your Phones”: Smartphone Notifications Increase Inattention and Hyperactivity Symptoms',
    venue: 'Proceedings of CHI ’16, pp. 1011–1020',
    url: 'https://doi.org/10.1145/2858036.2858359',
    note: {
      en: 'A week-long experiment comparing the same participants with phone notifications on vs. off: with notifications on, they reported more inattention and hyperactivity symptoms.',
      zh: '为期一周的对照实验：同一批参与者在开着手机通知的一周里，报告的注意力不集中与多动症状多于关掉通知时。'
    }
  },
  {
    authors: 'Mark, G., Gudith, D., & Klocke, U.',
    year: '2008',
    title: 'The Cost of Interrupted Work: More Speed and Stress',
    venue: 'Proceedings of CHI ’08, pp. 107–110',
    url: 'https://doi.org/10.1145/1357054.1357072',
    note: {
      en: 'Interrupted participants worked faster to catch up, but reported higher stress, frustration, time pressure, and effort.',
      zh: '被打断的参与者靠加快速度来弥补时间，但报告了更高的压力、挫败感、时间紧迫感与付出。'
    }
  },
  {
    authors: 'Mark, G., Iqbal, S. T., Czerwinski, M., Johns, P., & Sano, A.',
    year: '2016',
    title: 'Email Duration, Batching and Self-interruption: Patterns of Email Use on Productivity and Stress',
    venue: 'Proceedings of CHI ’16, pp. 1717–1728',
    url: 'https://doi.org/10.1145/2858036.2858262',
    note: {
      en: '40 information workers tracked for 12 workdays: batching email was associated with higher rated productivity, but the authors found no evidence that batching lowered stress.',
      zh: '对 40 位信息工作者跟踪 12 个工作日：批量处理邮件与更高的自评生产力相关，但作者没有发现批量处理能降低压力的证据。'
    }
  }
];

export default {
  slug: 'real-time-reminders',
  datePublished: '2026-12-27',
  dateModified: '2027-01-01',
  readingMinutes: { en: 6, zh: 5 },
  category: { en: 'Focus & Attention', zh: '专注与注意力' },
  related: ['phone-distraction', 'prospective-memory', 'daily-reminders'],
  product: 'gmailbell',
  references,
  title: {
    en: "So You Don't Have to Look: The Smart Way to Use Real-Time Reminders",
    zh: '省得你一次次去看：实时提醒的聪明用法'
  },
  description: {
    en: 'Checking your inbox “just in case” looks like two seconds, but each look costs attention. Swap “I’ll go check” for “it will tell me” — what deserves an alert, what to mute, and how to set up real-time reminders that help instead of interrupt.',
    zh: '“去看一眼有没有新邮件”看着只花两秒，其实每次都在切碎注意力。把“我去查”换成“它来告诉我”：什么值得被提醒、什么该关掉，以及怎样把实时提醒设成帮手而不是干扰。'
  },
  keywords: {
    en: ['real-time reminders', 'new mail alerts', 'stop checking email', 'Gmail notifications', 'attention cost', 'do not disturb', 'email batching', 'GmailBell'],
    zh: ['实时提醒', '新邮件提醒', '不用打开 Gmail', '反复刷新', '检查邮箱', '注意力成本', '免打扰', '批量处理邮件', 'GmailBell']
  },
  summary: {
    en: [
      'If you have to keep checking something, the setup is working against you: every look reloads your attention.',
      'Swap “I’ll go check” for “it will tell me”: you stop carrying the question around and hear about it when it matters.',
      'Research backs the cost: switching leaves attention residue, a notification you do not even open slows the task at hand, and interrupted workers speed up but report more stress.',
      'Make reminders useful through settings: keep only the few things worth interrupting for (new mail, appointments, focus timers), add do-not-disturb, and handle the rest in batches.'
    ],
    zh: [
      '需要你不停去“看一眼”的消息，本身就设计得不对：每查一次，注意力都要重新加载。',
      '把“我去查”换成“它来告诉我”：平时不用惦记，该知道的时候自然会知道。',
      '研究显示：切换任务会留下注意力残留；哪怕只是收到通知、没点开，当下任务也会变慢；被打断的人靠加速补救，压力却更高。',
      '提醒要好用，关键在设置：只留最值得被打断的几类（新邮件、日程、专注计时），配上免打扰，其他消息集中处理。'
    ]
  },
  body: {
    en: `<p>You’re in the middle of writing something when a thought arrives: is there any new mail? You switch to the Gmail tab, refresh, nothing there. You go back to the document and find the sentence you were holding. Two minutes later, the thought arrives again.</p>
<p>Each “quick look” takes a few seconds, but over a day it cuts your attention into a great many pieces. The deeper problem is the arrangement itself: when the only way to know something is to go and check, remembering to check becomes part of your work. The better arrangement is the opposite — <strong>let what matters tell you.</strong></p>
<h2>“Any new mail?” — how many times a day do you ask?</h2>
<p>This is not a willpower problem. A 2014 field study of 15 mobile-phone users over one week logged an average of <strong>63.5 notifications per day</strong>, mostly from messengers and email — and most notifications were viewed within minutes, whether the phone was on silent or not<sup class="cite"><a href="#ref-1">[1]</a></sup>. Checking often is already the habit.</p>
<p>Think of it this way: if important information only arrives when you go and ask for it, you have to keep asking — the same wasteful “polling” that software engineers try to avoid. Real-time alerts flip the direction: you do not check; it speaks when there is something to say.</p>
<h2>A quick look is not cheap</h2>
<p>Every switch from the task at hand to the inbox and back has a cost. Psychologist Sophie Leroy calls the attention that stays stuck on a previous task after switching <strong>attention residue</strong>: part of your mind is still on the last task, and performance on the next one suffers<sup class="cite"><a href="#ref-2">[2]</a></sup>. You think you just “took a quick look”; really you are holding two tasks in your head at once.</p>
<p>The notification itself has a cost too. In one experiment, participants were explicitly told to ignore incoming phone notifications — yet simply receiving one slowed their performance on an attention-demanding task<sup class="cite"><a href="#ref-3">[3]</a></sup>. A week-long experiment found that participants reported more inattention and hyperactivity symptoms during the week their phone notifications were on, compared with the week they were off<sup class="cite"><a href="#ref-4">[4]</a></sup>.</p>
<p>After a real interruption, people can of course compensate: Gloria Mark’s team found that interrupted workers sped up to catch up, but at the price of higher stress, frustration, time pressure, and effort<sup class="cite"><a href="#ref-5">[5]</a></sup>. So “checking again” looks like cheap reassurance; in truth it is a steady trickle of small payments.</p>
<h2>Swap “I’ll check” for “it will tell me”</h2>
<p>The point of a real-time alert is not to push more information at you — it is to do the checking on your behalf. Three differences:</p>
<ul>
<li><strong>The checking disappears.</strong> You no longer keep “is there new mail?” open in your head, because something will tell you. Your attention stays on the work.</li>
<li><strong>It arrives in time.</strong> New mail, a due reminder — you know the moment it happens, instead of whenever you next remember to look, which can be an hour later.</li>
<li><strong>You stay in control.</strong> What deserves an alert, how it alerts (badge, sound, popup), and when it keeps quiet (do-not-disturb) are your rules. The system is not pouring everything onto you; you decide which few things may knock.</li>
</ul>
<p>In one line: a good reminder <strong>appears only when it should</strong>. Polling is you asking all the time; an alert is it speaking only when there is something to say.</p>
<h2>Set reminders up as an assistant, not a second boss</h2>
<p>Reminders can go sour. If every app can call you at any moment, you drift right back to watching the screen. Four rules keep them helpful:</p>
<ol>
<li><strong>Only let things worth interrupting you do the interrupting.</strong> New mail, appointments and alarms, focus timers — things where not knowing costs you. Turn off the rest of the app notifications. Few and accurate is what works.</li>
<li><strong>Give reminders switches.</strong> Do-not-disturb hours, a sound toggle, category filters: you decide when they may speak. Focus time should not be interrupted; catch up on messages during breaks.</li>
<li><strong>A reminder is for knowing, not for handling things right now.</strong> Knowing there is new mail is not the same as replying immediately. Handle replies in one block of time. Mark’s team tracked 40 information workers over 12 workdays and found that batching email was associated with higher rated productivity — though the study found no evidence that batching lowered stress, so do not treat it as a stress cure<sup class="cite"><a href="#ref-6">[6]</a></sup>.</li>
<li><strong>Clean up once a week.</strong> Which alert actually helped you last week? Which was just noise? Turn off the noise.</li>
</ol>
<h2>Take Gmail as an example: know without opening</h2>
<p>The most common “checking again” is email. Many of us keep a Gmail tab open and switch to it every so often to refresh, afraid of missing something.</p>
<p>That is the situation <a href="/gmailbell.html">GmailBell</a> was built for: a free browser extension that checks Gmail locally for new mail and tells you through an unread badge, a recent-unread list, and sound alerts. You can close the Gmail tab and get on with your work — new mail will come and tell you.</p>
<p>It also respects “don’t bother me”: the sound can be turned off, there are do-not-disturb hours and category filters, and an option to ignore old unread mail. Privacy is straightforward: detection runs locally, no password is needed, email content is never uploaded, and cookie values are not read. It is available for Chrome, Edge, and Firefox.</p>
<p>If you want the full comparison of Gmail’s built-in notifications, a desktop mail client, forwarding, and a local extension, see <a href="/blog/gmail-real-time-notifications.html">How to get real-time Gmail notifications without keeping Gmail open</a>. If notifications are already set up but nothing appears, <a href="/blog/gmail-notifications-not-showing.html">Gmail desktop notifications not showing</a> walks through the five layers in order.</p>
<h2>Three small things you can do today</h2>
<ol>
<li><strong>Clean up notifications.</strong> Open your phone and desktop notification settings: keep only people reaching you, appointments, and mail alerts — turn the rest off.</li>
<li><strong>Put an alert on your mail.</strong> Use a tool like GmailBell, set it up, then close the Gmail tab.</li>
<li><strong>Schedule do-not-disturb.</strong> Focus blocks (like <a href="/blog/pomodoro-guide.html">a 25-minute Pomodoro round</a>) stay uninterrupted; look at messages during breaks. As we put it in <a href="/blog/prospective-memory.html">You don’t have a bad memory</a>: hand “remembering” to a reminder, not to your brain.</li>
</ol>
<h2>So you don’t have to look</h2>
<p>What you save is not just the few seconds of refreshing — it is the attention you no longer spend wondering whether something has arrived. That is not laziness; it is putting your effort back into the work in front of you.</p>
<p>A good reminder does not nag. It simply says, at the right moment and in a quiet voice: there is something new. The rest of the time is yours.</p>`,
    zh: `<p>你正在写东西，忽然想起一个问题：有没有新邮件？你切到 Gmail 标签页，刷新一下，没有。回到文档，重新找到刚才那一行。两分钟后，那个念头又来了。</p>
<p>这类“去看一眼”，单次只花几秒，一天下来却能把注意力切成很多段。更根本的问题是：一件事只有你主动去查才能知道，就等于把“记得去查”变成了工作的一部分。更好的做法恰恰相反——<strong>该知道的，让它来告诉你。</strong></p>
<h2>“有没有新邮件？”：一天要问自己多少次</h2>
<p>这不是意志力的问题。2014 年一项针对 15 位手机用户、为期一周的实地研究记录到：人们平均每天要面对 <strong>63.5 条通知</strong>，大多来自聊天软件和邮件；而且无论手机是否静音，大多数通知在几分钟内就会被查看<sup class="cite"><a href="#ref-1">[1]</a></sup>。频繁查看，早已成了习惯。</p>
<p>可以这么理解：如果重要信息只能靠你主动“查”，你就得不停去查——就像程序里最笨的那种轮询。而提醒的思路是反过来：你不查，它该说的时候说。</p>
<h2>“就去看一眼”，其实并不便宜</h2>
<p>每次从手头的事切到收件箱、再切回来，都要付一点费用。心理学研究者 Sophie Leroy 把切换之后仍然残留在上一个任务上的注意力叫做<strong>注意力残留</strong>（attention residue）：一部分心思还留在之前那件事上，影响着接下来的表现<sup class="cite"><a href="#ref-2">[2]</a></sup>。你觉得自己只是“看了一眼”，其实把两件事同时挂在了脑子里。</p>
<p>通知本身也有成本。一项实验里，研究者明确要求参与者忽略收到的手机通知，但仅仅“收到通知”这件事，就让他们在需要集中注意的任务上表现变慢<sup class="cite"><a href="#ref-3">[3]</a></sup>。另一项为期一周的实验发现：与关掉通知时相比，开着通知的参与者报告的注意力不集中、多动等症状更多<sup class="cite"><a href="#ref-4">[4]</a></sup>。</p>
<p>被真正打断之后，人当然可以补救。研究者 Gloria Mark 的团队发现，被打断的人会把速度提上来把时间补回去，代价却是更高的压力、挫败感、时间紧迫感和付出<sup class="cite"><a href="#ref-5">[5]</a></sup>。所以“反复去查”看着是便宜的确认，实际上是一笔持续的小额支出。</p>
<h2>把“我去查”换成“它来说”</h2>
<p>实时提醒的价值，不是把更多信息推给你，而是替你做掉“查看”这个动作。差别有三点：</p>
<ul>
<li><strong>省掉“检查”本身。</strong>你不用再隔一会儿惦记“有没有新邮件”，因为有东西会告诉你。平时安心做手上的事，注意力留给真正在做的事。</li>
<li><strong>更及时。</strong>新邮件、到点的提醒，一到就知道，不用等到“想起来才去看”——有时候一想就是一小时后。</li>
<li><strong>更可控。</strong>什么值得提醒、怎么提醒（角标、声音、弹窗）、什么时候闭嘴（免打扰），规则都在你手里。不是系统把一切都塞给你，而是你允许哪几件事来敲门。</li>
</ul>
<p>一句话：好的提醒<strong>该出现时才出现</strong>。轮询是你不停问；提醒是它该说才说。</p>
<h2>怎么把提醒设成帮手，而不是第二位老板</h2>
<p>提醒也会变质。如果每个 App 都能随时叫你，很快你就回到“一直盯着屏幕”的状态。让提醒当好帮手，有四条原则：</p>
<ol>
<li><strong>只让值得打断你的事情打断你。</strong>新邮件、日程和闹钟、专注计时——“不知道会误事”的事情，值得一个提醒；其余 App 的推送，能关就关。少而准，才有用。</li>
<li><strong>给提醒配上开关。</strong>免打扰时段、声音开关、分类筛选，决定它们什么时候可以响。专注时不该被打断，休息时再统一处理。</li>
<li><strong>提醒只负责“知道”，不负责“马上处理”。</strong>知道有新邮件，不等于马上回邮件。把回复集中在一个时间段里做。研究者 Mark 的团队跟踪了 40 位信息工作者 12 个工作日，发现批量处理邮件与更高的自评生产力相关——但这项研究并没有发现批量处理能降低压力的证据，别把它当成减压的保证<sup class="cite"><a href="#ref-6">[6]</a></sup>。</li>
<li><strong>每周清理一次。</strong>哪些提醒上周真的帮到了你？哪些只是吵？把没用的关掉。</li>
</ol>
<h2>拿 Gmail 举个例子：不打开，也知道新邮件来了</h2>
<p>最典型的“反复去看”，就是邮件。很多人一直开着一个 Gmail 标签页，隔一会儿切过去刷新一下，生怕错过什么。</p>
<p>这正是 <a href="/zh/gmailbell.html">GmailBell</a> 想解决的场景：它是一款免费的浏览器扩展，在本地检测 Gmail 是否有新邮件；有新邮件时，用未读数字角标、最近未读列表、声音提醒告诉你。你可以关掉 Gmail 的标签页，去做手上的事——有新邮件它自己会来找你。</p>
<p>它也考虑“别吵到你”：声音可以开关，有免打扰和分类筛选，还能忽略旧未读。隐私上不用担心：检测在本地完成，不需要密码，不上传邮件内容，也不读取 Cookie 值。目前支持 Chrome、Edge 和 Firefox。</p>
<p>想把 Gmail 自带通知、桌面邮件客户端、自动转发和本地扩展四种方案放在一起比较，看<a href="/zh/blog/gmail-real-time-notifications.html">《不一直开着 Gmail，怎么实时收到新邮件提醒？》</a>；如果已经设置了通知却收不到，按<a href="/zh/blog/gmail-notifications-not-showing.html">《Gmail 桌面通知不弹出？逐项排查》</a>的五层顺序检查。</p>
<h2>今天就能做的三件小事</h2>
<ol>
<li><strong>清理通知。</strong>打开手机和电脑的通知设置：除了有人找你、日程和邮件提醒，其余推送先关掉。</li>
<li><strong>给邮件装个提醒。</strong>用 GmailBell 这样的工具，设置好之后把 Gmail 标签页关掉。</li>
<li><strong>安排免打扰。</strong>专注时段（比如<a href="/zh/blog/pomodoro-guide.html">一轮 25 分钟的番茄钟</a>）不被打扰，休息时再一次性看消息。就像<a href="/zh/blog/prospective-memory.html">你不是记性差</a>里说的：把“记着”交给提醒，而不是脑子。</li>
</ol>
<h2>省得你一次次去看</h2>
<p>省下的不只是刷新那几秒钟，而是不用惦记“有没有新邮件”的那份注意力。这不是懒，是把精力放回正在做的事情上。</p>
<p>好的提醒不催你，它只在合适的时候轻轻说一句：有新东西了。剩下的时间，交给你自己。</p>`
  },
  faq: {
    en: [
      {
        q: 'Won’t real-time alerts just distract me more?',
        a: 'It depends on the settings. Keep only the few things that truly matter — new mail, appointments and alarms, focus timers — and turn off the rest. With do-not-disturb hours and a sound toggle, the alert works as an assistant rather than another interruption.'
      },
      {
        q: 'How do I know there is new mail without opening Gmail?',
        a: 'A local browser extension such as GmailBell checks for you. When new mail arrives it tells you with an unread badge, a recent-unread list, and sound — no need to leave Gmail open.'
      },
      {
        q: 'Should I reply to messages immediately, or batch them?',
        a: 'A reminder is for knowing, not for replying on the spot. Let messages wait and answer them in one block of time. One study of information workers found that batching email was associated with higher rated productivity — but found no evidence that it lowers stress.'
      },
      {
        q: 'Does GmailBell need my Gmail password? Is it safe?',
        a: 'No. GmailBell reuses the Gmail session already in your browser, checks for new mail locally, never asks for your password, does not read cookie values, and never uploads email content.'
      }
    ],
    zh: [
      {
        q: '用实时提醒，会不会反而更容易被打扰？',
        a: '取决于设置。只保留少数真正重要的事——新邮件、日程和闹钟、专注计时；其余 App 的推送关掉。再配合免打扰时段和声音开关，提醒就是帮手，而不是又一种打断。'
      },
      {
        q: '不打开 Gmail，怎么知道有没有新邮件？',
        a: '用 GmailBell 这类浏览器扩展做本地检测。有新邮件时，它会通过未读数字角标、最近未读列表、声音提醒告诉你，不需要一直开着 Gmail。'
      },
      {
        q: '消息该马上回，还是攒着一起看？',
        a: '提醒只负责让你“知道”，不要求马上处理。可以先把消息放一放，在一个固定时段集中回复。一项跟踪信息工作者的研究发现，批量处理邮件与更高的自评生产力相关（但并没有发现它能让压力更低的证据）。'
      },
      {
        q: 'GmailBell 需要我的 Gmail 密码吗？安全吗？',
        a: '不需要。GmailBell 复用浏览器里已有的 Gmail 登录状态，在本地检测新邮件，不索要密码、不读取 Cookie 值、不上传邮件内容。'
      }
    ]
  }
};
