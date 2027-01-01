const references = [
  {
    authors: 'Google',
    year: '2027',
    title: 'Turn Gmail notifications on or off',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/1075549',
    note: {
      en: 'Google’s instructions for Gmail’s built-in desktop notifications: the three settings are New mail notifications on, Important mail notifications on, and Mail notifications off. With inbox categories on, “New mail” notifications cover only the Primary category; Important mail notifications follow Gmail’s importance markings.',
      zh: 'Google 对 Gmail 内置桌面通知的官方说明：设置只有“新邮件通知”“重要邮件通知”“关闭邮件通知”三档；开启收件箱分类时，“新邮件通知”只覆盖“主要”分类；“重要邮件通知”只提醒被 Gmail 标记为重要的邮件。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Create rules to filter your emails',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/6579',
    note: {
      en: 'Gmail filter documentation. Rules run on Gmail’s servers and can apply labels, skip the inbox (archive), delete, or forward matching messages; a filter that skips the inbox removes mail from the Inbox feed that desktop notifications rely on.',
      zh: 'Gmail 过滤器官方文档：规则在 Gmail 服务器端执行，可以对匹配邮件加标签、跳过收件箱（归档）、删除或转发；“跳过收件箱”会让邮件离开桌面通知所依赖的收件箱范围。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Change site permissions in Chrome',
    venue: 'Chrome Help',
    url: 'https://support.google.com/chrome/answer/114662',
    note: {
      en: 'How to view and change per-site permissions in Chrome, including Notifications (Allow, Ask, Block) from the address bar or Settings → Privacy and security → Site settings.',
      zh: '如何在 Chrome 中查看和修改单个网站权限，包括通过地址栏或“设置 → 隐私和安全 → 网站设置”调整通知权限（允许、询问、阻止）。'
    }
  },
  {
    authors: 'Mozilla',
    year: '2027',
    title: 'Push notifications in Firefox',
    venue: 'Mozilla Support',
    url: 'https://support.mozilla.org/en-US/kb/push-notifications-firefox',
    note: {
      en: 'Mozilla’s guide to website notification permissions in Firefox, including how to allow or block notifications for a site and where the permission list is in Settings → Privacy & Security → Permissions → Notifications.',
      zh: 'Mozilla 对 Firefox 网站通知权限的官方说明，包括如何按站点允许或阻止通知，以及权限列表位于“设置 → 隐私与安全 → 权限 → 通知”。'
    }
  },
  {
    authors: 'Microsoft',
    year: '2027',
    title: 'Notifications and Do Not Disturb in Windows',
    venue: 'Microsoft Support',
    url: 'https://support.microsoft.com/en-us/windows/experience/notifications-and-do-not-disturb-in-windows',
    note: {
      en: 'Official Windows notification settings: the global notification switch, per-app controls such as “Show notification banners”, and Do Not Disturb, which can silence browser notifications.',
      zh: 'Windows 通知设置官方说明：全局通知开关、按应用控制（例如“显示通知横幅”），以及会让浏览器通知静音的“请勿打扰”模式。'
    }
  },
  {
    authors: 'Apple',
    year: '2027',
    title: 'Change Notifications settings on Mac',
    venue: 'macOS User Guide',
    url: 'https://support.apple.com/guide/mac-help/change-notifications-settings-mh40583/mac',
    note: {
      en: 'Apple’s instructions for per-app notification permissions and alert styles on macOS, plus Focus modes that can hold or suppress notification banners.',
      zh: 'Apple 对 macOS 按应用通知权限、提醒样式的说明，以及可能延迟或压制通知横幅的“专注模式”。'
    }
  },
  {
    authors: 'Google Chrome Developers',
    year: '2027',
    title: 'Extension service worker lifecycle',
    venue: 'Chrome Extensions Documentation',
    url: 'https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle',
    note: {
      en: 'Explains how Manifest V3 extension service workers start, idle, and terminate; scheduled checks use chrome.alarms to wake them. An extension runs only while its browser is running.',
      zh: '说明 Manifest V3 扩展的 Service Worker 如何启动、空闲与终止；定时检查借助 chrome.alarms 唤醒。浏览器没有运行时，扩展不会执行。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Forward mail to another account',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/10957',
    note: {
      en: 'Gmail’s forwarding setup: add and verify a forwarding address, then use a filter to forward matching mail. Forwarding runs server-side and does not need Gmail open.',
      zh: 'Gmail 自动转发设置：添加并验证转发地址，再用过滤器转发符合条件的邮件。转发在服务器端执行，不需要开着 Gmail。'
    }
  },
  {
    authors: 'Google',
    year: '2027',
    title: 'Check Gmail through other email platforms',
    venue: 'Gmail Help',
    url: 'https://support.google.com/mail/answer/7126229',
    note: {
      en: 'IMAP/POP setup for third-party mail clients, which can alert on new mail without a Gmail tab open. Access uses Google’s OAuth sign-in (or an app password where available).',
      zh: '第三方邮件客户端的 IMAP/POP 设置，不开 Gmail 标签页也能提醒新邮件。接入使用 Google 的 OAuth 登录授权（部分情况可用应用专用密码）。'
    }
  }
];

export default {
  slug: 'gmail-notifications-not-showing',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readingMinutes: { en: 10, zh: 8 },
  category: { en: 'Gmail & Email Workflow', zh: '邮件与工作流' },
  related: ['gmail-real-time-notifications', 'real-time-reminders', 'phone-distraction'],
  product: 'gmailbell',
  references,
  title: {
    en: 'Gmail Desktop Notifications Not Showing? Fix It Step by Step',
    zh: 'Gmail 桌面通知不弹出？Chrome、Firefox、Windows、macOS 逐项排查'
  },
  description: {
    en: 'Gmail desktop notifications pass through five layers: Gmail’s own setting, an open Gmail tab, browser permission for mail.google.com, Windows or macOS notification settings, and filters or categories. Check them in order with this step-by-step guide, plus a GmailBell checklist.',
    zh: 'Gmail 桌面通知要经过五层：Gmail 自身设置、Gmail 页面保持打开、浏览器对 mail.google.com 的通知权限、Windows 或 macOS 的系统通知与专注模式、过滤器和收件箱分类。本文按顺序逐项排查，并附 GmailBell 的设置检查清单。'
  },
  keywords: {
    en: [
      'gmail desktop notifications not showing',
      'gmail notifications not working',
      'gmail not notifying me',
      'gmail desktop notifications chrome',
      'gmail desktop notifications firefox',
      'gmail notifications not popping up windows',
      'gmail notifications mac',
      'gmail new mail notification not appearing',
      'gmailbell'
    ],
    zh: [
      'gmail 桌面通知不弹出',
      'gmail 收不到通知',
      'gmail 通知不提醒',
      'gmail 新邮件没有提醒',
      'gmail 桌面通知设置',
      'gmail 桌面通知 chrome',
      'gmail 桌面通知 firefox',
      'gmail 通知没有声音',
      'gmailbell'
    ]
  },
  summary: {
    en: [
      'Gmail’s built-in desktop notifications only fire while Gmail is open in a browser tab or window. If you closed Gmail, nothing is broken; that is the design.',
      'When Gmail is open and no banner appears, the usual causes are Gmail’s notification mode (New mail vs Important mail), the browser’s notification permission for mail.google.com, or Windows/macOS notification and Focus settings.',
      'Only some messages alert you when inbox categories are on and Gmail is set to New mail notifications (Primary only), or when Gmail is set to Important mail notifications. Filters that skip the inbox also keep mail out of alerts.',
      'If you use GmailBell, check the extension-specific list: monitoring enabled, Gmail signed in, ringtone not Silent, Do Not Disturb off, category scope, “Ignore old unread”, and the browser actually running.'
    ],
    zh: [
      'Gmail 自带桌面通知只在 Gmail 打开于浏览器标签页或窗口时触发。关掉 Gmail 后没有提醒是设计如此，不是故障。',
      'Gmail 开着却不弹横幅，常见原因是 Gmail 的通知模式（新邮件还是仅重要邮件）、浏览器对 mail.google.com 的通知权限，或者 Windows、macOS 的通知与专注模式设置。',
      '开启收件箱分类且设为“新邮件通知”时，只有“主要”分类会提醒；设为“重要邮件通知”时只有被标为重要的邮件提醒。设置“跳过收件箱”的过滤器也会让邮件不触发提醒。',
      '如果用 GmailBell，按扩展清单检查：监控已开启、Gmail 已登录、铃声不是静音、免打扰已关闭、分类范围、是否开了“忽略旧未读”，以及浏览器是否真的在运行。'
    ]
  },
  body: {
    en: `<p>Short answer: a Gmail desktop notification has to pass through five layers, and if any one of them is off, nothing appears. Check them in this order: Gmail’s own notification setting, whether Gmail is actually open, the browser’s permission for mail.google.com, Windows or macOS notification and Focus settings, and finally filters or inbox categories that keep mail out of the Inbox. If you closed the Gmail tab, Gmail’s built-in notifications are not supposed to fire at all.</p>
<p>That last point explains most “it worked yesterday” reports. Below is the delivery chain, what to check at each layer, a GmailBell-specific checklist, and a symptom table for when you want to jump straight to the likely cause.</p>

<h2>1. How a Gmail desktop notification reaches your screen</h2>
<p>Gmail’s built-in desktop notification is created by the open Gmail page inside your browser, not by a separate background service. The page decides that a new message qualifies, asks the browser to show a notification, and the browser passes it to the operating system, which draws the banner and plays the sound <a href="#ref-1">[1]</a>.</p>
<p>That gives five places where the chain can break:</p>
<ol>
  <li><strong>Gmail’s setting</strong> is off, or set to Important mail only, so ordinary messages do not qualify <a href="#ref-1">[1]</a>.</li>
  <li><strong>Gmail is not open</strong> in a tab or window, or the session is signed out, so no page exists to generate the notification.</li>
  <li><strong>The browser blocks notifications</strong> for mail.google.com <a href="#ref-3">[3]</a> <a href="#ref-4">[4]</a>.</li>
  <li><strong>The operating system blocks or silences the browser</strong> through per-app settings, Do Not Disturb, or Focus <a href="#ref-5">[5]</a> <a href="#ref-6">[6]</a>.</li>
  <li><strong>The mail never reaches the Inbox</strong> because a filter skips or archives it, or because of category rules <a href="#ref-2">[2]</a>.</li>
</ol>

<h2>2. Layer 1: Gmail’s own notification setting</h2>
<ol>
  <li>Open Gmail in the browser where you want alerts and sign in.</li>
  <li>Click the gear icon, then <strong>See all settings</strong>.</li>
  <li>On the <strong>General</strong> tab, scroll to <strong>Desktop notifications</strong>.</li>
  <li>Select <strong>New mail notifications on</strong> for general alerts, or <strong>Important mail notifications on</strong> if you only want mail Gmail marks as important.</li>
  <li>Scroll to the bottom and click <strong>Save Changes</strong>.</li>
</ol>
<p>Read the two options carefully. With inbox categories turned on, <strong>New mail notifications on</strong> only notifies you about messages in the <strong>Primary</strong> category; Social, Promotions, Updates, and Forums are excluded <a href="#ref-1">[1]</a>. If most of your mail is filtered into those tabs, the setting looks enabled while almost nothing alerts. <strong>Important mail notifications on</strong> has the opposite problem: it follows Gmail’s importance predictions, so ordinary mail that was not marked important stays silent <a href="#ref-1">[1]</a>. If you want every inbox message to alert, use New mail notifications on and move the categories you care about into Primary, or use an extension that does not depend on Gmail’s category tabs.</p>

<h2>3. Layer 2: Is Gmail actually open?</h2>
<p>Gmail’s desktop notifications require Gmail to be open in a browser tab or window. A pinned tab counts; a closed tab does not. Minimizing the browser window is fine as long as the browser and the Gmail tab are still running. If you sign out of Gmail, notifications stop until you sign in again.</p>
<p>If keeping Gmail open all day defeats the purpose, you have alternatives that do not depend on this layer. A Gmail filter can forward matching mail to another address and runs on Google’s servers <a href="#ref-8">[8]</a>. A desktop mail client can stay connected over IMAP and alert without a Gmail tab <a href="#ref-9">[9]</a>. A browser extension such as GmailBell checks Gmail locally while the browser runs, with Gmail closed <a href="#ref-7">[7]</a>. We compare those routes in <a href="/blog/gmail-real-time-notifications.html">How to get real-time Gmail notifications without keeping Gmail open</a>.</p>

<h2>4. Layer 3: The browser’s permission for mail.google.com</h2>
<p>Even with Gmail open and its setting on, the browser can block notifications for the site. This is the most common cause when everything looks correct in Gmail.</p>
<p><strong>Chrome and Edge:</strong> open Gmail, click the icon to the left of the address bar (the site controls), find <strong>Notifications</strong>, and set it to <strong>Allow</strong>. You can also go to <strong>Settings → Privacy and security → Site settings → Notifications</strong>, find mail.google.com, and allow it or remove it from the “Not allowed to send notifications” list <a href="#ref-3">[3]</a>.</p>
<p><strong>Firefox:</strong> open Gmail, click the padlock or permissions icon in the address bar, and allow notifications for the site. To review the list, open <strong>Settings → Privacy &amp; Security → Permissions → Notifications</strong>, then <strong>Settings…</strong> and allow or remove mail.google.com <a href="#ref-4">[4]</a>.</p>
<p>After changing the permission, reload the Gmail tab. If the browser asks again, choose Allow rather than “Ask every time”.</p>

<h2>5. Layer 4: Windows and macOS notification settings</h2>
<p>A browser can be allowed to notify and still produce nothing visible if the operating system holds or hides the alert.</p>
<p><strong>Windows 11:</strong> open <strong>Settings → System → Notifications</strong>. Turn <strong>Notifications</strong> on. Under <strong>Notifications from apps and other senders</strong>, find Chrome, Edge, or Firefox, turn the app on, and turn on <strong>Show notification banners</strong>. Check Do Not Disturb in the notification center (Windows key + N) and turn it off. On Windows 10 the path is <strong>Settings → System → Notifications &amp; actions</strong>, with Focus assist switched off <a href="#ref-5">[5]</a>.</p>
<p><strong>macOS:</strong> open <strong>System Settings → Notifications</strong>, select Chrome, Edge, or Firefox, and turn on <strong>Allow notifications</strong>. Set the alert style to Banners or Alerts rather than None. Then check Focus in Control Center; an active Focus can hold or silence notifications <a href="#ref-6">[6]</a>. Also confirm system volume is not muted and the browser is not muted in the volume mixer.</p>
<p>If a banner appears but there is no sound, the problem is usually one of these audio switches rather than Gmail: system mute, per-app volume, browser tab mute, or a Focus or Do Not Disturb mode that suppresses sounds.</p>

<h2>6. Layer 5: Filters, categories, and muted threads</h2>
<p>Some mail never triggers a desktop notification because Gmail never treats it as new Inbox mail.</p>
<ul>
  <li><strong>Filters that skip the inbox.</strong> A rule with “Skip the Inbox (Archive it)” moves matching mail out of the Inbox, so it does not raise a Gmail desktop notification <a href="#ref-2">[2]</a>. The same applies to filters that delete or forward without keeping a copy in the Inbox.</li>
  <li><strong>Inbox categories.</strong> With New mail notifications on, only the Primary category alerts <a href="#ref-1">[1]</a>. If a filter or Gmail’s own sorting sends senders to Social, Promotions, Updates, or Forums, those messages stay quiet.</li>
  <li><strong>Important mail only.</strong> If the setting is Important mail notifications on, messages Gmail has not marked important do not alert <a href="#ref-1">[1]</a>.</li>
  <li><strong>Muted threads and spam.</strong> A muted conversation stops notifying, and Gmail does not raise desktop notifications for spam.</li>
</ul>
<p>To test whether a filter is responsible, send a message from another account with no filter matching it, keep Gmail open, and wait a few seconds. If that message alerts while a filtered one does not, the rule is the cause. Adjust the filter to keep the mail in the Inbox, or accept that it will be handled silently.</p>

<h2>7. If you use GmailBell: the extension checklist</h2>
<p>GmailBell has its own layers, and a badge that updates does not prove the sound or popup is configured correctly. Work through these in order.</p>
<ol>
  <li><strong>Is the browser running?</strong> An extension only runs while its browser is open; quitting Chrome or Firefox stops all checks <a href="#ref-7">[7]</a>. Computer sleep pauses them too.</li>
  <li><strong>Is Gmail signed in in this browser profile?</strong> GmailBell reuses the existing session. If you signed out or the session expired, open Gmail, sign in, then use Check now.</li>
  <li><strong>Is monitoring enabled?</strong> Open Settings and confirm Enable monitoring is on and the check interval is what you expect (30 seconds by default).</li>
  <li><strong>Is the alert style audible?</strong> “Sound only” with the Silent ringtone produces no audible alert, and volume may be zero. Pick a ringtone, raise the volume, and test with Preview ringtone.</li>
  <li><strong>Is Do Not Disturb active?</strong> During the configured hours, notifications and sounds are muted while the badge still updates. The popup shows a hint when Do Not Disturb is on.</li>
  <li><strong>Is the reminder scope filtering the message out?</strong> If reminder scope is Filter by category, only checked categories ring; unchecked categories still update the badge and recent list quietly. Spam is always treated as Spam.</li>
  <li><strong>Is “Ignore old unread” on?</strong> Then only mail arriving after you enabled it will alert; messages that were already unread stay silent by design.</li>
  <li><strong>Is the alert hidden by your settings?</strong> Turning off “Show mail details in reminders” hides the sender and subject but should not suppress the reminder itself. “Open Gmail directly” style opens a tab instead of showing a popup, which can look like no alert if the browser opens it behind another window.</li>
  <li><strong>Is the browser muted in the OS?</strong> Check system volume, the per-app volume mixer, and whether the browser window or tab is muted.</li>
</ol>
<p>One difference from Gmail’s built-in notifications is worth repeating: GmailBell’s popup, new tab, and sound alerts are drawn by the extension, so they do not depend on Gmail’s Desktop notifications setting or the browser’s site permission for mail.google.com. If you also want Gmail’s own notifications, that is when the Gmail and browser-permission layers apply.</p>

<h2>8. Symptom-to-cause table</h2>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Symptom</th><th>Most likely layer</th><th>What to do</th></tr>
    </thead>
    <tbody>
      <tr><td>No alert when the Gmail tab is closed</td><td>Gmail’s built-in design</td><td>Keep a Gmail tab open, or use an extension, mail client, or forwarding rule</td></tr>
      <tr><td>Gmail shows new mail, but no desktop banner appears</td><td>Browser permission or OS settings</td><td>Allow notifications for mail.google.com; allow the browser in Windows or macOS; turn off Do Not Disturb or Focus</td></tr>
      <tr><td>Only some senders alert</td><td>Gmail notification mode, categories, or filters</td><td>Switch to New mail notifications on; check category tabs and filters that skip the inbox</td></tr>
      <tr><td>Banner appears, but there is no sound</td><td>Audio settings</td><td>Check system volume, per-app volume, browser mute, Focus sound settings, and GmailBell ringtone and volume</td></tr>
      <tr><td>GmailBell badge updates, but no reminder appears</td><td>Extension alert settings</td><td>Check ringtone, volume, Do Not Disturb, category scope, and “Ignore old unread”</td></tr>
      <tr><td>Worked yesterday, silent today</td><td>Schedule or session change</td><td>Check scheduled Focus or Do Not Disturb, Gmail sign-in, extension enabled state, and whether the browser is running</td></tr>
    </tbody>
  </table>
</div>

<h2>9. When the cause is the account or an administrator</h2>
<p>If every layer above checks out and notifications still fail on a work or school account, the cause may sit outside your browser. Google Workspace administrators can restrict forwarding and IMAP, control which extensions may be installed, and apply policies that change notification behavior. A quick test is to try a personal Gmail account in a separate browser profile. If personal mail alerts normally while the work account does not, ask your IT administrator what is enforced before changing more settings.</p>
<p>For the full comparison of ways to get alerts with Gmail closed, including latency and privacy trade-offs, read <a href="/blog/gmail-real-time-notifications.html">How to get real-time Gmail notifications without keeping Gmail open</a>. For why replacing constant inbox checking with a few well-chosen alerts helps attention, see <a href="/blog/real-time-reminders.html">The smart way to use real-time reminders</a>.</p>
`,
    zh: `<p>先给结论：Gmail 的桌面通知要经过五层，任何一层没通，屏幕上都什么都不会出现。按这个顺序查：Gmail 自身的通知设置、Gmail 页面是否真的开着、浏览器对 mail.google.com 的通知权限、Windows 或 macOS 的通知与专注模式，最后是过滤器和收件箱分类有没有把邮件挡在收件箱之外。如果 Gmail 标签页已经关掉，Gmail 自带通知本来就不会触发。</p>
<p>最后这一点能解释大多数“昨天还好好的”情况。下面是通知的传递链条、每一层的检查方法、GmailBell 专属检查清单，以及一张按现象直接找原因的表。</p>

<h2>1. Gmail 桌面通知是怎么出现在屏幕上的</h2>
<p>Gmail 自带的桌面通知由浏览器里打开的那个 Gmail 页面产生，不是由某个独立后台服务发出。页面判断有新邮件符合条件，请求浏览器显示通知，浏览器再交给操作系统画出横幅、播放声音 <a href="#ref-1">[1]</a>。</p>
<p>这条链上有五个可能断开的位置：</p>
<ol>
  <li><strong>Gmail 设置</strong>关着，或只设为“重要邮件通知”，普通邮件不符合条件 <a href="#ref-1">[1]</a>。</li>
  <li><strong>Gmail 没有打开</strong>在标签页或窗口里，或者登录已退出，根本没有页面去生成通知。</li>
  <li><strong>浏览器阻止了</strong> mail.google.com 的通知 <a href="#ref-3">[3]</a> <a href="#ref-4">[4]</a>。</li>
  <li><strong>操作系统拦截或静音了浏览器</strong>：按应用通知设置、“请勿打扰”或专注模式 <a href="#ref-5">[5]</a> <a href="#ref-6">[6]</a>。</li>
  <li><strong>邮件根本没进收件箱</strong>：过滤器跳过或归档了它，或者被分类规则分走了 <a href="#ref-2">[2]</a>。</li>
</ol>

<h2>2. 第一层：Gmail 自己的通知设置</h2>
<ol>
  <li>在你希望收到提醒的浏览器里打开 Gmail 并登录。</li>
  <li>点齿轮图标，选择<strong>查看所有设置</strong>。</li>
  <li>在<strong>常规</strong>标签页向下滚动到<strong>桌面通知</strong>。</li>
  <li>想接收一般新邮件提醒就选<strong>新邮件通知</strong>；只想提醒 Gmail 标记为重要的邮件就选<strong>重要邮件通知</strong>。</li>
  <li>滚动到页面底部，点<strong>保存更改</strong>。</li>
</ol>
<p>这两个选项要读仔细。开启收件箱分类后，<strong>新邮件通知</strong>只提醒“主要”分类里的邮件，社交、推广、更新、论坛四类不弹 <a href="#ref-1">[1]</a>。如果你的邮件大多被分到这些标签页，设置看起来是开的，实际几乎什么都不提醒。<strong>重要邮件通知</strong>则是另一种漏法：它跟着 Gmail 的重要性预测走，没有被标为重要的普通邮件不会响 <a href="#ref-1">[1]</a>。想让收件箱里的每封新邮件都提醒，就用“新邮件通知”，再把你在意的分类移到“主要”，或者换一个不依赖 Gmail 分类标签的提醒工具。</p>

<h2>3. 第二层：Gmail 真的开着吗</h2>
<p>Gmail 自带桌面通知要求 Gmail 在浏览器标签页或窗口中保持打开。固定住的标签页算，关掉的标签页不算；只要浏览器和 Gmail 标签还在运行，把窗口最小化没问题。退出 Gmail 登录后，通知会停止，直到你重新登录。</p>
<p>如果整天开着 Gmail 本身就违背了你的目的，可以换不依赖这一层的办法。Gmail 过滤器可以把符合条件的邮件转发到另一个地址，在 Google 服务器上执行 <a href="#ref-8">[8]</a>。桌面邮件客户端可以通过 IMAP 保持连接，不开 Gmail 标签页也能提醒 <a href="#ref-9">[9]</a>。GmailBell 这类浏览器扩展在浏览器运行时本地检查 Gmail，Gmail 关着也能提醒 <a href="#ref-7">[7]</a>。这几种方式的完整对比见<a href="/zh/blog/gmail-real-time-notifications.html">《不一直开着 Gmail，怎么实时收到新邮件提醒？》</a>。</p>

<h2>4. 第三层：浏览器对 mail.google.com 的权限</h2>
<p>就算 Gmail 开着、设置也对，浏览器仍然可能阻止这个网站发通知。这是 Gmail 里看起来一切正常却收不到提醒时最常见的原因。</p>
<p><strong>Chrome 与 Edge：</strong>打开 Gmail，点地址栏左侧的图标（网站控制），找到<strong>通知</strong>，改成<strong>允许</strong>。也可以进入<strong>设置 → 隐私和安全 → 网站设置 → 通知</strong>，找到 mail.google.com，允许它，或把它从“不允许发送通知”的列表里移除 <a href="#ref-3">[3]</a>。</p>
<p><strong>Firefox：</strong>打开 Gmail，点地址栏里的锁形或权限图标，允许该站点发送通知。要查看权限列表，打开<strong>设置 → 隐私与安全 → 权限 → 通知</strong>，点<strong>设置…</strong>，允许或移除 mail.google.com <a href="#ref-4">[4]</a>。</p>
<p>改完权限后刷新一下 Gmail 标签页。如果浏览器再次询问，选“允许”，不要选“每次都询问”。</p>

<h2>5. 第四层：Windows 与 macOS 的系统通知设置</h2>
<p>浏览器被允许发通知，操作系统仍然可能把提醒压住或不显示。</p>
<p><strong>Windows 11：</strong>打开<strong>设置 → 系统 → 通知</strong>，确认<strong>通知</strong>总开关已开。在<strong>来自应用和其他发送者的通知</strong>里找到 Chrome、Edge 或 Firefox，把应用开关打开，并打开<strong>显示通知横幅</strong>。检查通知中心里的“请勿打扰”（Win + N），确保它关着。Windows 10 的路径是<strong>设置 → 系统 → 通知和操作</strong>，同时关闭专注助手 <a href="#ref-5">[5]</a>。</p>
<p><strong>macOS：</strong>打开<strong>系统设置 → 通知</strong>，选中 Chrome、Edge 或 Firefox，打开<strong>允许通知</strong>，提醒样式选“横幅”或“提醒”，不要选“无”。然后检查控制中心里的专注模式，开启中的专注模式可能延迟或静音通知 <a href="#ref-6">[6]</a>。同时确认系统音量没有静音，浏览器也没有在音量合成器里被静音。</p>
<p>如果横幅出现但没有声音，问题通常在音频开关而不是 Gmail：系统静音、应用音量、浏览器标签页静音，或者抑制声音的专注/请勿打扰模式。</p>

<h2>6. 第五层：过滤器、分类和静音会话</h2>
<p>有些邮件不会触发桌面通知，是因为 Gmail 根本没把它当作新的收件箱邮件。</p>
<ul>
  <li><strong>跳过收件箱的过滤器。</strong>带“跳过收件箱（归档）”的规则会把匹配邮件移出收件箱，因此不会触发 Gmail 桌面通知 <a href="#ref-2">[2]</a>。删除邮件、或不保留收件箱副本的转发过滤器同理。</li>
  <li><strong>收件箱分类。</strong>设为“新邮件通知”时，只有“主要”分类会提醒 <a href="#ref-1">[1]</a>。如果过滤器或 Gmail 自动分类把某些发件人放进了社交、推广、更新、论坛，这些邮件就不会响。</li>
  <li><strong>仅重要邮件。</strong>如果设置是“重要邮件通知”，没被 Gmail 标为重要的邮件不会提醒 <a href="#ref-1">[1]</a>。</li>
  <li><strong>静音的会话和垃圾邮件。</strong>被静音的邮件会话不会再通知，垃圾邮件也不会触发 Gmail 桌面通知。</li>
</ul>
<p>想确认是不是过滤器的问题：用另一个账号发一封不会命中任何过滤器的邮件，保持 Gmail 打开，等几秒。如果这封会提醒、被过滤的那封不提醒，原因就在规则上。可以把过滤器改成保留在收件箱，或者接受那类邮件安静地处理。</p>

<h2>7. 如果用的是 GmailBell：扩展检查清单</h2>
<p>GmailBell 有自己的几层设置，角标更新了并不代表声音或弹窗配置正确。按下面顺序检查。</p>
<ol>
  <li><strong>浏览器在运行吗？</strong>扩展只在浏览器运行时工作，退出 Chrome 或 Firefox 后所有检查都会停止 <a href="#ref-7">[7]</a>，电脑睡眠也会暂停。</li>
  <li><strong>这个浏览器配置文件登录 Gmail 了吗？</strong>GmailBell 复用现有会话。如果退出了或登录过期，先打开 Gmail 登录，再点“立即检查”。</li>
  <li><strong>监控开着吗？</strong>打开设置，确认“启用监控”是开的，检查间隔符合预期（默认 30 秒）。</li>
  <li><strong>提醒方式有声音吗？</strong>“仅声音”配“静音”铃声等于没有声音提醒，音量也可能是 0。选一个铃声、调高音量，用“预览铃声”测试。</li>
  <li><strong>免打扰在生效吗？</strong>在设定时段内，通知和声音会静音，但角标仍更新。免打扰开启时弹窗里会有提示。</li>
  <li><strong>提醒范围把邮件过滤掉了吗？</strong>如果提醒范围是“按分类过滤”，只有勾选的分类会响；未勾选的分类仍会安静地更新角标和最近列表。垃圾邮件始终归为垃圾邮件。</li>
  <li><strong>“忽略旧未读”开着吗？</strong>打开后，只提醒开启之后新到的邮件；原本就未读的邮件按设计不会提醒。</li>
  <li><strong>提醒被其他设置藏起来了吗？</strong>关闭“在提醒中显示邮件详情”只是隐藏发件人和主题，不应压制提醒本身。如果提醒方式是“直接打开 Gmail”，它会开一个标签页而不是弹窗；浏览器把新标签页开在别的窗口后面时，看起来就像没提醒。</li>
  <li><strong>浏览器在系统里被静音了吗？</strong>检查系统音量、按应用音量合成器，以及浏览器窗口或标签页是否被静音。</li>
</ol>
<p>有一点和 Gmail 自带通知不同，值得再说一次：GmailBell 的弹窗、新标签页和声音提醒由扩展自己显示和播放，不依赖 Gmail 的桌面通知设置，也不依赖浏览器对 mail.google.com 的网站通知权限。只有当你同时还想用 Gmail 自带通知时，才需要满足前面 Gmail 设置和浏览器权限那两层。</p>

<h2>8. 按现象查原因</h2>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>现象</th><th>最可能的一层</th><th>怎么处理</th></tr>
    </thead>
    <tbody>
      <tr><td>Gmail 标签页一关就没有提醒</td><td>Gmail 自带通知的设计</td><td>保留一个 Gmail 标签页，或改用扩展、邮件客户端、转发规则</td></tr>
      <tr><td>Gmail 显示有新邮件，但没有桌面横幅</td><td>浏览器权限或系统设置</td><td>允许 mail.google.com 通知；在 Windows 或 macOS 里允许浏览器通知；关闭请勿打扰或专注模式</td></tr>
      <tr><td>只有部分发件人会提醒</td><td>Gmail 通知模式、分类或过滤器</td><td>改用“新邮件通知”；检查分类标签和跳过收件箱的过滤器</td></tr>
      <tr><td>有横幅但没有声音</td><td>音频设置</td><td>检查系统音量、应用音量、浏览器静音、专注模式声音设置，以及 GmailBell 的铃声和音量</td></tr>
      <tr><td>GmailBell 角标更新，但没有提醒</td><td>扩展提醒设置</td><td>检查铃声、音量、免打扰、分类范围和“忽略旧未读”</td></tr>
      <tr><td>昨天正常，今天没动静</td><td>时段或会话变化</td><td>检查计划的专注或免打扰时段、Gmail 登录状态、扩展是否被禁用、浏览器是否在运行</td></tr>
    </tbody>
  </table>
</div>

<h2>9. 问题出在账号或管理员策略时</h2>
<p>上面每一层都查过，工作或学校账号仍然收不到通知，原因可能在你浏览器之外。Google Workspace 管理员可以限制转发和 IMAP、控制允许安装哪些扩展，并施加影响通知行为的策略。一个快速验证办法是在另一个浏览器配置文件里用个人 Gmail 账号试一次：如果个人账号提醒正常、工作账号不行，先问 IT 管理员执行了哪些限制，再继续改设置。</p>
<p>不打开 Gmail 时收到提醒的各种方案对比、延迟和隐私代价，见<a href="/zh/blog/gmail-real-time-notifications.html">《不一直开着 Gmail，怎么实时收到新邮件提醒？4 种方法对比与设置》</a>。为什么把反复查收件箱换成少量精准提醒更省注意力，见<a href="/zh/blog/real-time-reminders.html">《省得你一次次去看：实时提醒的聪明用法》</a>。</p>
`
  },
  faq: {
    en: [
      {
        q: 'Why do Gmail desktop notifications only work when Gmail is open?',
        a: 'Gmail’s web notifications are generated by the open Gmail page in your browser. Google’s web interface does not expose a push channel that would keep alerting after you close the tab. If you need alerts with Gmail closed, use a browser extension that checks Gmail locally, a desktop mail client, or a forwarding rule.'
      },
      {
        q: 'Why do I only get notifications for some emails?',
        a: 'Two Gmail settings narrow the scope. With inbox categories on, “New mail notifications on” only alerts for the Primary category. “Important mail notifications on” alerts only for messages Gmail marks as important. Filters that skip the inbox, archive mail before it reaches the Inbox, or muted threads also prevent alerts.'
      },
      {
        q: 'Notifications work in the browser but no banner appears on Windows or macOS. What should I check?',
        a: 'On Windows, open Settings → System → Notifications, confirm notifications are on, find Chrome or Firefox under “Notifications from apps and other senders”, and turn on both the app and “Show notification banners”. Also turn off Do Not Disturb. On macOS, open System Settings → Notifications → Chrome or Firefox, allow notifications, choose Banners or Alerts rather than None, and check that a Focus mode is not active.'
      },
      {
        q: 'GmailBell shows an unread badge but gives no alert. What is wrong?',
        a: 'Check the alert style and ringtone first: “Sound only” with the Silent ringtone produces no audible alert, and volume may be at zero. Then check that Do Not Disturb hours are not active, that the reminder scope is “All new mail” or includes the category of the message, and that “Ignore old unread” is not hiding messages that were already unread. Also confirm the browser itself is running and not muted in the system volume mixer.'
      },
      {
        q: 'Does GmailBell need browser permission for mail.google.com notifications?',
        a: 'GmailBell draws its own popup, new tab, and sound alerts, so those do not depend on Gmail’s built-in desktop-notification setting or on the browser’s notification permission for mail.google.com. It does need its Gmail host access and a signed-in Gmail session to check unread feeds, and the browser has to stay running.'
      },
      {
        q: 'Why did notifications stop working after they worked yesterday?',
        a: 'Common causes are a scheduled Focus or Do Not Disturb period, a Gmail session that expired or was signed out, an extension that was disabled or updated with new permissions, or a browser that was restarted and left closed. Work through the five layers again; if it is a work or school account, an administrator policy may also have changed.'
      }
    ],
    zh: [
      {
        q: '为什么 Gmail 桌面通知只在 Gmail 打开时才有效？',
        a: 'Gmail 网页通知由浏览器里打开的 Gmail 页面产生。Google 的网页版没有提供在你关闭标签页后继续提醒的推送通道。如果需要在 Gmail 关闭时也提醒，请用本地检查 Gmail 的浏览器扩展、桌面邮件客户端或转发规则。'
      },
      {
        q: '为什么只有部分邮件会弹通知？',
        a: '两个 Gmail 设置会缩小范围：开启收件箱分类时，“新邮件通知”只提醒“主要”分类；“重要邮件通知”只提醒被 Gmail 标记为重要的邮件。设置“跳过收件箱”的过滤器、在邮件进入收件箱前就归档的规则，以及被静音的邮件会话，同样不会触发提醒。'
      },
      {
        q: '浏览器里通知正常，但 Windows 或 macOS 不弹横幅，该查什么？',
        a: 'Windows：打开“设置 → 系统 → 通知”，确认总开关已开，在“来自应用和其他发送者的通知”里找到 Chrome 或 Firefox，把应用通知和“显示通知横幅”都打开，同时关闭“请勿打扰”。macOS：打开“系统设置 → 通知 → Chrome 或 Firefox”，允许通知，提醒样式选“横幅”或“提醒”而不是“无”，并确认没有开启专注模式。'
      },
      {
        q: 'GmailBell 有未读角标，但没有提醒，是什么原因？',
        a: '先查提醒方式和铃声：“仅声音”配上静音铃声等于没有声音提醒，音量也可能是 0。再确认免打扰时段没有生效、提醒范围是“所有新邮件”或包含该邮件的分类、“忽略旧未读”没有把原本就未读的邮件挡掉。最后确认浏览器在运行，并且没有在系统音量合成器里被静音。'
      },
      {
        q: 'GmailBell 需要浏览器对 mail.google.com 的通知权限吗？',
        a: 'GmailBell 的弹窗、新标签页和声音提醒由扩展自己显示和播放，不依赖 Gmail 自带的桌面通知设置，也不依赖浏览器对 mail.google.com 的网站通知权限。但它需要 Gmail 站点访问权限和已登录的 Gmail 会话来检查未读 feed，浏览器也必须保持运行。'
      },
      {
        q: '昨天还好好的，今天通知突然不响了，可能是什么原因？',
        a: '常见原因包括：到了计划好的专注模式或免打扰时段；Gmail 登录过期或退出了账号；扩展被禁用，或因更新新增权限而被暂停；浏览器重启后没有打开。按五层顺序重新查一遍；如果是工作或学校账号，管理员策略也可能发生了变化。'
      }
    ]
  }
};
