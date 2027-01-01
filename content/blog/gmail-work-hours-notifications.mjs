const references = [
  {
    authors: 'Google',
    year: '2027',
    title: 'Turn Gmail notifications on or off',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/1075549',
    note: {
      en: 'Gmail’s desktop-notification settings have three choices — New mail notifications on, Important mail notifications on, and Mail notifications off — and no schedule or time fields.',
      zh: 'Gmail 的桌面通知设置只有三档：新邮件通知、重要邮件通知、关闭邮件通知，没有定时或时间字段。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Create rules to filter your emails',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/6579',
    note: {
      en: 'Gmail filter documentation: rules are triggered by message properties such as sender, subject, and words, with no time-of-day condition.',
      zh: 'Gmail 过滤器官方文档：规则由发件人、主题、关键词等邮件属性触发，没有按一天中时段执行的条件。'
    }
  },
  {
    authors: 'Microsoft',
    year: '2027',
    title: 'Notifications and Do Not Disturb in Windows',
    venue: 'Microsoft Support',
    url: 'https://support.microsoft.com/en-us/windows/experience/notifications-and-do-not-disturb-in-windows',
    note: {
      en: 'Official Windows notification settings: the global notification switch, per-app controls including banners, Do Not Disturb (Windows key + N), and automatic rules that switch Do Not Disturb on during set times or activities.',
      zh: 'Windows 通知设置官方说明：全局通知开关、按应用控制通知（含横幅）、“请勿打扰”（Win + N），以及在设定的时段或活动中自动开启“请勿打扰”的自动规则。'
    }
  },
  {
    authors: 'Apple',
    year: '2027',
    title: 'Change Notifications settings on Mac',
    venue: 'macOS User Guide',
    url: 'https://support.apple.com/guide/mac-help/change-notifications-settings-mh40583/mac',
    note: {
      en: 'Apple’s instructions for per-app notification permissions and alert styles on macOS, alongside Focus modes that can hold or silence notifications.',
      zh: 'Apple 对 macOS 按应用通知权限、提醒样式的说明，以及会延迟或静音通知的专注模式。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Change site permissions in Chrome',
    venue: 'Chrome Help',
    url: 'https://support.google.com/chrome/answer/114662',
    note: {
      en: 'Per-site notification permissions in Chrome (Allow, Ask, Block); browser-level notification settings do not include a schedule either.',
      zh: 'Chrome 按站点设置的通知权限（允许、询问、阻止）；浏览器层的通知设置同样没有定时功能。'
    }
  },
  {
    authors: 'Google Chrome Developers',
    year: '2027',
    title: 'Extension service worker lifecycle',
    venue: 'Chrome Extensions Documentation',
    url: 'https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle',
    note: {
      en: 'Describes how Manifest V3 extension service workers start, idle, and terminate; scheduled checks use chrome.alarms to wake them. An extension runs only while its browser is running.',
      zh: '说明 Manifest V3 扩展的 Service Worker 如何启动、空闲与终止；定时检查借助 chrome.alarms 唤醒。浏览器没有运行时，扩展不会执行。'
    }
  }
];

export default {
  slug: 'gmail-work-hours-notifications',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readingMinutes: { en: 7, zh: 6 },
  category: { en: 'Gmail & Email Workflow', zh: '邮件与工作流' },
  related: ['never-miss-important-email-gmail', 'gmail-real-time-notifications', 'pomodoro-guide'],
  product: 'gmailbell',
  references,
  title: {
    en: 'How to Schedule Gmail Notifications for Work Hours (and Silence Them After)',
    zh: '上班时间只想在固定时段被邮件打扰：免打扰时段怎么设'
  },
  description: {
    en: 'Gmail’s built-in notifications have no schedule: three settings and no hours. Compare toggling Gmail by hand, Windows or macOS Focus, and a Do Not Disturb window in an extension such as GmailBell — with steps, what each option actually silences, and the limits.',
    zh: 'Gmail 自带的桌面通知没有定时功能，只有三档开关。本文对比三种做法：手动切 Gmail 设置、用 Windows 或 macOS 的专注/请勿打扰、用带免打扰时段的提醒工具（如 GmailBell），给出设置步骤、每种做法会静音什么，以及各自的限制。'
  },
  keywords: {
    en: [
      'gmail do not disturb schedule',
      'schedule gmail notifications',
      'gmail quiet hours',
      'mute gmail notifications after work',
      'silence gmail notifications while working',
      'gmail notifications outside working hours',
      'windows do not disturb schedule',
      'macos focus gmail notifications',
      'gmailbell'
    ],
    zh: [
      'gmail 免打扰时段',
      'gmail 定时静音',
      'gmail 通知 工作时间',
      '下班后不提醒 gmail',
      'gmail 晚上不提醒',
      'gmail 专注模式',
      'gmail 通知 免打扰',
      'gmail 提醒 静音时段',
      'gmailbell'
    ]
  },
  summary: {
    en: [
      'Gmail’s own desktop notifications cannot be scheduled: the setting is on, important-only, or off, and it works only while Gmail is open.',
      'Windows and macOS Focus/Do Not Disturb can follow a schedule, but they treat Chrome or Firefox as one app, so they silence every site notification and usually other apps too.',
      'Gmail filters have no time-of-day condition, so they cannot act as a clock either.',
      'GmailBell’s Do Not Disturb is one start and end time (it can cross midnight): notifications and sounds pause, the unread badge keeps updating, and mail that arrived during the window is not replayed as an alert afterwards.'
    ],
    zh: [
      'Gmail 自带的桌面通知不能定时：只有开启、仅重要邮件、关闭三档，而且只在 Gmail 打开时有效。',
      'Windows 和 macOS 的专注/请勿打扰可以定时，但它们把 Chrome 或 Firefox 当成一个应用，会静音该浏览器所有网站通知，通常还连带静音其他应用。',
      'Gmail 过滤器没有按时段执行的条件，也当不了定时器。',
      'GmailBell 的免打扰是一个开始时间加一个结束时间（可跨午夜）：期间通知和声音暂停，未读角标继续更新，期间到达的邮件不会在结束后补响。'
    ]
  },
  body: {
    en: `<p>Short answer: Gmail’s own desktop notifications cannot be scheduled. The Desktop notifications section has three choices and no hours field <a href="#ref-1">[1]</a>. If you want mail to alert during working hours and stay quiet after, you have three practical options: change Gmail’s setting by hand, use Windows or macOS Focus/Do Not Disturb, or use a notifier with a quiet-hours window. GmailBell takes the third route: during its Do Not Disturb range, notifications and sounds are muted while the unread badge keeps counting.</p>
<p>The options are not interchangeable. One silences the whole computer, one silences only your mail and only while your browser is running, and one depends on you remembering to flip a switch every evening. Below is what each actually does, with the settings written out.</p>

<h2>1. What Gmail’s notifications can and cannot do</h2>
<p>In Gmail, <strong>Settings → See all settings → General → Desktop notifications</strong> offers <strong>New mail notifications on</strong>, <strong>Important mail notifications on</strong>, or <strong>Mail notifications off</strong> <a href="#ref-1">[1]</a>. There is no start time, no end time, and no weekday setting. The alert is also produced by the open Gmail page, so it exists only while Gmail is open in a tab or window.</p>
<p>Manual switching works: in the evening set <strong>Mail notifications off</strong> and save, in the morning set <strong>New mail notifications on</strong> and save again. It is honest and free, and it fails the first evening you forget. Forgetting in one direction means a 23:40 alert; forgetting in the other means a silent morning with a new client’s message sitting in the Inbox.</p>

<h2>2. Filters are not a scheduler</h2>
<p>It is tempting to write a Gmail filter that only applies “at night”, but filters do not work that way. Their conditions are properties of the message — sender, subject, words, attachment, size — not the clock <a href="#ref-2">[2]</a>. A filter can label or archive mail, and it can forward it, but it cannot decide to stay quiet between 18:00 and 09:00. Scheduling therefore has to live somewhere else: in the operating system, or in the alert tool.</p>

<h2>3. Windows and macOS Focus: scheduled, but blunt</h2>
<p>Both operating systems can run a quiet mode on a schedule. On <strong>Windows 11</strong>, open <strong>Settings → System → Notifications</strong>; Do Not Disturb can be toggled with <strong>Windows key + N</strong> and switched on automatically by rules, including during set times or activities <a href="#ref-3">[3]</a>. On <strong>macOS</strong>, Focus modes live in Control Center and can follow a schedule, and per-app alert styles live in <strong>System Settings → Notifications</strong> <a href="#ref-4">[4]</a>.</p>
<p>The limitation is the same on both: to the operating system, Chrome and Firefox are one app each. Muting the browser mutes every site notification it shows — a web calendar, a chat tab, a dashboard alert — and a Focus mode usually silences your other apps as well. If what you want is “mail quiet after six, but calendar reminders and chat still allowed”, OS-level Focus cannot separate those. A browser-level notification permission has the same problem, and Chrome’s per-site settings have no schedule either <a href="#ref-5">[5]</a>.</p>

<h2>4. How GmailBell’s Do Not Disturb works</h2>
<p>GmailBell’s Do Not Disturb is deliberately simple: one switch and one time range. In its settings, the <strong>Do not disturb</strong> card has an on/off switch and two time fields, a start and an end in 24-hour format. The default range shown is 22:00–08:00, and the feature is off until you turn it on.</p>
<ul>
  <li><strong>A range can cross midnight.</strong> Setting 18:00 to 09:00 covers the evening, the night, and the next morning in one window.</li>
  <li><strong>During the window, notifications and sounds are muted.</strong> No ringtone, no popup, no new tab, no shake. The unread count on the toolbar icon keeps updating, and the recent list in the panel still fills in.</li>
  <li><strong>The panel tells you why it is quiet.</strong> When the range is active, the popup shows a hint that Do Not Disturb is active and notifications and sounds are muted.</li>
  <li><strong>It can be toggled quickly from the popup.</strong> The Do not disturb switch in the panel flips the same setting without opening the full options page, which is how you handle a meeting or a lunch hour in the middle of the day.</li>
  <li><strong>One window only.</strong> There is no separate weekday and weekend schedule. If you want Saturday silent and Monday audible, toggle the switch or adjust the range by hand; if you need two different windows every day, the OS-level Focus is the better fit.</li>
</ul>
<p>What happens to mail that arrives during the window? It is not replayed as an alert when the window ends. GmailBell alerts on newly detected arrivals; while Do Not Disturb is active, delivery is suppressed. Those messages stay unread in Gmail, count in the badge, and appear in the recent list, so you see them when you return without a burst of sound at 09:00.</p>
<p>One interaction to watch: Gmail’s own desktop notifications ignore GmailBell’s Do Not Disturb. If both are on, Gmail will still alert while a Gmail tab is open. When you rely on GmailBell’s quiet hours, set Gmail’s Desktop notifications to <strong>Mail notifications off</strong> <a href="#ref-1">[1]</a>.</p>

<h2>5. Three workday setups</h2>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Your day</th><th>Do Not Disturb</th><th>Check interval</th><th>Alert style</th></tr>
    </thead>
    <tbody>
      <tr><td>Office hours, inbox off after dinner</td><td>18:00–09:00</td><td>Every 30 seconds</td><td>Popup or sound only, whichever you prefer during the day</td></tr>
      <tr><td>Client-facing or on call all day</td><td>Off</td><td>Every 30 seconds</td><td>Sound only with the “You have new mail” voice ringtone, plus shake</td></tr>
      <tr><td>Deep-work blocks in the middle of the day</td><td>Evening range kept; flip the popup switch during a focus block, flip it back after</td><td>Every 30 seconds</td><td>Popup; turn mail details off when you share your screen</td></tr>
    </tbody>
  </table>
</div>
<p>The third row is a workaround for the single-window design: during a focus session you flip the popup switch, and the badge keeps counting so you still know mail arrived. If you schedule your day in Pomodoro sessions, the <a href="/blog/pomodoro-guide.html">Pomodoro guide</a> covers how to keep a round free of interruptions; the quiet switch is the mail half of that.</p>

<h2>6. Set it up step by step</h2>
<ol>
  <li><strong>Open GmailBell’s settings.</strong> In Chrome or Edge, right-click the pinned toolbar icon and choose <strong>Options</strong>. In Firefox, right-click the icon and open the add-on’s options page. If the icon is not pinned, open the extensions puzzle menu and choose Options there.</li>
  <li><strong>Find the Do not disturb card</strong> and turn its switch on.</li>
  <li><strong>Set the two times.</strong> Use 24-hour format. For a normal workday, a start of 18:00 and an end of 09:00 means the window runs from the evening until the next morning.</li>
  <li><strong>Leave the rest as it is.</strong> Reminder scope <strong>All new mail</strong> and interval <strong>Every 30 seconds</strong> are good defaults; the quiet hours do not depend on them.</li>
  <li><strong>Turn Gmail’s own alerts off</strong> with <strong>Settings → See all settings → General → Desktop notifications → Mail notifications off</strong>, so the two systems do not disagree <a href="#ref-1">[1]</a>.</li>
  <li><strong>Test it.</strong> Set the start time to the next minute, send yourself a message from another account, and confirm the badge increments with no sound or popup. Then restore your real hours.</li>
  <li><strong>Keep the browser running.</strong> Extension checks stop when Chrome or Firefox quits; computer sleep pauses them as well <a href="#ref-6">[6]</a>.</li>
</ol>

<h2>7. What Do Not Disturb does not do</h2>
<ul>
  <li><strong>It does not hide unread count.</strong> The badge keeps updating by design, so you can see how much waited for you.</li>
  <li><strong>It is not a separate weekend schedule.</strong> One range at a time; toggle it for exceptions.</li>
  <li><strong>It does not cover your phone.</strong> Gmail on iOS and Android has its own settings. Quiet hours here apply to the browser where GmailBell runs.</li>
  <li><strong>It does not pause checking.</strong> GmailBell continues to look at Gmail and only suppresses delivery, so the recent list is current when the window ends.</li>
  <li><strong>It does not change Gmail.</strong> No labels, no filters, no read state are touched; turning Do Not Disturb off restores your normal alerts with no cleanup.</li>
</ul>
<p>If the quiet hours are working but no alert appears during the day, the problem is elsewhere: see <a href="/blog/gmail-notifications-not-showing.html">Gmail desktop notifications not showing</a>. If you want the bigger picture of alerts with Gmail closed, read <a href="/blog/gmail-real-time-notifications.html">the four-method comparison</a>, and for the senders you cannot miss, <a href="/blog/never-miss-important-email-gmail.html">how to keep client, recruiter, and invoice mail in the alert path</a>.</p>
`,
    zh: `<p>先给结论：Gmail 自带的桌面通知不能定时。桌面通知设置里只有三档选择，没有起止时间字段 <a href="#ref-1">[1]</a>。想让它上班时提醒、下班后安静，实际只有三条路：每天手动改 Gmail 设置；用 Windows 或 macOS 的专注/请勿打扰；或者用带免打扰时段的提醒工具。GmailBell 走第三条：在免打扰时段内，通知和声音静音，未读角标照常计数。</p>
<p>这三种做法不能互相替代。一种会静音整台电脑，一种只静音你的邮件而且要求浏览器开着，还有一种取决于你每天晚上记不记得去拨那个开关。下面写清每种实际做了什么，以及具体设置。</p>

<h2>1. Gmail 的通知能做什么、不能做什么</h2>
<p>在 Gmail 打开<strong>设置 → 查看所有设置 → 常规 → 桌面通知</strong>，可选<strong>新邮件通知</strong>、<strong>重要邮件通知</strong>或<strong>关闭邮件通知</strong> <a href="#ref-1">[1]</a>。没有开始时间，没有结束时间，也没有工作日设置。提醒本身由打开的 Gmail 页面产生，所以只在 Gmail 开在标签页或窗口里时存在。</p>
<p>手动切换是可行的：晚上把桌面通知设成<strong>关闭邮件通知</strong>并保存，早上改回<strong>新邮件通知</strong>再保存。诚实、免费，代价是第一个忘记的晚上就失效。忘在一边是 23:40 被吵醒，忘在另一边是早上安安静静，新客户的第一封邮件躺在收件箱里。</p>

<h2>2. 过滤器当不了定时器</h2>
<p>很容易想写一个“只在夜间生效”的 Gmail 过滤器，但过滤器不是这么工作的。它的条件都是邮件本身的属性，比如发件人、主题、关键词、附件、大小，没有钟点 <a href="#ref-2">[2]</a>。过滤器可以加标签、归档、转发，但决定不了“18:00 到 09:00 之间保持安静”。所以定时这件事只能放在别处：操作系统，或者提醒工具本身。</p>

<h2>3. Windows 和 macOS 的专注模式：能定时，但很粗</h2>
<p>两个系统都能让安静模式按时段自动运行。在 <strong>Windows 11</strong>，打开<strong>设置 → 系统 → 通知</strong>，“请勿打扰”可以用 <strong>Win + N</strong> 手动开关，也能通过自动规则在设定的时段或活动期间自动开启 <a href="#ref-3">[3]</a>。在 <strong>macOS</strong>，专注模式在控制中心里，可以按时段调度；按应用的通知样式在<strong>系统设置 → 通知</strong>里 <a href="#ref-4">[4]</a>。</p>
<p>局限在两个系统上是一样的：对操作系统来说，Chrome 和 Firefox 各自只是一个应用。静音浏览器，就等于静音它显示的所有网站通知，网页日历、聊天标签页、看板提醒都一起没声；专注模式通常还会连带静音其他应用。如果你想要的是“六点后邮件安静，但日历提醒和聊天照旧”，系统级专注模式分不开。浏览器层的通知权限有同样的毛病，而 Chrome 的按站点设置也没有定时 <a href="#ref-5">[5]</a>。</p>

<h2>4. GmailBell 的免打扰怎么工作</h2>
<p>GmailBell 的免打扰刻意做得很简单：一个开关加一个时间范围。设置里的<strong>免打扰</strong>卡片有一个总开关和两个时间输入框，分别是开始和结束，24 小时制。默认显示的范围是 22:00–08:00，功能默认关闭，打开开关才生效。</p>
<ul>
  <li><strong>时间范围可以跨午夜。</strong>开始 18:00、结束 09:00，一个窗口就覆盖了晚上、夜里和第二天早上。</li>
  <li><strong>期间通知和声音静音。</strong>没有铃声、没有弹窗、没有新标签页、没有抖动。工具栏图标上的未读数继续更新，面板里的最近列表照常填充。</li>
  <li><strong>面板会告诉你为什么安静。</strong>范围生效时，弹窗里有提示：免打扰正在生效，通知和声音已静音。</li>
  <li><strong>可以在弹窗里快速切换。</strong>弹窗里的免打扰开关改的是同一个设置，不用打开完整设置页；白天开会或午休时，临时拨一下就行。</li>
  <li><strong>只有一个窗口。</strong>没有独立的工作日和周末计划。想让周六安静、周一有声，就手动拨开关或改时间；如果每天需要两个不同的时段，系统级专注模式更合适。</li>
</ul>
<p>期间到达的邮件怎么办？结束后不会补响。GmailBell 只对新发现的到达提醒；免打扰生效期间，投递被压住。这些邮件留在 Gmail 里仍是未读，会体现在角标上，也会出现在最近列表里；你回来能看到，但不会在 09:00 被一阵铃声轰炸。</p>
<p>有一个交互要注意：Gmail 自己的桌面通知不知道 GmailBell 的免打扰。两者都开着时，只要 Gmail 标签页在，Gmail 仍然会提醒。依赖 GmailBell 的免打扰时，请把 Gmail 的桌面通知设为<strong>关闭邮件通知</strong> <a href="#ref-1">[1]</a>。</p>

<h2>5. 三套工作日配置</h2>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>你的一天</th><th>免打扰</th><th>检查间隔</th><th>提醒方式</th></tr>
    </thead>
    <tbody>
      <tr><td>上班处理、晚饭后不看邮箱</td><td>18:00–09:00</td><td>每 30 秒</td><td>白天用弹窗或仅声音，看个人偏好</td></tr>
      <tr><td>全天对接客户或值班</td><td>关闭</td><td>每 30 秒</td><td>仅声音 + “你有新邮件”语音铃声 + 抖动</td></tr>
      <tr><td>白天有深度工作时段</td><td>保留晚间时段；专注开始时在弹窗里拨开，结束后拨回</td><td>每 30 秒</td><td>弹窗；投屏演示时关掉邮件详情</td></tr>
    </tbody>
  </table>
</div>
<p>第三行是针对“只有一个窗口”的变通：专注时段里手动拨弹窗开关，角标仍然计数，邮件到了你还是知道。如果按番茄钟安排工作，<a href="/zh/blog/pomodoro-guide.html">番茄钟指南</a>讲了怎么让一轮专注不被打断，这个安静开关管的就是邮件这一半。</p>

<h2>6. 一步步设置</h2>
<ol>
  <li><strong>打开 GmailBell 设置。</strong>Chrome 或 Edge 里右键已固定的工具栏图标，选<strong>选项</strong>。Firefox 里右键图标，打开扩展的选项页。图标没固定，就从扩展菜单里找 GmailBell 的选项。</li>
  <li><strong>找到免打扰卡片</strong>，把开关打开。</li>
  <li><strong>设两个时间。</strong>用 24 小时制。普通工作日可以开始设 18:00、结束设 09:00，意思是傍晚一直到第二天早上都保持安静。</li>
  <li><strong>其余保持默认。</strong>提醒范围<strong>所有新邮件</strong>、检查间隔<strong>每 30 秒</strong>都是合理的默认值；免打扰不依赖它们。</li>
  <li><strong>关掉 Gmail 自带提醒。</strong>在 Gmail 打开<strong>设置 → 查看所有设置 → 常规 → 桌面通知 → 关闭邮件通知</strong>，免得两套系统各说各话 <a href="#ref-1">[1]</a>。</li>
  <li><strong>测一次。</strong>把开始时间设到下一分钟，用另一个账号给自己发封邮件，确认角标加了 1，但没有声音也没有弹窗；然后把时间改回真正要用的。</li>
  <li><strong>保持浏览器运行。</strong>退出 Chrome 或 Firefox 后扩展检查就停了，电脑睡眠也会暂停 <a href="#ref-6">[6]</a>。</li>
</ol>

<h2>7. 免打扰不做什么</h2>
<ul>
  <li><strong>不隐藏未读数。</strong>角标按设计继续更新，你能看到积攒了多少邮件。</li>
  <li><strong>不是独立的周末计划。</strong>一次只有一个时段，例外情况手动拨。</li>
  <li><strong>不管手机。</strong>iOS 和 Android 上的 Gmail 有自己的设置；这里的安静时段只作用于运行 GmailBell 的浏览器。</li>
  <li><strong>不暂停检查。</strong>GmailBell 继续看 Gmail，只是压制投递，所以时段结束时最近列表是最新的。</li>
  <li><strong>不改动 Gmail。</strong>不加标签、不改过滤器、不碰已读状态；关掉免打扰，正常提醒就回来，不需要收拾现场。</li>
</ul>
<p>如果免打扰生效了、白天却收不到提醒，问题在别处：见<a href="/zh/blog/gmail-notifications-not-showing.html">《Gmail 桌面通知不弹出？逐项排查》</a>。想看 Gmail 关着也能收提醒的整体方案，读<a href="/zh/blog/gmail-real-time-notifications.html">《4 种方法对比》</a>；不能漏的发件人怎么处理，见<a href="/zh/blog/never-miss-important-email-gmail.html">《怎么做到一条不漏》</a>。</p>
`
  },
  faq: {
    en: [
      {
        q: 'Can Gmail automatically mute notifications at night?',
        a: 'No. Gmail’s desktop notifications have three settings — New mail notifications on, Important mail notifications on, and Mail notifications off — and no hours or schedule. To keep mail quiet at night you have to switch Gmail’s setting by hand, use Windows or macOS Focus/Do Not Disturb, or use a notifier with a quiet-hours window such as GmailBell.'
      },
      {
        q: 'Will Windows or macOS Focus silence only Gmail?',
        a: 'No. The operating system sees Chrome or Firefox as a single app, so silencing it silences every site notification from that browser — calendar, chat, dashboards — and a Focus mode usually mutes other apps too. Per-site notification permissions in Chrome have no schedule either. Separating mail from everything else needs a mail-level quiet mode, such as GmailBell’s Do Not Disturb.'
      },
      {
        q: 'Can a Gmail filter run only during certain hours?',
        a: 'No. Gmail filters are triggered by message properties such as sender, subject, words, attachment, or size; there is no time-of-day condition. If you need time-based behaviour, it has to come from a notifier’s quiet hours or from operating-system Focus/Do Not Disturb.'
      },
      {
        q: 'How do I set Do Not Disturb hours in GmailBell?',
        a: 'Open GmailBell’s settings, find the Do not disturb card, turn the switch on, and set a start and end time in 24-hour format. The range can cross midnight: 18:00 to 09:00 works. The popup panel has the same Do not disturb switch for a quick temporary toggle. During the range notifications and sounds are muted; the unread badge keeps updating.'
      },
      {
        q: 'If I use GmailBell’s Do Not Disturb, should I turn off Gmail’s own desktop notifications?',
        a: 'Yes, if you rely on GmailBell for alerts. Gmail’s desktop notifications do not know about GmailBell’s quiet hours, so with both on, Gmail will still alert while a Gmail tab is open. Set Gmail to Settings → See all settings → General → Desktop notifications → Mail notifications off.'
      },
      {
        q: 'Do emails that arrive during quiet hours ring after Do Not Disturb ends?',
        a: 'No. GmailBell alerts on newly detected arrivals. While Do Not Disturb is active, delivery is suppressed rather than queued, so mail that arrived during the window does not come back as a burst of sound when the range ends. It stays unread in Gmail and appears in the icon badge and recent list, which is how you catch up.'
      }
    ],
    zh: [
      {
        q: 'Gmail 能晚上自动静音通知吗？',
        a: '不能。Gmail 的桌面通知只有“新邮件通知”“重要邮件通知”“关闭邮件通知”三档，没有时间或日程设置。想让邮件晚上安静，要么每天手动改 Gmail 设置，要么用 Windows 或 macOS 的专注/请勿打扰，要么用 GmailBell 这类带免打扰时段的提醒工具。'
      },
      {
        q: 'Windows 或 macOS 的专注模式能只静音 Gmail 吗？',
        a: '不能。操作系统把 Chrome 或 Firefox 当成一个应用，静音浏览器就等于静音它所有的网站通知，日历、聊天、看板都一起没声；专注模式通常还会静音其他应用。Chrome 的按站点通知权限也没有定时。要把邮件和其他通知分开，需要邮件层面的安静模式，比如 GmailBell 的免打扰。'
      },
      {
        q: 'Gmail 过滤器能只在某些时段生效吗？',
        a: '不能。Gmail 过滤器由发件人、主题、关键词、附件、大小等邮件属性触发，没有按时段执行的条件。要按时间控制，只能靠提醒工具的免打扰时段，或者操作系统的专注/请勿打扰。'
      },
      {
        q: 'GmailBell 的免打扰时段怎么设？',
        a: '打开 GmailBell 设置，找到免打扰卡片，打开开关，用 24 小时制设好开始和结束时间。范围可以跨午夜，比如 18:00 到 09:00。弹窗面板里有同一个免打扰开关，可以临时快速切换。期间通知和声音静音，未读角标照常更新。'
      },
      {
        q: '用了 GmailBell 的免打扰，还要关掉 Gmail 自带桌面通知吗？',
        a: '如果主要靠 GmailBell 提醒，要关。Gmail 自带桌面通知不知道 GmailBell 的免打扰，两者都开时，只要 Gmail 标签页开着，Gmail 还是会提醒。请在 Gmail 里打开“设置 → 查看所有设置 → 常规 → 桌面通知 → 关闭邮件通知”。'
      },
      {
        q: '免打扰期间到达的邮件，结束后会补响吗？',
        a: '不会。GmailBell 只对新发现的到达发出提醒。免打扰生效期间，投递被直接压制而不是排队，所以时段结束时不会补一阵铃声。这些邮件在 Gmail 里仍是未读，会体现在图标角标和最近列表里，便于你回来处理。'
      }
    ]
  }
};
