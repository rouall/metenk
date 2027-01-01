const references = [
  {
    authors: 'Google',
    year: '2027',
    title: 'Turn Gmail notifications on or off',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/1075549',
    note: {
      en: 'Google’s instructions for Gmail’s built-in desktop notifications: the three settings are New mail notifications on, Important mail notifications on, and Mail notifications off. The page notes that with inbox categories on, “New mail” notifications cover only the Primary category, and that the browser must be allowed to show notifications.',
      zh: 'Google 对 Gmail 内置桌面通知的官方说明：设置里只有“新邮件通知”“重要邮件通知”“关闭邮件通知”三档；开启收件箱分类时，“新邮件通知”只覆盖“主要”分类；浏览器也必须被允许发送通知。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Forward mail to another account',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/10957',
    note: {
      en: 'Explains Gmail forwarding: add a forwarding address, enter the verification code Google sends to that address, then choose whether to keep a copy in Gmail. Filters can forward matching messages automatically.',
      zh: 'Gmail 自动转发设置说明：先添加转发地址并输入 Google 发到该地址的验证码，再选择是否在 Gmail 保留副本；过滤器也可以把符合条件的邮件自动转发出去。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Check Gmail through other email platforms',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/7126229',
    note: {
      en: 'Official IMAP/POP setup guide for third-party mail clients. Access goes through Google’s OAuth sign-in (or an app password where available); the client then downloads mailbox data to the device.',
      zh: '第三方邮件客户端通过 IMAP/POP 接入 Gmail 的官方设置说明：需要通过 Google 的 OAuth 登录授权（部分情况可用应用专用密码）；客户端会把邮件数据下载到本机。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Create rules to filter your emails',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/6579',
    note: {
      en: 'Gmail filter documentation: rules run on Gmail’s servers and can apply labels, skip the inbox (archive), delete, or forward matching messages, which changes what reaches the Inbox feed and triggers a notification.',
      zh: 'Gmail 过滤器官方文档：规则在 Gmail 服务器端执行，可以对匹配邮件加标签、跳过收件箱（归档）、删除或转发；这会改变哪些邮件进入收件箱并触发提醒。'
    }
  },
  {
    authors: 'Nottingham, M. (Ed.)',
    year: '2005',
    title: 'The Atom Syndication Format (RFC 4287)',
    venue: 'Internet Engineering Task Force',
    url: 'https://www.rfc-editor.org/rfc/rfc4287',
    note: {
      en: 'The IETF specification for Atom feeds. Gmail’s unread-inbox feed at mail.google.com/mail/feed/atom/ is an Atom document; a local notifier parses its entries (sender, subject, snippet, counts) inside the browser.',
      zh: 'IETF 的 Atom 聚合格式规范。Gmail 的未读收件箱 feed（mail.google.com/mail/feed/atom/）就是 Atom 文档；本地提醒工具在浏览器内解析其中的条目（发件人、主题、摘要、计数）。'
    }
  },
  {
    authors: 'Google Chrome Developers',
    year: '2027',
    title: 'Declare permissions',
    venue: 'Chrome Extensions Documentation',
    url: 'https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions',
    note: {
      en: 'Chrome’s documentation on extension permissions: host permissions grant access to matching origins such as https://mail.google.com/*, and Chrome lists what an extension can access before installation.',
      zh: 'Chrome 扩展权限官方文档：host permissions 让扩展可以访问匹配的站点来源（例如 https://mail.google.com/*），安装前 Chrome 会向用户展示扩展能够访问的内容。'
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
  },
  {
    authors: 'Mozilla',
    year: '2027',
    title: 'Push notifications in Firefox',
    venue: 'Mozilla Support',
    url: 'https://support.mozilla.org/en-US/kb/push-notifications-firefox',
    note: {
      en: 'Mozilla’s guide to website notification permissions in Firefox, including how to allow or block notifications per site and where the permission list lives in Settings.',
      zh: 'Mozilla 对 Firefox 网站通知权限的官方说明，包括如何按站点允许或阻止通知，以及权限列表在设置中的位置。'
    }
  },
  {
    authors: 'Microsoft',
    year: '2027',
    title: 'Notifications and Do Not Disturb in Windows',
    venue: 'Microsoft Support',
    url: 'https://support.microsoft.com/en-us/windows/experience/notifications-and-do-not-disturb-in-windows',
    note: {
      en: 'Official Windows notification settings: the global notification switch, per-app controls including banners, and Do Not Disturb, which can silence browser notifications.',
      zh: 'Windows 通知设置官方说明：全局通知开关、按应用控制通知（含横幅），以及会让浏览器通知静音的“请勿打扰”模式。'
    }
  },
  {
    authors: 'Apple',
    year: '2027',
    title: 'Change Notifications settings on Mac',
    venue: 'macOS User Guide',
    url: 'https://support.apple.com/guide/mac-help/change-notifications-settings-mh40583/mac',
    note: {
      en: 'Apple’s instructions for per-app notification permissions and alert styles on macOS, plus the Focus settings that can suppress banners.',
      zh: 'Apple 对 macOS 按应用通知权限、提醒样式的说明，以及可能压制通知横幅的“专注模式”设置。'
    }
  },
  {
    authors: 'Google Chrome Developers',
    year: '2027',
    title: 'Extension service worker lifecycle',
    venue: 'Chrome Extensions Documentation',
    url: 'https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle',
    note: {
      en: 'Describes how Manifest V3 extension service workers start, idle, and terminate; scheduled work uses chrome.alarms to wake them. An extension runs only while its browser is running.',
      zh: '说明 Manifest V3 扩展的 Service Worker 如何启动、空闲与终止；定时任务需借助 chrome.alarms 唤醒。浏览器没有运行时，扩展不会执行。'
    }
  }
];

export default {
  slug: 'gmail-real-time-notifications',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readingMinutes: { en: 12, zh: 10 },
  category: { en: 'Gmail & Email Workflow', zh: '邮件与工作流' },
  related: ['real-time-reminders', 'gmail-notifications-not-showing', 'prospective-memory'],
  product: 'gmailbell',
  references,
  title: {
    en: 'How to Get Real-Time Gmail Notifications Without Keeping Gmail Open',
    zh: '不一直开着 Gmail，怎么实时收到新邮件提醒？4 种方法对比与设置'
  },
  description: {
    en: 'Gmail’s own desktop notifications only work while Gmail is open. Compare four ways to get new-mail alerts with Gmail closed — local browser extension, desktop mail client, filter forwarding, or keeping a tab open — with setup steps, limits, and a permission checklist.',
    zh: 'Gmail 自带的桌面通知只在 Gmail 开着时有效。本文对比 4 种不打开 Gmail 也能收新邮件提醒的方法（本地浏览器扩展、桌面邮件客户端、过滤器转发、继续开着标签页），给出设置步骤、延迟与隐私边界，以及安装任何 Gmail 扩展前的权限核查清单。'
  },
  keywords: {
    en: [
      'gmail notifications without keeping gmail open',
      'gmail new mail alert without tab open',
      'gmail desktop notifications when closed',
      'gmail real time notifications',
      'gmail notifier extension',
      'gmail new mail alert chrome',
      'gmail new mail alert firefox',
      'gmail new mail notification sound',
      'gmailbell'
    ],
    zh: [
      'gmail 新邮件提醒',
      '不打开 gmail 收邮件提醒',
      'gmail 实时提醒',
      'gmail 桌面通知',
      'gmail 新邮件提醒 扩展',
      'gmail 通知 不打开网页',
      'gmail 邮件提醒 插件',
      'gmail 新邮件声音提醒',
      'gmailbell'
    ]
  },
  summary: {
    en: [
      'Gmail’s built-in desktop notifications require Gmail to be open in a browser tab or window; close it and alerts stop. That is how the feature is designed, not a bug.',
      'Four workable options exist: keep Gmail open, use a desktop mail client over IMAP, forward new mail to another address, or install a browser extension that checks Gmail locally (GmailBell polls every 30 seconds by default).',
      'The options differ on where mail content goes. A local extension reads Gmail’s unread feed in your browser; forwarding sends full messages to another address or service; a mail client downloads mail to your device.',
      'Before installing any Gmail notifier, check that it never asks for your Google password, what site permissions it requests, and whether it sends data to its own servers.'
    ],
    zh: [
      'Gmail 自带的桌面通知要求 Gmail 在浏览器标签页或窗口中保持打开；关掉页面，提醒就停止。这是它的设计方式，不是故障。',
      '不打开 Gmail 也能收提醒的办法有 4 种：继续开着 Gmail、用桌面邮件客户端通过 IMAP 收信、用过滤器把新邮件转发到另一个地址、装一个在浏览器本地检查 Gmail 的扩展（GmailBell 默认每 30 秒检查一次）。',
      '几种方案的关键差别在邮件内容去了哪里：本地扩展在浏览器里读取 Gmail 的未读 feed；转发会把完整邮件发给另一个地址或服务；桌面客户端会把邮件下载到本机。',
      '安装任何 Gmail 提醒工具前，先确认它不会索要 Google 密码、申请了哪些站点权限、是否把数据发往自己的服务器。'
    ]
  },
  body: {
    en: `<p>Short answer: Gmail’s own desktop notifications only appear while Gmail is open in a browser tab or window. To get an alert on your computer with Gmail closed, you have four realistic choices: keep Gmail open anyway, use a desktop mail client connected over IMAP, forward new mail to another address with a Gmail filter, or install a browser extension that checks Gmail locally. GmailBell, the extension we develop, takes the fourth route and checks every 30 seconds by default.</p>
<p>The four options are not equivalent. They differ in whether your mail content leaves Gmail, whether anything has to stay running, and how long an alert can be delayed. This guide compares them on those points, gives step-by-step setup for Gmail’s built-in notifications and for GmailBell, and ends with a permission checklist to run before installing any Gmail extension.</p>

<h2>1. What “real-time” means for Gmail on a computer</h2>
<p>On a phone, the Gmail app receives push notifications from Google’s servers even when the app is closed. On a computer browser, the web version of Gmail has no such channel available to extensions. Gmail’s own desktop notifications work because the open Gmail page keeps a connection to Google and asks the browser to display a system notification when something arrives <a href="#ref-1">[1]</a>. Close that page, and there is nothing left to raise the alert.</p>
<p>A browser extension cannot subscribe to a private Gmail push feed. What it can do is check on a timer. GmailBell asks Gmail’s Atom unread feed for Inbox and Spam every 30 seconds by default, compares the entries with what it saw last time, and alerts only when something new appears <a href="#ref-5">[5]</a>. That is polling, not push. In practice, a new message is noticed within about one check interval after it shows up in the feed. When a Gmail tab is open, GmailBell’s content script also reads the live unread count from the page, so the badge matches what Gmail displays.</p>
<p>Forwarding is the one option that runs on Google’s servers rather than on your computer, so it works with every browser closed <a href="#ref-2">[2]</a>. That difference matters if you need alerts outside working hours or while your computer is off.</p>

<h2>2. Method 1: Gmail’s built-in desktop notifications</h2>
<p>This is the simplest route if Gmail already stays open in a pinned tab all day. It costs nothing and shows the sender and subject in a system notification.</p>
<ol>
  <li>Open Gmail in Chrome, Edge, or Firefox and sign in.</li>
  <li>Click the gear icon, then <strong>See all settings</strong>.</li>
  <li>Stay on the <strong>General</strong> tab and scroll to <strong>Desktop notifications</strong>.</li>
  <li>Choose <strong>New mail notifications on</strong> or <strong>Important mail notifications on</strong>.</li>
  <li>Scroll to the bottom and click <strong>Save Changes</strong>. If the browser asks whether Gmail may show notifications, choose Allow.</li>
</ol>
<p>Two limits catch people out. First, if inbox categories are turned on, <strong>New mail notifications on</strong> only alerts you for messages in the <strong>Primary</strong> category; Social, Promotions, Updates, and Forums stay silent <a href="#ref-1">[1]</a>. Second, <strong>Important mail notifications on</strong> alerts only for messages Gmail’s importance system marks as important, which is not the same as all new mail <a href="#ref-1">[1]</a>. Filters that skip the inbox also keep mail out of the Inbox feed, so it will not trigger a desktop notification <a href="#ref-4">[4]</a>.</p>
<p>Beyond that, the alert depends on two more layers: the browser has to be allowed to notify for mail.google.com <a href="#ref-7">[7]</a> <a href="#ref-8">[8]</a>, and the operating system has to allow the browser to show banners. On Windows, Do Not Disturb or per-app settings can silence Chrome or Firefox <a href="#ref-9">[9]</a>; on macOS, Focus modes and per-app notification settings do the same <a href="#ref-10">[10]</a>. We cover those layers one by one in <a href="/blog/gmail-notifications-not-showing.html">Gmail desktop notifications not showing</a>.</p>

<h2>3. Method 2: A desktop mail client over IMAP</h2>
<p>Thunderbird, Apple Mail, Outlook, and similar clients can connect to Gmail through IMAP and keep checking while they run. You do not need a Gmail tab open, and the client can show a system notification when new mail arrives.</p>
<p>Setup goes through Google’s OAuth sign-in rather than typing your Gmail password into the client’s IMAP fields; an app password is an option only where Google still offers it for accounts with 2-Step Verification <a href="#ref-3">[3]</a>. Once connected, the client syncs mailbox data to your device, and how much it downloads depends on its sync settings.</p>
<p>What you gain: alerts with Gmail closed, access to mail offline, and support for several accounts in one place. What you accept: a second place where mail is stored, a heavier application that has to stay running, and setup that takes more than a few clicks. If you already use a mail client for work, this is often the least disruptive option.</p>

<h2>4. Method 3: Forward new mail with a Gmail filter</h2>
<p>Gmail filters run on Google’s servers. A filter can forward matching messages to another address, and it keeps working when your computer is off <a href="#ref-2">[2]</a> <a href="#ref-4">[4]</a>.</p>
<ol>
  <li>In Gmail, open <strong>Settings → See all settings → Forwarding and POP/IMAP</strong>.</li>
  <li>Click <strong>Add a forwarding address</strong>, enter the destination, and enter the verification code Google sends to that address.</li>
  <li>Go to <strong>Filters and Blocked Addresses</strong>, create a filter, and choose <strong>Forward it to</strong> the verified address.</li>
</ol>
<p>The privacy trade-off is the largest of the four methods. Forwarding sends the full message, including attachments, to another mailbox or automation service, which can read it. If the destination is a chat bot or a webhook service, a third party now handles your mail content. Google Workspace administrators can also restrict external forwarding for work accounts. Latency depends on the destination: a second mailbox may alert within seconds, while some automation services batch or delay delivery.</p>

<h2>5. Method 4: A browser extension that checks Gmail locally</h2>
<p>This is the option GmailBell was built for, so we will describe its actual mechanics and limits rather than market claims.</p>
<p>You install the extension in Chrome, Edge, or a Firefox build and stay signed in to Gmail in that browser profile. The extension holds no password and runs no server. A background service worker wakes on an alarm, fetches the small Atom unread feeds for Inbox and Spam using the browser’s existing Gmail session, and compares the entries with the previous check <a href="#ref-5">[5]</a> <a href="#ref-11">[11]</a>. When a new message appears, it updates the toolbar badge, adds the message to its recent list, and raises whichever alert style you selected.</p>
<p>Its permissions are narrow: the Chrome build requests storage, alarms, offscreen audio, and host access to <code>https://mail.google.com/*</code> only; the Firefox build requests storage, alarms, context menus, and the same Gmail host. It does not request the cookies permission, does not read cookie values, and does not store message bodies <a href="#ref-6">[6]</a>. What it does read from the feed is the unread count plus each entry’s sender, subject, and snippet, which is what the recent list and optional preview display.</p>
<p>Alerts are configurable rather than one fixed popup. You can show the unread count on the icon, choose sound only, a new tab, a popup, or opening Gmail directly, pick from several ringtones including a spoken “You have new mail” voice, set volume and ring duration, enable a gentle window shake, and turn off message previews when you share your screen. Do Not Disturb hours mute notifications and sounds while the badge keeps updating. Category filtering lets you silence Social, Promotions, Updates, Forums, or Spam; categories are estimated locally from sender, subject, and snippet, not copied from Gmail’s official labels, so estimates can occasionally be wrong. “Ignore old unread” restricts alerts to mail that arrives after you switch it on.</p>
<p>The limits are just as important. The browser must be running: an installed extension does nothing after you quit Chrome or Firefox, and computer sleep pauses everything <a href="#ref-11">[11]</a>. It monitors the Gmail account your browser profile is signed in to by default, not several Google accounts at once. Detection is polling, so the default 30-second interval means a delay of up to roughly 30 seconds, and Gmail’s own feed can lag a little behind the web interface. If your Gmail session expires, the extension reports that you need to sign in again.</p>

<h2>6. The four methods side by side</h2>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Method</th><th>Gmail tab must stay open</th><th>What must stay running</th><th>Where mail content goes</th><th>Alert with browser closed</th></tr>
    </thead>
    <tbody>
      <tr><td>Gmail built-in desktop notifications</td><td>Yes</td><td>Browser with Gmail open</td><td>Stays in Gmail and the browser</td><td>No</td></tr>
      <tr><td>Desktop mail client over IMAP</td><td>No</td><td>Mail client</td><td>Downloaded to your device</td><td>No, unless the client keeps running in the background</td></tr>
      <tr><td>Gmail filter forwarding</td><td>No</td><td>Nothing on your computer</td><td>Sent to another mailbox or service</td><td>Yes</td></tr>
      <tr><td>Local browser extension (GmailBell)</td><td>No</td><td>Browser</td><td>Read locally in the browser; no upload</td><td>No</td></tr>
      <tr><td>Gmail mobile app (for comparison)</td><td>No</td><td>Phone with Google services</td><td>Google’s app on your phone</td><td>Yes, on the phone only</td></tr>
    </tbody>
  </table>
</div>
<p>Latency also differs. Gmail’s built-in alerts arrive as soon as the open page receives the message. GmailBell notices new mail within its check interval, 30 seconds by default. Forwarding is usually quick but depends on the receiving service. A mail client follows its own sync schedule, which is typically near-instant over IMAP IDLE but can be configured to check less often.</p>

<h2>7. Setting up GmailBell step by step</h2>
<ol>
  <li><strong>Install it.</strong> Use the Chrome Web Store or Microsoft Edge Add-ons listing linked from the <a href="/gmailbell.html">GmailBell page</a>. A Firefox build exists; check the product page for its current store status.</li>
  <li><strong>Stay signed in to Gmail in that browser profile.</strong> You do not need to keep a Gmail tab open, but the profile must have a live Gmail session. If you use several browser profiles, install it in the profile that holds the Gmail account you care about.</li>
  <li><strong>Pin the icon and open the panel.</strong> The popup shows the unread count, recent unread mail, a check-now button, and quick switches for sound and Do Not Disturb.</li>
  <li><strong>Set the check interval.</strong> Open Settings and choose every 30 seconds, 1 minute, 2 minutes, 5 minutes, or a custom value between 30 seconds and 86,400 seconds. Thirty seconds is a sensible default; a longer interval reduces background requests if you only want a rough nudge.</li>
  <li><strong>Choose the alert style.</strong> Pick sound only, new tab, popup, or open Gmail directly. Then choose a ringtone (or Silent), set volume and ring duration, and decide whether to keep the shake animation and message previews. Turn previews off if you present your screen often.</li>
  <li><strong>Decide what deserves an interruption.</strong> Set Do Not Disturb hours for evenings and focus blocks, keep “All new mail” or filter by category, choose Inbox or Inbox + Spam for the unread count, and turn on “Ignore old unread” if your inbox already has unread mail you do not want announced.</li>
  <li><strong>Test it before relying on it.</strong> Click Preview ringtone in Settings, then send a message from another account and wait one interval. Check that the badge changes and the chosen alert appears.</li>
  <li><strong>Keep the browser running.</strong> Closing the browser stops checks, and computer sleep stops everything. If you need alerts while the machine is asleep or the browser is closed, combine this with the mobile app or forwarding instead.</li>
</ol>
<p>Two details are easy to miss. A “sound only” style with the Silent ringtone produces no audible alert; GmailBell guards against the worst combination, but the settings still let you choose silence. And category filtering affects ringing and reminders only: unchecked categories still update the badge and recent list quietly, so you can review them later without being interrupted.</p>

<h2>8. A permission checklist before installing any Gmail notifier</h2>
<p>An extension that can see your inbox is a serious trust decision. These checks take a minute and apply to GmailBell as much as to any competitor.</p>
<ul>
  <li><strong>It should never ask for your Google password.</strong> A legitimate browser notifier reuses the signed-in Gmail session or uses Google’s OAuth consent screen. A password box inside an extension or on a random website is a red flag.</li>
  <li><strong>Read the permission warning.</strong> Host access to <code>https://mail.google.com/*</code> is expected for a Gmail notifier; “read and change all your data on all websites” is much broader than the job needs <a href="#ref-6">[6]</a>. Be aware that Gmail host access still lets an extension read or modify the Gmail page while it is open, which is why the privacy policy and the developer’s track record matter.</li>
  <li><strong>Check whether a server is involved.</strong> A local checker reads Gmail inside your browser and uploads nothing. Forwarding and cloud automation services necessarily receive your mail. Both can be reasonable choices; the problem is when a listing claims “local” while its privacy policy describes uploading message contents.</li>
  <li><strong>Look for cookie access and remote code.</strong> GmailBell does not request the cookies permission, does not read cookie values, stores no message bodies, and runs no remote code or analytics. Other extensions may differ; the store listing and privacy policy should say so plainly.</li>
  <li><strong>Work or school accounts need one more check.</strong> Google Workspace administrators can block extensions, forwarding, or IMAP. If GmailBell or another method silently fails on a work account, ask your IT administrator before troubleshooting further.</li>
</ul>

<h2>9. Which method fits your situation</h2>
<ul>
  <li><strong>You already keep a Gmail tab pinned all day:</strong> Gmail’s built-in desktop notifications are enough. Turn them on, allow browser and system notifications, and check the Primary-category and important-mail rules.</li>
  <li><strong>You want desktop alerts with Gmail closed, and you prefer mail to stay on your computer:</strong> a local browser extension such as GmailBell fits, with the browser running.</li>
  <li><strong>You already use Thunderbird, Apple Mail, or Outlook:</strong> add Gmail over IMAP and let the client notify you. It handles several accounts and offline mail better than a browser extension.</li>
  <li><strong>Your computer or browser is often off, and you accept that another service sees your mail:</strong> a Gmail filter forwarding to a mailbox or automation you control is the only option that runs server-side.</li>
  <li><strong>You need alerts on your phone:</strong> use the Gmail mobile app; none of the desktop methods replace it.</li>
</ul>
<p>If you choose the extension route, the next practical question is why an alert sometimes fails to appear at all. We cover the five layers where Gmail notifications get lost, from Gmail settings to Windows and macOS Focus modes, in <a href="/blog/gmail-notifications-not-showing.html">Gmail desktop notifications not showing</a>. For the attention argument behind replacing constant inbox checking with alerts, see <a href="/blog/real-time-reminders.html">The smart way to use real-time reminders</a>.</p>
`,
    zh: `<p>先给结论：Gmail 自带的桌面通知只在 Gmail 打开于浏览器标签页或窗口时才会出现。想在 Gmail 关着的时候也在电脑上收到提醒，实际可选的路只有 4 条：继续开着 Gmail；用桌面邮件客户端通过 IMAP 收信；用 Gmail 过滤器把新邮件转发到另一个地址；或者装一个在浏览器本地检查 Gmail 的扩展。我们自己开发的 GmailBell 走第四条路，默认每 30 秒检查一次。</p>
<p>这 4 种方式并不等价。差别在三个地方：邮件内容会不会离开 Gmail、有没有程序必须一直运行、提醒最多可能延迟多久。下面按这三点做对比，并给出 Gmail 自带通知和 GmailBell 的具体设置步骤，最后附一份安装任何 Gmail 扩展前都应该过一遍的权限核查清单。</p>

<h2>1. 电脑上的“实时”到底是什么意思</h2>
<p>手机上，Gmail App 能从 Google 服务器收到推送，App 没开也能弹通知。到了电脑浏览器，Gmail 网页版并没有给扩展开放这样的推送通道。Gmail 自带的桌面通知之所以能工作，是因为打开的 Gmail 页面自己保持着与 Google 的连接，新邮件到达时由页面请求浏览器弹出系统通知 <a href="#ref-1">[1]</a>。把这个页面关掉，就没有东西负责触发提醒了。</p>
<p>浏览器扩展无法订阅 Gmail 的私有推送源，它能做的是定时检查。GmailBell 默认每 30 秒读取一次 Gmail 收件箱和垃圾邮件的 Atom 未读 feed，与上一次看到的内容比对，只有出现新条目才提醒 <a href="#ref-5">[5]</a>。这是轮询，不是推送。实际效果是：新邮件出现在 feed 后，大约在一个检查间隔内被发现。打开 Gmail 标签页时，GmailBell 的内容脚本还会从页面读取实时未读数，让图标角标与 Gmail 显示的数字一致。</p>
<p>转发是唯一在 Google 服务器端执行、而不是在你电脑上执行的方案，所以浏览器全关也能工作 <a href="#ref-2">[2]</a>。如果你需要在下班后或电脑关机时也能收到提醒，这个差别很关键。</p>

<h2>2. 方法一：Gmail 自带的桌面通知</h2>
<p>如果你本来就整天把一个 Gmail 标签页固定在浏览器里，这是最省事的方案：免费，系统通知里能直接看到发件人和主题。</p>
<ol>
  <li>在 Chrome、Edge 或 Firefox 里打开 Gmail 并登录。</li>
  <li>点右上角齿轮图标，选择<strong>查看所有设置</strong>。</li>
  <li>留在<strong>常规</strong>标签页，向下滚动到<strong>桌面通知</strong>。</li>
  <li>选择<strong>新邮件通知</strong>或<strong>重要邮件通知</strong>。</li>
  <li>滚动到页面底部点<strong>保存更改</strong>。浏览器询问是否允许 Gmail 发送通知时，选允许。</li>
</ol>
<p>有两个容易踩的坑。第一，如果开启了收件箱分类，<strong>新邮件通知</strong>只会提醒“主要”分类里的邮件，社交、推广、更新、论坛四类不会弹通知 <a href="#ref-1">[1]</a>。第二，<strong>重要邮件通知</strong>只提醒被 Gmail 重要性系统标记为重要的邮件，不等于所有新邮件 <a href="#ref-1">[1]</a>。另外，设置了“跳过收件箱（归档）”的过滤器会让邮件根本不进收件箱，也就不会触发桌面通知 <a href="#ref-4">[4]</a>。</p>
<p>再往外一层，通知还要经过浏览器和系统两道门：浏览器必须被允许为 mail.google.com 显示通知 <a href="#ref-7">[7]</a> <a href="#ref-8">[8]</a>，操作系统必须允许浏览器弹横幅。Windows 的“请勿打扰”或按应用的通知开关可以让 Chrome、Firefox 静音 <a href="#ref-9">[9]</a>；macOS 的专注模式和按应用通知设置同理 <a href="#ref-10">[10]</a>。这两层怎么逐项排查，放在<a href="/zh/blog/gmail-notifications-not-showing.html">《Gmail 桌面通知不弹出？逐项排查》</a>里。</p>

<h2>3. 方法二：桌面邮件客户端通过 IMAP 收信</h2>
<p>Thunderbird、Apple Mail、Outlook 这类客户端可以通过 IMAP 连接 Gmail，只要客户端在运行就会持续检查新邮件。不需要开着 Gmail 网页，客户端也能弹系统通知。</p>
<p>添加账号时走的是 Google 的 OAuth 登录授权，而不是把 Gmail 密码直接填进 IMAP 密码框；应用专用密码只在账号开启了两步验证且 Google 仍提供该选项时可用 <a href="#ref-3">[3]</a>。连接成功后，客户端会把邮件数据同步到本机，具体下载多少取决于客户端的同步设置。</p>
<p>好处是：Gmail 关着也能提醒，能离线看信，一个客户端可以管理多个账号。代价是：本机多了一份邮件数据，要多开一个常驻程序，配置也比点几下复杂。如果你工作本来就用邮件客户端，这通常是最不折腾的选择。</p>

<h2>4. 方法三：用 Gmail 过滤器把新邮件转发出去</h2>
<p>Gmail 过滤器在 Google 服务器上执行，可以把符合条件的邮件转发到另一个地址，电脑关机也照样工作 <a href="#ref-2">[2]</a> <a href="#ref-4">[4]</a>。</p>
<ol>
  <li>在 Gmail 打开<strong>设置 → 查看所有设置 → 转发和 POP/IMAP</strong>。</li>
  <li>点<strong>添加转发地址</strong>，填入目标地址，再输入 Google 发到该地址的验证码完成确认。</li>
  <li>到<strong>过滤器和已封锁的地址</strong>新建过滤器，选择<strong>将其转发给</strong>已验证的地址。</li>
</ol>
<p>它的隐私代价是 4 种方法里最大的。转发会把完整邮件连同附件发到另一个邮箱或自动化服务，对方能读到内容。如果目标是一个聊天机器人或 Webhook 服务，等于把邮件内容交给了第三方处理。Google Workspace 管理员也可以限制工作账号对外转发。延迟则取决于接收端：另一个邮箱通常几秒内提醒，某些自动化服务会批量处理或延迟投递。</p>

<h2>5. 方法四：在浏览器本地检查 Gmail 的扩展</h2>
<p>这是 GmailBell 针对的场景，下面只讲它实际怎么工作、边界在哪，不做宣传话术。</p>
<p>在 Chrome、Edge 或 Firefox 版里安装扩展，并让这个浏览器配置文件保持登录 Gmail。扩展不保存密码，也没有自己的服务器。后台 Service Worker 按闹钟唤醒，用浏览器现有的 Gmail 会话读取收件箱和垃圾邮件那两个很小的 Atom 未读 feed，再与上一次检查结果比对 <a href="#ref-5">[5]</a> <a href="#ref-11">[11]</a>。发现新邮件后，它更新工具栏角标、把邮件加进最近列表，并按你选的提醒方式发出提示。</p>
<p>权限申请得很窄：Chrome 版只要 storage、alarms、offscreen 音频，以及仅限 <code>https://mail.google.com/*</code> 的站点访问；Firefox 版要 storage、alarms、右键菜单和同一个 Gmail 站点权限。它没有申请 cookies 权限，不读取 cookie 值，也不存储邮件正文 <a href="#ref-6">[6]</a>。它从 feed 里读取的是未读数量，以及每条邮件的发件人、主题和摘要，用来显示最近列表和可选的邮件预览。</p>
<p>提醒方式可以调，不是固定一个弹窗：可以在图标上显示未读数，选仅声音、新标签页、弹窗或直接打开 Gmail；铃声有多种，包括会念出“你有新邮件”的语音；音量和响铃时长可调；可以开启窗口轻微抖动；投屏时可以关掉邮件详情预览。免打扰时段会把通知和声音静音，但角标照常更新。分类过滤可以让你关掉社交、推广、更新、论坛或垃圾邮件的提醒；分类是根据发件人、主题和摘要在本地估算的，不是 Gmail 官方标签，偶尔会估错。“忽略旧未读”打开后，只提醒开启之后新到的邮件。</p>
<p>限制同样要说清楚。浏览器必须开着：退出 Chrome 或 Firefox 后，装好的扩展什么也不做；电脑睡眠时所有检查都会暂停 <a href="#ref-11">[11]</a>。它监控的是当前浏览器配置文件默认登录的那个 Gmail 账号，不会把多个 Google 账号合成一个列表。检测靠轮询，默认 30 秒间隔意味着最多大约 30 秒的延迟，而 Gmail 的 feed 本身也可能比网页界面稍慢一点。Gmail 登录过期后，扩展会提示需要重新登录。</p>

<h2>6. 四种方法放在一起对比</h2>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>方法</th><th>Gmail 标签页要一直开着</th><th>什么必须保持运行</th><th>邮件内容去了哪里</th><th>浏览器关闭时能提醒</th></tr>
    </thead>
    <tbody>
      <tr><td>Gmail 自带桌面通知</td><td>是</td><td>开着 Gmail 的浏览器</td><td>留在 Gmail 和浏览器里</td><td>不能</td></tr>
      <tr><td>桌面邮件客户端（IMAP）</td><td>不用</td><td>邮件客户端</td><td>下载到你的设备</td><td>不能，除非客户端常驻后台</td></tr>
      <tr><td>Gmail 过滤器转发</td><td>不用</td><td>电脑上什么都不用开</td><td>发到另一个邮箱或服务</td><td>能</td></tr>
      <tr><td>本地浏览器扩展（GmailBell）</td><td>不用</td><td>浏览器</td><td>在浏览器本地读取，不上传</td><td>不能</td></tr>
      <tr><td>Gmail 手机 App（作对照）</td><td>不用</td><td>手机与 Google 服务</td><td>手机上的 Google 应用</td><td>能，但只在手机上</td></tr>
    </tbody>
  </table>
</div>
<p>延迟也不一样。Gmail 自带通知在打开的页面收到邮件时立刻出现。GmailBell 在一个检查间隔内发现新邮件，默认 30 秒。转发通常很快，但取决于接收端服务。邮件客户端按自己的同步策略走，IMAP IDLE 下通常接近即时，也可以配置成较长间隔检查。</p>

<h2>7. 在 GmailBell 里一步步设置</h2>
<ol>
  <li><strong>安装。</strong>从 <a href="/zh/gmailbell.html">GmailBell 产品页</a>上的 Chrome 应用商店或 Microsoft Edge 加载项链接安装。Firefox 版已构建，商店上架状态以产品页为准。</li>
  <li><strong>在这个浏览器配置文件里保持登录 Gmail。</strong>不需要留着 Gmail 标签页，但这个配置文件里要有有效的 Gmail 会话。如果你用多个浏览器配置文件，把它装在你真正关心的那个 Gmail 账号所在的环境。</li>
  <li><strong>固定图标并打开面板。</strong>弹窗里能看到未读数、最近未读邮件、立即检查按钮，以及声音和免打扰的快捷开关。</li>
  <li><strong>设检查间隔。</strong>打开设置，可选每 30 秒、1 分钟、2 分钟、5 分钟，或 30 秒到 86,400 秒之间的自定义值。30 秒是合理的默认值；如果你只需要大致提醒一下，拉长间隔可以减少后台请求。</li>
  <li><strong>选提醒方式。</strong>选仅声音、新标签页、弹窗或直接打开 Gmail，再选铃声（或静音）、音量和响铃时长，决定要不要保留抖动和邮件详情预览。经常投屏演示的话把预览关掉。</li>
  <li><strong>决定哪些邮件值得打断你。</strong>给晚上和专注时段设免打扰；提醒范围保持“所有新邮件”或按分类过滤；未读数选收件箱或收件箱加垃圾邮件；如果收件箱里已经有不想被播报的旧未读，打开“忽略旧未读”。</li>
  <li><strong>依赖它之前先测一次。</strong>在设置里点“预览铃声”，然后用另一个账号给自己发封邮件，等一个检查间隔，确认角标变化、所选提醒方式正常出现。</li>
  <li><strong>保持浏览器运行。</strong>关掉浏览器检查就停了，电脑睡眠则全部暂停。如果机器睡眠或浏览器关闭时也必须收到提醒，请搭配手机 App 或转发方案一起用。</li>
</ol>
<p>有两个细节容易被忽略。选“仅声音”但又把铃声设为静音，结果是完全没有可听见的提醒；GmailBell 会拦住最糟的组合，但设置里仍然允许你选择无声。另外，分类过滤只影响响铃和提醒：没勾选的分类仍然会安静地更新角标和最近列表，方便你事后查看而不被打断。</p>

<h2>8. 安装任何 Gmail 提醒工具前的权限核查清单</h2>
<p>一个能看到收件箱的扩展，值得花一分钟核查。下面这些检查对 GmailBell 和任何同类产品都适用。</p>
<ul>
  <li><strong>不应该索要 Google 密码。</strong>正当的浏览器提醒工具要么复用已登录的 Gmail 会话，要么走 Google 的 OAuth 授权页。扩展里或陌生网页上出现密码输入框，就是危险信号。</li>
  <li><strong>读清楚权限提示。</strong>Gmail 提醒工具申请 <code>https://mail.google.com/*</code> 的站点权限是合理的；申请“读取和更改所有网站上的所有数据”就远远超出需要了 <a href="#ref-6">[6]</a>。同时要明白，拥有 Gmail 站点权限的扩展在 Gmail 页面打开时确实有能力读取或修改页面内容，所以隐私政策和开发者的可信度很重要。</li>
  <li><strong>确认有没有服务器参与。</strong>本地检查工具在浏览器内读 Gmail，不上传数据；转发和云端自动化服务必然会收到你的邮件。两者都可以是合理选择，问题在于宣传说“本地”而隐私政策里写着上传邮件内容。</li>
  <li><strong>留意 cookie 权限和远程代码。</strong>GmailBell 没有申请 cookies 权限，不读 cookie 值，不存邮件正文，也没有远程代码或统计脚本。其他扩展未必如此，商店说明和隐私政策应该写清楚。</li>
  <li><strong>工作或学校账号多查一项。</strong>Google Workspace 管理员可以禁止扩展、转发或 IMAP。如果工作账号上 GmailBell 或其他方法悄无声息地失效，先问 IT 管理员，再继续排查。</li>
</ul>

<h2>9. 你该选哪种</h2>
<ul>
  <li><strong>本来就整天固定着一个 Gmail 标签页：</strong>Gmail 自带桌面通知就够了。打开它，允许浏览器和系统通知，注意“主要分类”和“仅重要邮件”这两条规则。</li>
  <li><strong>想关掉 Gmail 也收桌面提醒，并且希望邮件留在这台电脑上：</strong>用 GmailBell 这类本地浏览器扩展，保持浏览器运行。</li>
  <li><strong>本来就在用 Thunderbird、Apple Mail 或 Outlook：</strong>通过 IMAP 把 Gmail 加进去，让客户端提醒。多账号和离线邮件它比浏览器扩展更顺手。</li>
  <li><strong>电脑或浏览器经常关着，也接受另一个服务看到邮件：</strong>用 Gmail 过滤器转发到你控制的邮箱或自动化服务，这是唯一在服务器端执行的方案。</li>
  <li><strong>需要在手机上收到提醒：</strong>用 Gmail 手机 App，桌面上的任何方案都替代不了它。</li>
</ul>
<p>如果选扩展这条路，下一个实际问题就是：为什么有时候提醒根本没弹出来。我们把 Gmail 通知可能丢失的五层原因，从 Gmail 设置到 Windows、macOS 的专注模式，逐项写在<a href="/zh/blog/gmail-notifications-not-showing.html">《Gmail 桌面通知不弹出？逐项排查》</a>里。关于为什么要把反复查收件箱换成提醒，可以看<a href="/zh/blog/real-time-reminders.html">《省得你一次次去看：实时提醒的聪明用法》</a>。</p>
`
  },
  faq: {
    en: [
      {
        q: 'Can I get Gmail notifications without keeping Gmail open?',
        a: 'Yes. A browser extension that checks Gmail locally (such as GmailBell) can alert you with Gmail closed, as long as the browser is running and you are signed in to Gmail in that browser profile. A desktop mail client or a Gmail forwarding rule also works without Gmail open. Gmail’s own desktop notifications do not.'
      },
      {
        q: 'Can I get Gmail alerts when the browser is completely closed?',
        a: 'Not with a browser extension. Extensions only run while their browser is running. For alerts with the browser closed, use the Gmail mobile app, a desktop mail client that stays running, or a Gmail filter that forwards mail to another address or automation service. Forwarding runs on Gmail’s servers, but the receiving service sees the full message.'
      },
      {
        q: 'Does GmailBell need my Gmail password?',
        a: 'No. GmailBell reuses the Gmail session already signed in inside your browser profile. It never asks for your Google password and does not read cookie values. If that Gmail session expires or you sign out, the extension reports that a sign-in is needed instead of prompting for credentials.'
      },
      {
        q: 'How fast is a GmailBell alert, and why is it not instant?',
        a: 'GmailBell checks Gmail’s unread Inbox and Spam feeds on a timer: every 30 seconds by default, with 1-, 2-, and 5-minute presets and custom intervals from 30 seconds to 24 hours. A new message is therefore noticed within roughly one interval after it appears in the feed, not the millisecond it reaches Gmail’s servers. When a Gmail tab is open, GmailBell also reads the live unread count from the page.'
      },
      {
        q: 'Will GmailBell mark messages as read, delete them, or change my mailbox?',
        a: 'No. It reads the unread count and recent entries (sender, subject, snippet) and shows them in its panel. It does not modify, delete, archive, or mark messages as read. Turning on “Ignore old unread” only changes what the extension displays and alerts on; Gmail itself is untouched.'
      },
      {
        q: 'Does GmailBell work with several Gmail accounts?',
        a: 'It monitors the Gmail account your browser profile is signed in to by default. It does not combine several Google accounts into one list. If you need alerts for multiple accounts, a desktop mail client with several accounts configured, or separate browser profiles, is a better fit.'
      }
    ],
    zh: [
      {
        q: '不打开 Gmail 也能收到新邮件提醒吗？',
        a: '可以。用本地检查 Gmail 的浏览器扩展（例如 GmailBell），只要浏览器在运行、这个浏览器配置文件里已登录 Gmail，即使关掉 Gmail 标签页也会提醒。桌面邮件客户端或 Gmail 转发规则同样不需要开着 Gmail。Gmail 自带的桌面通知做不到。'
      },
      {
        q: '浏览器完全关闭时还能收到 Gmail 提醒吗？',
        a: '浏览器扩展不行，扩展只在浏览器运行时工作。浏览器关闭时仍要提醒，可以用手机上的 Gmail App、常驻运行的桌面邮件客户端，或者用 Gmail 过滤器把邮件转发到另一个地址或自动化服务。转发在 Gmail 服务器端执行，但接收方会看到完整邮件内容。'
      },
      {
        q: 'GmailBell 需要我的 Gmail 密码吗？',
        a: '不需要。GmailBell 复用浏览器配置文件里已登录的 Gmail 会话，不会索要 Google 密码，也不读取 cookie 值。如果 Gmail 登录过期或你退出了账号，扩展会提示需要先登录 Gmail，而不是弹出密码框。'
      },
      {
        q: 'GmailBell 的提醒有多快？为什么不是瞬间到达？',
        a: 'GmailBell 按定时器检查 Gmail 的未读收件箱与垃圾邮件 feed：默认每 30 秒一次，另有 1、2、5 分钟预设，自定义范围是 30 秒到 24 小时。所以新邮件出现在 feed 后，大约在一个检查间隔内会被发现，而不是邮件到达 Gmail 服务器的毫秒级瞬间。打开 Gmail 标签页时，扩展还会从页面读取实时未读数。'
      },
      {
        q: 'GmailBell 会把邮件标为已读、删除或改动我的邮箱吗？',
        a: '不会。它只读取未读数量和最近条目（发件人、主题、摘要）并显示在面板里，不会修改、删除、归档或标为已读。打开“忽略旧未读”只改变扩展显示和提醒的范围，Gmail 本身不会被改动。'
      },
      {
        q: 'GmailBell 支持多个 Gmail 账号吗？',
        a: '它监控的是当前浏览器配置文件默认登录的那个 Gmail 账号，不会把多个 Google 账号合并成一个列表。如果你需要同时提醒多个账号，用配置了多个账号的桌面邮件客户端，或者分浏览器配置文件，会更合适。'
      }
    ]
  }
};
