const references = [
  {
    authors: 'Google',
    year: '2027',
    title: 'Turn Gmail notifications on or off',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/1075549',
    note: {
      en: 'Gmail’s three desktop-notification choices: New mail notifications on, Important mail notifications on, and Mail notifications off. With inbox categories turned on, “New mail” covers only the Primary category; “Important mail” follows Gmail’s importance marking; the browser must be allowed to show notifications.',
      zh: 'Gmail 桌面通知的三档设置：新邮件通知、重要邮件通知、关闭邮件通知。开启收件箱分类时，“新邮件通知”只覆盖“主要”分类；“重要邮件通知”按 Gmail 的重要性标记提醒；浏览器也必须被允许发送通知。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Create rules to filter your emails',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/6579',
    note: {
      en: 'Gmail filter documentation: rules run on Gmail’s servers and can apply labels, skip the inbox (archive), delete, mark as read, or forward matching mail. A rule that skips the inbox or marks mail as read removes it from the unread Inbox that notifications and unread feeds rely on.',
      zh: 'Gmail 过滤器官方文档：规则在 Gmail 服务器端执行，可以对匹配邮件加标签、跳过收件箱（归档）、删除、标为已读或转发。设置了“跳过收件箱”或“标为已读”的规则，会让邮件离开通知和未读 feed 所依赖的未读收件箱。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Forward mail to another account',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/10957',
    note: {
      en: 'Gmail forwarding setup: add and verify a forwarding address, then use a filter to forward matching mail. Forwarding runs server-side and does not require Gmail to be open.',
      zh: 'Gmail 自动转发设置：添加并验证转发地址，再用过滤器转发符合条件的邮件。转发在服务器端执行，不需要开着 Gmail。'
    }
  },
  {
    authors: 'Nottingham, M. (Ed.)',
    year: '2005',
    title: 'The Atom Syndication Format (RFC 4287)',
    venue: 'Internet Engineering Task Force',
    url: 'https://www.rfc-editor.org/rfc/rfc4287',
    note: {
      en: 'The IETF specification for Atom feeds. Gmail’s unread Inbox feed at mail.google.com/mail/feed/atom/ is an Atom document; a local notifier parses its entries (sender, subject, snippet, counts) and does not receive Gmail’s category tabs or labels.',
      zh: 'IETF 的 Atom 聚合格式规范。Gmail 的未读收件箱 feed（mail.google.com/mail/feed/atom/）就是 Atom 文档；本地提醒工具解析其中的条目（发件人、主题、摘要、计数），拿不到 Gmail 的分类标签或官方标签。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Change site permissions in Chrome',
    venue: 'Chrome Help',
    url: 'https://support.google.com/chrome/answer/114662',
    note: {
      en: 'How to view and change per-site permissions in Chrome, including Notifications (Allow, Ask, Block).',
      zh: '如何在 Chrome 中查看和修改单个网站权限，包括通知权限（允许、询问、阻止）。'
    }
  }
];

export default {
  slug: 'never-miss-important-email-gmail',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readingMinutes: { en: 8, zh: 6 },
  category: { en: 'Gmail & Email Workflow', zh: '邮件与工作流' },
  related: ['gmail-real-time-notifications', 'gmail-work-hours-notifications', 'gmail-notifications-not-showing'],
  product: 'gmailbell',
  references,
  title: {
    en: 'How to Make Sure You Never Miss an Important Email in Gmail (Clients, Recruiters, Invoices)',
    zh: '用 Gmail 收客户询盘、面试通知和账单，怎么做到一条不漏'
  },
  description: {
    en: 'Gmail quietly drops alerts for important mail in four ways: category sorting, importance marking, filters that archive or mark as read, and a closed tab. Here is how to keep client, recruiter, and invoice mail where alerts can see it, and how to configure Gmail or GmailBell so it actually rings.',
    zh: 'Gmail 漏提醒有四个安静的原因：收件箱分类把邮件分走、重要性标记没覆盖新发件人、过滤器归档或标为已读、Gmail 没有打开。本文讲怎么让客户询盘、面试通知和账单留在提醒能看见的位置，并给出 Gmail 自带通知与 GmailBell 的具体配置。'
  },
  keywords: {
    en: [
      'never miss important email gmail',
      'gmail not notifying important emails',
      'gmail notifications only primary category',
      'gmail important mail notifications on',
      'gmail filter skip inbox no notification',
      'gmail alerts for clients and recruiters',
      'gmail new mail alert extension',
      'gmailbell'
    ],
    zh: [
      'gmail 漏邮件提醒',
      'gmail 重要邮件不提醒',
      'gmail 新邮件通知 只提醒主要分类',
      'gmail 重要邮件通知',
      'gmail 过滤器 跳过收件箱 不提醒',
      'gmail 客户邮件 面试通知 不漏',
      'gmail 邮件提醒 扩展',
      'gmailbell'
    ]
  },
  summary: {
    en: [
      'Gmail’s own alerts miss important mail for four reasons: categories (New mail covers only Primary), importance marking (new senders may not be marked yet), filters that skip the inbox or mark mail as read, and Gmail being closed.',
      'Keep must-not-miss mail in the unread Inbox: filter it with a label only, not with Skip the Inbox or Mark as read, and decide whether to keep Gmail’s category tabs.',
      'GmailBell reads Gmail’s unread Inbox feed, which is not split by tab; its default “All new mail” reminder scope sees mail sorted into Updates or Promotions too.',
      'Test the setup with a message that normally lands outside Primary and confirm it still alerts.'
    ],
    zh: [
      'Gmail 自带提醒漏掉重要邮件有四个原因：收件箱分类（新邮件通知只覆盖主要分类）、重要性标记（新发件人可能还没被标记）、跳过收件箱或标为已读的过滤器、Gmail 页面没有打开。',
      '让不能漏的邮件留在未读收件箱：过滤器只加标签，不要用“跳过收件箱”或“标为已读”，再决定是否保留 Gmail 的分类标签页。',
      'GmailBell 读取的是 Gmail 未读收件箱 feed，不按标签页拆分；默认的“所有新邮件”提醒范围能看到被分到更新或推广分类的邮件。',
      '用一封平时会落到主要分类之外的邮件测试设置，确认它仍然会提醒。'
    ]
  },
  body: {
    en: `<p>Short answer: Gmail misses important mail in four quiet ways. Mail can be sorted out of the Primary category, Gmail may not have marked a new sender as important yet, a filter may archive it or mark it as read before it can alert, or Gmail is simply not open in a browser. Fixing it is two jobs: keep the mail where alerts can see it, and choose an alert you actually control.</p>
<p>This matters most for three kinds of mail: a client’s first inquiry, a recruiter or hiring system writing for the first time, and invoices or payment notices that arrive from automated systems. All three tend to come from new domains or automated senders, which is exactly where Gmail’s defaults are weakest.</p>

<h2>1. Why new-client mail goes quiet in Gmail</h2>
<p>Gmail’s desktop notifications have three settings: <strong>New mail notifications on</strong>, <strong>Important mail notifications on</strong>, and <strong>Mail notifications off</strong> <a href="#ref-1">[1]</a>. None of them alerts for everything.</p>
<ul>
  <li><strong>New mail notifications on</strong> only covers the <strong>Primary</strong> category when inbox categories are on; Social, Promotions, Updates, and Forums stay silent <a href="#ref-1">[1]</a>. A platform notice, a receipt, or a form submission relayed by a service often lands in Updates or Promotions, so it shows up in the Inbox without a sound.</li>
  <li><strong>Important mail notifications on</strong> follows Gmail’s importance marking. Gmail builds that marking from your history with a sender: who you open, who you reply to, which threads you mark as important. A first message from a new client or a recruiter has no history to learn from, so it may arrive unmarked and unannounced <a href="#ref-1">[1]</a>.</li>
  <li><strong>Filters can remove mail from the alert path.</strong> A rule with “Skip the Inbox (Archive it)” or “Mark as read” leaves the message out of the unread Inbox that notifications depend on <a href="#ref-2">[2]</a>. It sits in your mailbox and never rings.</li>
  <li><strong>Gmail itself has to be open.</strong> The built-in desktop alert is produced by the Gmail page in a browser tab or window. Close it and nothing alerts <a href="#ref-1">[1]</a>.</li>
</ul>

<h2>2. First decision: keep Gmail’s category tabs or not</h2>
<p>Category tabs are the most common reason a message “never arrived” when it is actually sitting in Updates. You have two ways to deal with it, and they lead to different settings.</p>
<p><strong>Option A: turn the tabs off.</strong> In Gmail, open <strong>Settings → See all settings → Inbox</strong>, set <strong>Inbox type</strong> back to <strong>Default</strong>, and uncheck the category tabs under <strong>Categories</strong>, then save. Every message lands in one list, and <strong>New mail notifications on</strong> then covers all Inbox mail <a href="#ref-1">[1]</a>. The trade-off is that you give up Google’s automatic sorting and have to write filters yourself if you want newsletters separated.</p>
<p><strong>Option B: keep the tabs and stop relying on Gmail’s notifications.</strong> GmailBell reads Gmail’s unread Inbox feed, which is an Atom document containing the unread messages and their sender, subject, and snippet. The feed does not carry Gmail’s category tabs, so a message that Gmail sorted into Updates still appears in it <a href="#ref-4">[4]</a>. GmailBell’s default reminder scope is <strong>All new mail</strong>, which alerts for every arrival in that feed regardless of tab.</p>
<p>The extension also has a <strong>Filter by category</strong> mode for people who want less noise. That mode estimates Gmail-style categories (Primary, Social, Updates, Forums, Promotions, Spam) locally from the sender, subject, and snippet, because the feed does not expose Gmail’s real category labels. The estimate can be wrong, and GmailBell’s own help text says so: if you cannot miss anything, keep <strong>All new mail</strong>. For client, recruiter, and invoice mail, keeping All new mail is the honest choice.</p>

<h2>3. Make your filters keep important mail in the Inbox</h2>
<p>Filters are useful for labelling important senders, but the wrong action in a filter cancels the alert. The safe filter applies a label, leaves the message in the Inbox, and leaves it unread <a href="#ref-2">[2]</a>.</p>
<ol>
  <li>In Gmail’s search bar, enter a sender or domain, for example <code>from:client.com</code> or <code>from:billing@example.com</code>.</li>
  <li>Click the search-options icon and choose <strong>Create filter</strong>.</li>
  <li>Tick <strong>Apply the label</strong> and pick or create a label such as <em>Clients</em>.</li>
  <li>For a sender you trust, tick <strong>Never send it to Spam</strong>.</li>
  <li>Do <strong>not</strong> tick <strong>Skip the Inbox (Archive it)</strong>, <strong>Delete it</strong>, or <strong>Mark as read</strong>.</li>
  <li>Click <strong>Create filter</strong>.</li>
</ol>
<p>Then audit the rules you already have. Open <strong>Settings → Filters and Blocked Addresses</strong> and read each rule that contains Skip the Inbox, Delete, or Mark as read. Invoice platforms, hiring systems, and booking forms are the usual suspects: someone once tidied them out of the Inbox, and now their mail is invisible to every unread-based alert. Remove the offending action from the rule, or accept that those messages will be handled silently.</p>
<p>If you want those messages to leave Gmail altogether, a filter can also forward them to another address you control, where a different alert setup applies <a href="#ref-3">[3]</a>. Forwarding sends the full message including attachments, so keep it to addresses you own.</p>

<h2>4. Three must-not-miss setups</h2>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Situation</th><th>Where it usually lands</th><th>Gmail side</th><th>Alert side</th></tr>
    </thead>
    <tbody>
      <tr><td>New client inquiry from a website form or a new domain</td><td>Primary, Updates, or Promotions depending on how the form sends it</td><td>Label <em>Clients</em>; keep it in the Inbox; never send to Spam</td><td>GmailBell: All new mail, every 30 seconds, popup with details</td></tr>
      <tr><td>Recruiter or application reply from an applicant tracking system</td><td>Primary or Updates; first contact from an unknown domain</td><td>Label <em>Jobs</em>; keep it in the Inbox</td><td>GmailBell: All new mail, every 30 seconds, sound only with the “You have new mail” voice ringtone</td></tr>
      <tr><td>Invoices, receipts, payment notices</td><td>Updates, often automated</td><td>Label <em>Finance</em>; keep it in the Inbox</td><td>GmailBell: All new mail, every 30 seconds, popup; Do Not Disturb outside work hours if you do not want them at night</td></tr>
    </tbody>
  </table>
</div>
<p>The three rows share one setting: reminder scope <strong>All new mail</strong>. The differences are how loud the alert is and whether it makes a sound outside working hours. If you leave Gmail’s own notifications in charge instead, the table changes: with tabs on, only the first row’s Primary cases would ring, and only while Gmail is open.</p>

<h2>5. Configure the alert layer</h2>
<p><strong>If you stay with Gmail’s built-in notifications:</strong></p>
<ol>
  <li>Open <strong>Settings → See all settings → General → Desktop notifications</strong> and choose <strong>New mail notifications on</strong> <a href="#ref-1">[1]</a>.</li>
  <li>Turn category tabs off as described in section 2, or accept that the other tabs stay silent.</li>
  <li>Allow notifications for mail.google.com in Chrome, Edge, or Firefox <a href="#ref-5">[5]</a>.</li>
  <li>Keep a Gmail tab open in the browser you want alerts from.</li>
  <li>If a banner still does not appear, work through <a href="/blog/gmail-notifications-not-showing.html">the five-layer checklist</a>.</li>
</ol>
<p><strong>If you use GmailBell:</strong></p>
<ol>
  <li>Install it from the Chrome Web Store, Microsoft Edge Add-ons, or Firefox Add-ons listing on the <a href="/gmailbell.html">GmailBell page</a>.</li>
  <li>Confirm <strong>Enable monitoring</strong> is on and the check interval is <strong>Every 30 seconds</strong>. Shorter intervals catch mail sooner; longer ones make fewer background requests.</li>
  <li>Set reminder scope to <strong>All new mail</strong>.</li>
  <li>Pick a notification style: <strong>Popup</strong> keeps sender, subject, and snippet visible; <strong>Sound only</strong> is quieter; the voice ringtone reads aloud how many new messages arrived.</li>
  <li>If your Inbox already has old unread mail that would trigger a burst of noise, turn on <strong>Ignore old unread</strong>. It ignores what is currently unread and alerts only for new arrivals, without changing anything in Gmail.</li>
  <li>Leave <strong>Show mail details in reminders</strong> on when you work alone, and turn it off when you share your screen often.</li>
</ol>
<p>GmailBell has three limits worth knowing. The browser has to be running, because extension checks stop when Chrome or Firefox quits. Detection is polling, so a new message is noticed within about one interval after it reaches the feed. And it watches the Gmail account your browser profile is signed in to by default, not several Google accounts at once.</p>

<h2>6. Test that important mail actually rings</h2>
<p>Do not wait for a real client to find out. Run two tests:</p>
<ol>
  <li>Send a message from another account to the address you monitor and wait one check interval. Confirm the badge changes and the chosen alert (sound, popup, tab, or Gmail) appears.</li>
  <li>Send or trigger a message that normally lands in Updates, such as a receipt or a newsletter-style form response. If you left category tabs on and Gmail is set to New mail notifications, watch it fail to alert, then switch to GmailBell with All new mail or turn the tabs off. That single test is the difference between hoping and knowing.</li>
</ol>
<p>From there, the related guides cover the rest: <a href="/blog/gmail-real-time-notifications.html">the four ways to get Gmail alerts with Gmail closed</a>, <a href="/blog/gmail-notifications-not-showing.html">why a notification does not appear at all</a>, and <a href="/blog/gmail-work-hours-notifications.html">how to silence Gmail alerts outside working hours</a>.</p>
`,
    zh: `<p>先给结论：Gmail 漏掉重要邮件有四个安静的原因。邮件可能被分到了“主要”分类之外；Gmail 可能还没把新发件人标记为重要；过滤器可能在提醒之前把邮件归档或标为已读；或者 Gmail 根本没有在浏览器里打开。要修好它，是两件事：让邮件留在提醒看得见的位置，再选一个你真的能控制的提醒方式。</p>
<p>最容易受影响的是三类邮件：客户的第一次询盘、招聘方或招聘系统的第一次来信、自动系统发出的账单和付款通知。它们的共同点是来自陌生域名或自动化发件人，而这正是 Gmail 默认设置最弱的地方。</p>

<h2>1. 为什么新客户的邮件在 Gmail 里不响</h2>
<p>Gmail 的桌面通知只有三档：<strong>新邮件通知</strong>、<strong>重要邮件通知</strong>、<strong>关闭邮件通知</strong> <a href="#ref-1">[1]</a>。没有一档能覆盖所有邮件。</p>
<ul>
  <li><strong>新邮件通知</strong>在开启收件箱分类时，只覆盖<strong>主要</strong>分类，社交、推广、更新、论坛四类不会响 <a href="#ref-1">[1]</a>。平台通知、收据，或者由表单服务转发的询盘，经常落进“更新”或“推广”，于是邮件进了收件箱却没有声音。</li>
  <li><strong>重要邮件通知</strong>跟着 Gmail 的重要性标记走。这个标记来自你和发件人的历史：你打开过谁、回复过谁、把哪些会话标过重要。新客户或招聘方的第一封信没有历史可学，可能既没被标记，也不会有提醒 <a href="#ref-1">[1]</a>。</li>
  <li><strong>过滤器会把邮件移出提醒路径。</strong>带“跳过收件箱（归档）”或“标为已读”的规则，会让邮件不在未读收件箱里，而通知和未读统计依赖的正是未读收件箱 <a href="#ref-2">[2]</a>。邮件还在邮箱里，但永远不会响。</li>
  <li><strong>Gmail 本身必须开着。</strong>自带的桌面提醒由浏览器标签页或窗口里的 Gmail 页面产生；关掉页面，就没有任何东西负责提醒 <a href="#ref-1">[1]</a>。</li>
</ul>

<h2>2. 第一个决定：要不要保留收件箱分类</h2>
<p>分类标签页是“邮件没来”的最常见原因，其实它只是躺在“更新”里。有两种处理方式，通向不同的设置。</p>
<p><strong>做法 A：关掉分类标签页。</strong>在 Gmail 打开<strong>设置 → 查看所有设置 → 收件箱</strong>，把<strong>收件箱类型</strong>改回<strong>默认</strong>，在<strong>分类</strong>里取消勾选各个标签页，然后保存。所有邮件进入同一个列表，<strong>新邮件通知</strong>也就覆盖收件箱里的全部邮件 <a href="#ref-1">[1]</a>。代价是失去 Google 的自动分类，想让推广邮件单独归类，得自己写过滤器。</p>
<p><strong>做法 B：保留分类，但不再依赖 Gmail 自带通知。</strong>GmailBell 读取的是 Gmail 的未读收件箱 feed，这是一份 Atom 文档，里面是未读邮件及其发件人、主题和摘要。这份 feed 不包含 Gmail 的分类标签页，所以被 Gmail 分到“更新”的邮件照样出现在里面 <a href="#ref-4">[4]</a>。GmailBell 默认的提醒范围是<strong>所有新邮件</strong>，也就是无论分到哪个标签页，只要进了这份 feed 就会提醒。</p>
<p>扩展也提供了<strong>按分类过滤</strong>模式，给想减少打扰的人用。由于 feed 不提供 Gmail 的官方分类标签，这个模式是根据发件人、主题和摘要在本地估算 Gmail 风格的分类（主要、社交、更新、论坛、推广、垃圾邮件）。估算可能不准，GmailBell 自己的帮助说明里也写了这一点：如果你不能漏任何邮件，就保持<strong>所有新邮件</strong>。对客户询盘、面试通知和账单来说，保持“所有新邮件”才是稳妥的选择。</p>

<h2>3. 让过滤器把重要邮件留在收件箱</h2>
<p>过滤器适合给重要发件人打标签，但选错动作会让提醒失效。安全的过滤器只加标签，把邮件留在收件箱，并且保持未读 <a href="#ref-2">[2]</a>。</p>
<ol>
  <li>在 Gmail 搜索框输入发件人或域名，例如 <code>from:client.com</code> 或 <code>from:billing@example.com</code>。</li>
  <li>点搜索选项图标，选择<strong>创建过滤器</strong>。</li>
  <li>勾选<strong>应用标签</strong>，选择或新建一个标签，比如“客户”。</li>
  <li>对于信任的发件人，勾选<strong>永不将其发送到垃圾邮件</strong>。</li>
  <li><strong>不要</strong>勾选<strong>跳过收件箱（将其归档）</strong>、<strong>将其删除</strong>、<strong>将其标为已读</strong>。</li>
  <li>点<strong>创建过滤器</strong>。</li>
</ol>
<p>然后检查你已有的规则。打开<strong>设置 → 过滤器和已封锁的地址</strong>，逐条看含“跳过收件箱”“删除”“标为已读”的规则。账单平台、招聘系统、预约表单是常见嫌疑对象：以前有人为了清爽把它们清出了收件箱，现在这些邮件对所有依赖未读状态的提醒都是隐形的。把规则里那个动作去掉，或者接受这类邮件安静地处理。</p>
<p>如果你想让这类邮件干脆离开 Gmail，过滤器也可以把它们转发到你控制的另一个地址，在那边单独设提醒 <a href="#ref-3">[3]</a>。转发会发出完整邮件和附件，所以只转发到自己拥有的地址。</p>

<h2>4. 三套“不能漏”的配置</h2>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>场景</th><th>通常落在哪里</th><th>Gmail 这边</th><th>提醒这边</th></tr>
    </thead>
    <tbody>
      <tr><td>网站表单或陌生域名来的新客户询盘</td><td>取决于表单的发送方式，可能是主要、更新或推广</td><td>加标签“客户”；留在收件箱；永不进垃圾邮件</td><td>GmailBell：所有新邮件、每 30 秒、带详情的弹窗</td></tr>
      <tr><td>招聘方或招聘系统的回信</td><td>主要或更新；陌生域名的第一次联系</td><td>加标签“求职”；留在收件箱</td><td>GmailBell：所有新邮件、每 30 秒、仅声音，配“你有新邮件”语音铃声</td></tr>
      <tr><td>账单、收据、付款通知</td><td>更新，多为自动化邮件</td><td>加标签“财务”；留在收件箱</td><td>GmailBell：所有新邮件、每 30 秒、弹窗；不想夜里响就设免打扰时段</td></tr>
    </tbody>
  </table>
</div>
<p>三行共用同一个设置：提醒范围<strong>所有新邮件</strong>。区别只在提醒有多响，以及下班后要不要出声。如果继续用 Gmail 自带通知，这张表就要改写：开着分类标签页时，只有第一行的“主要”情况会响，而且只有 Gmail 开着的时候才响。</p>

<h2>5. 配置提醒这一层</h2>
<p><strong>继续用 Gmail 自带通知：</strong></p>
<ol>
  <li>打开<strong>设置 → 查看所有设置 → 常规 → 桌面通知</strong>，选择<strong>新邮件通知</strong> <a href="#ref-1">[1]</a>。</li>
  <li>按第 2 节关掉分类标签页，或者接受其他标签页保持安静。</li>
  <li>在 Chrome、Edge 或 Firefox 里允许 mail.google.com 发送通知 <a href="#ref-5">[5]</a>。</li>
  <li>在你希望收到提醒的浏览器里保留一个 Gmail 标签页。</li>
  <li>如果横幅仍然不出现，按<a href="/zh/blog/gmail-notifications-not-showing.html">五层排查清单</a>逐项检查。</li>
</ol>
<p><strong>用 GmailBell：</strong></p>
<ol>
  <li>从 <a href="/zh/gmailbell.html">GmailBell 产品页</a>上的 Chrome 应用商店、Microsoft Edge 加载项或 Firefox 附加组件链接安装。</li>
  <li>确认<strong>启用监控</strong>是开的，检查间隔是<strong>每 30 秒</strong>。间隔越短发现越及时，拉长则后台请求更少。</li>
  <li>提醒范围设为<strong>所有新邮件</strong>。</li>
  <li>选提醒方式：<strong>弹窗</strong>会显示发件人、主题和摘要；<strong>仅声音</strong>更安静；语音铃声会念出新邮件数量。</li>
  <li>如果收件箱里本来就有旧未读，装上后会一阵乱响，打开<strong>忽略旧未读</strong>。它忽略当前未读邮件，只提醒新到的邮件，不会改动 Gmail 里的任何东西。</li>
  <li>一个人工作时保持<strong>在提醒中显示邮件详情</strong>开启；经常投屏演示时把它关掉。</li>
</ol>
<p>GmailBell 有三个需要知道的限制。浏览器必须开着：退出 Chrome 或 Firefox 后扩展检查就停了。检测靠轮询，所以新邮件到达 feed 后，大约在一个间隔内被发现。它监控的是当前浏览器配置文件默认登录的那个 Gmail 账号，不会同时监控多个 Google 账号。</p>

<h2>6. 测一遍，确认重要邮件真的会响</h2>
<p>别等真实客户来验证。先做两个测试：</p>
<ol>
  <li>用另一个账号给你监控的邮箱发一封信，等一个检查间隔，确认角标变化、所选提醒（声音、弹窗、新标签页或打开 Gmail）正常出现。</li>
  <li>发一封或触发一封平时会落进“更新”的邮件，比如收据或表单回复。如果分类标签页还开着、Gmail 又设的是“新邮件通知”，你会看到它没有提醒；这时改用 GmailBell 的“所有新邮件”，或者把分类标签页关掉。这一个测试，就是“希望它会响”和“确定它会响”的区别。</li>
</ol>
<p>其余问题在相关文章里：<a href="/zh/blog/gmail-real-time-notifications.html">不打开 Gmail 也能收提醒的四种方法</a>、<a href="/zh/blog/gmail-notifications-not-showing.html">通知完全不出现时怎么排查</a>、<a href="/zh/blog/gmail-work-hours-notifications.html">下班后怎么让 Gmail 提醒安静下来</a>。</p>
`
  },
  faq: {
    en: [
      {
        q: 'Why do I keep missing emails from new clients in Gmail?',
        a: 'Three Gmail defaults work against a first-time sender. With inbox categories on, New mail notifications cover only the Primary category. Important mail notifications rely on Gmail’s importance marking, which has no history for a new sender yet. And any filter that skips the inbox or marks mail as read removes the message from the unread Inbox that alerts depend on. Add a closed Gmail tab and the message never had a chance to ring.'
      },
      {
        q: 'How do I make Gmail notify me for every new email?',
        a: 'Turn off inbox category tabs (Settings → See all settings → Inbox → Inbox type: Default) and set Desktop notifications to New mail notifications on, then keep a Gmail tab open. If you want alerts with Gmail closed, or want to keep the category tabs, use a local checker such as GmailBell with reminder scope set to All new mail.'
      },
      {
        q: 'Can I get Gmail notifications for specific senders or labels only?',
        a: 'Gmail’s own desktop notifications cannot filter by sender or label; they only have the New mail and Important mail modes. Gmail filters can label a sender, but they cannot change what Gmail’s notifications cover. GmailBell filters by estimated category rather than sender or label. If you need sender-level routing, the workable options are forwarding matching mail with a filter to an address or client that has its own rules, or a desktop mail client with per-sender filters.'
      },
      {
        q: 'Do Gmail filters stop desktop notifications?',
        a: 'Yes, if the filter acts before the alert can fire. Skip the Inbox (Archive), Delete, and Mark as read all remove the message from the unread Inbox, so Gmail does not raise a desktop notification and an unread-feed notifier will not see it either. A filter that only applies a label, or also ticks Never send it to Spam, leaves alerts working.'
      },
      {
        q: 'Does GmailBell miss mail that Gmail sorts into Promotions or Updates?',
        a: 'No. GmailBell reads the unread Inbox feed, which contains the Inbox messages without splitting them by tab. With the default reminder scope All new mail, a message sorted into Updates still alerts. The optional Filter by category mode is what silences categories, and its categories are estimated locally, so GmailBell recommends keeping All new mail if you cannot miss anything.'
      },
      {
        q: 'How long after an email arrives does GmailBell alert?',
        a: 'GmailBell checks Gmail’s unread feeds on a timer: every 30 seconds by default, with one-, two-, and five-minute presets and custom intervals from 30 seconds to 24 hours. A new message is noticed within about one interval after it appears in the feed. The browser must be running; closing Chrome or Firefox stops checks.'
      }
    ],
    zh: [
      {
        q: '为什么总是漏掉新客户的邮件？',
        a: 'Gmail 有三个默认行为会为难第一次来信的人。开启收件箱分类时，“新邮件通知”只覆盖“主要”分类；“重要邮件通知”依赖 Gmail 的重要性标记，而新发件人还没有历史可学；任何“跳过收件箱”或“标为已读”的过滤器，都会把邮件移出提醒所依赖的未读收件箱。再加上 Gmail 页面没开，这封邮件就没有机会响。'
      },
      {
        q: '怎么让 Gmail 对每一封新邮件都提醒？',
        a: '关掉收件箱分类标签页（设置 → 查看所有设置 → 收件箱 → 收件箱类型：默认），把桌面通知设为“新邮件通知”，并保持一个 Gmail 标签页开着。如果你希望 Gmail 关着也提醒，或者想保留分类标签页，可以用 GmailBell 这类本地检查工具，把提醒范围设为“所有新邮件”。'
      },
      {
        q: '能不能只对指定发件人或标签的邮件提醒？',
        a: 'Gmail 自带桌面通知不能按发件人或标签过滤，只有“新邮件”和“重要邮件”两档。Gmail 过滤器可以给发件人打标签，但改不了 Gmail 通知覆盖的范围。GmailBell 按估算的分类过滤，不按发件人或标签。真要做到按发件人分流，可行的办法是用过滤器把匹配邮件转发到有自己规则的地址或客户端，或者用桌面邮件客户端的按发件人过滤。'
      },
      {
        q: 'Gmail 过滤器会让桌面通知失效吗？',
        a: '会，只要过滤器在提醒触发前改变邮件状态。“跳过收件箱（归档）”“删除”“标为已读”都会让邮件离开未读收件箱，Gmail 不会弹桌面通知，读未读 feed 的提醒工具也看不到它。只加标签、或额外勾选“永不将其发送到垃圾邮件”的过滤器，不影响提醒。'
      },
      {
        q: 'GmailBell 会漏掉被 Gmail 分到推广或更新的邮件吗？',
        a: '不会。GmailBell 读取未读收件箱 feed，里面是收件箱邮件，不按标签页拆分。默认提醒范围“所有新邮件”下，被分到“更新”的邮件照样会提醒。会静音某个分类的是可选的“按分类过滤”模式，而分类是本地估算的，所以 GmailBell 建议不能漏邮件时保持“所有新邮件”。'
      },
      {
        q: '邮件到达后，GmailBell 多久会提醒？',
        a: 'GmailBell 按定时器检查 Gmail 的未读 feed：默认每 30 秒一次，另有 1、2、5 分钟预设，自定义范围是 30 秒到 24 小时。新邮件出现在 feed 后，大约在一个检查间隔内被发现。浏览器必须开着，退出 Chrome 或 Firefox 后检查会停止。'
      }
    ]
  }
};
