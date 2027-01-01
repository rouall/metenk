/*!
 * Clock Max reviews data
 * ---------------------------------------------------------------------------
 * Real, public Chrome Web Store and Firefox Add-ons reviews used by the
 * Clock Max page marquee.
 * Same shape as assets/reviews-data.js, but assigned to the generic
 * window.METI_REVIEWS namespace so reviews.js can render either product.
 *
 * Full review text is preserved verbatim; only whitespace is normalised.
 * Reviews are shown in their original language on every site locale, exactly
 * as posted on the store. `translation` entries are kept for reference only
 * and are not rendered.
 */
window.METI_REVIEWS = {
  updatedAt: '2027-01-02',

  summary: {
    rating: 4.9
  },

  reviews: [
    {
      id: 'clockmax-c111',
      author: 'Ilias Fakiri',
      store: 'chrome',
      rating: 5,
      lang: 'fr',
      date: '2027-01-02',
      body: 'trés utile',
      translation: {
        en: 'Very useful',
        zh: '非常有用'
      }
    },
    {
      id: 'clockmax-c109',
      author: 'KingRay',
      store: 'chrome',
      rating: 5,
      lang: 'zh',
      date: '2026-12-30',
      avatar: 'assets/reviews/avatars/clockmax-kingray.jpg',
      body: '我就是想看看现在是1分钟的第几秒，这个插件总算满足了我的要求。另外整体UI设计也挺舒服的',
      translation: {
        en: "I just wanted to see what second of the minute it currently is, and this extension finally does exactly that. The overall UI design also feels really nice and comfortable."
      }
    },
    {
      id: 'firefox-2808396',
      author: 'egm-tachuyaku',
      store: 'firefox',
      rating: 4,
      lang: 'ja',
      date: '2026-12-17',
      body: 'Windows標準搭載のクロックのアラームを使っていたのですが、ちゃんと反応しないことが増えてきたのでアドオンのアラームを試そうと思いインストール。使い勝手はかなり良く、音も自分の好きなのを使える点はかなり評価高いです。ただ、firefox操作中にアラームが鳴った場合はちゃんと新しいタブでアラーム鳴ってくれますが、別なブラウザも開いてそちらで活動をしている最中にアラームが鳴る場合、既に開いているfirefoxのウィンドウで新しいタブを開いてくれればいいのに何故か新しいタブで開く設定にしていても別なウィンドウで開いてアラームが鳴ってしまう点だけがちょっと気になりました。Firefoxだけで活動している分には問題ないですが、複数のブラウザを同時に使って作業する際はその点だけ注意ですね。',
      translation: {
        en: "I used to use the alarm in Windows' built-in Clock app, but it started failing to go off properly more and more often, so I decided to try an add-on alarm and installed this one. It's very pleasant to use, and I really appreciate being able to use my own sound. One thing I noticed: when an alarm goes off while I'm using Firefox, it correctly opens a new tab with the alarm; but when I'm working in another browser that is also open and the alarm goes off, even though I've set it to open in a new tab, it somehow opens in a separate window instead of a new tab in the Firefox window I already have open. It's fine if I'm only using Firefox, but when working across several browsers at once, that's the one thing to keep in mind.",
        zh: '以前一直用 Windows 自带的时钟闹钟，但它越来越经常不好好响，就想着试试扩展里的闹钟，于是装了这个。用起来相当顺手，而且闹钟声音可以用自己喜欢的，这点评价很高。只有一个小地方在意：在 Firefox 里操作时闹钟响了，它会正常地在新标签页里响；但如果我另外开着一个浏览器、正在那边做事时闹钟响了，明明设置了「在新标签页打开」，它却不知为何在另一个窗口里打开并响铃，而不是在我已经开着的 Firefox 窗口里新开标签页。只用 Firefox 时完全没问题，但同时用多个浏览器工作时，这一点稍微注意一下就好。'
      }
    },
    {
      id: 'clockmax-c103',
      author: 'Вячеслав Лапихин',
      store: 'chrome',
      rating: 5,
      lang: 'ru',
      date: '2026-12-15',
      body: 'Здравствуйте, уважаемые разработчики. Расширение очень понравилось! Но у меня есть одно замечание. Когда таймер показывает цифры на иконке расширения это очень хорошо, но прямоугольник, в котором находятся цифры идущего таймера темно синий. Цифры плохо видно, нужно приближаться и присматриваться. А если бы фон этого прямоугольника был светлый, то темные цифры было бы лучше видно. Пожалуйста учтите мое пожелание, оно скорее всего будет совпадать с пожеланиями других пользователей и в следующем...',
      translation: {
        en: "Hello, dear developers. I really like the extension! But I have one remark. Showing the timer digits on the extension icon is very good, but the rectangle holding the running timer's digits is dark blue. The digits are hard to see — you have to lean in and squint. If the background of that rectangle were light, the dark digits would be easier to read. Please consider my wish; it will most likely match what other users want in the next...",
        zh: '各位开发者好，非常喜欢这个扩展！但有一点建议：计时器在扩展图标上显示数字很好，可正在计时的数字所在的那个矩形是深蓝色的，数字很难看清，得凑近仔细看才行。如果那个矩形的背景是浅色，深色数字就会清楚得多。请考虑一下我的建议，其他用户大概率也有同样的想法，希望在下一个……'
      }
    },
    {
      id: 'clockmax-c105',
      author: 'Devin Lau',
      store: 'chrome',
      rating: 4,
      lang: 'zh',
      date: '2026-12-14',
      body: '确实好用！，如果能兼顾【整点报时】就更好了！',
      translation: {
        en: 'It really works well! If it could also include an hourly chime, that would make it even better!'
      }
    },
    {
      id: 'clockmax-c107',
      author: 'Mukesh Joshi',
      store: 'chrome',
      rating: 4,
      lang: 'en',
      date: '2026-12-05',
      avatar: 'assets/reviews/avatars/clockmax-mukesh-joshi.jpg',
      body: "Its Simple and easy to navigate , liked it , one thing I ve Noticed is there no option to delete or To remove alarms if we Dont required it.",
      translation: {
        zh: '简单易用，导航也很直观，我很喜欢。发现一点：如果不再需要闹钟了，没有选项可以删除或移除它。'
      }
    },
    {
      id: 'clockmax-c83',
      author: '甜莎',
      store: 'chrome',
      rating: 5,
      lang: 'zh',
      date: '2026-11-06',
      body: '我用过好多插件，这个是最满足我的要求。特别是多种提醒方式，可以设置很多时间格式，感谢开发者的用心设计',
      translation: {
        en: "I've tried so many extensions, and this one fits my needs best. I especially love the many reminder options and flexible time formats. Thanks to the developer for the thoughtful design."
      }
    },
    {
      id: 'clockmax-c85',
      author: 'Gina Droll',
      store: 'chrome',
      rating: 5,
      lang: 'en',
      date: '2026-10-28',
      avatar: 'assets/reviews/avatars/clockmax-gina-droll.jpg',
      body: 'Easy and very helpful. Thanks',
      translation: {
        zh: '简单易用，非常有帮助。谢谢！'
      }
    },
    {
      id: 'clockmax-c87',
      author: 'DrDread',
      store: 'chrome',
      rating: 5,
      lang: 'en',
      date: '2026-10-18',
      avatar: 'assets/reviews/avatars/clockmax-drdread.jpg',
      body: "Love the alarm feature, it certainly helps me regulate my life in matters that I consider extremely important. One detail I notices; I use the 24 hour feature and cannot set an alarm for 24:00 hours. For midnight I use 23:59, works fine. I also like the hour notification, a male voice announces the hour, e.g.: \"The time is 23, \" for 23:00 hours. This 'Clock Max' is a great addition to my Chrome extension family, thank you for making it available.",
      translation: {
        zh: '很喜欢闹钟功能，它确实帮我把那些我认为极其重要的事情安排得更有规律。发现一个细节：我用 24 小时制，但没法把闹钟设在 24:00。午夜时我用 23:59，也能正常工作。我也喜欢整点报时，一个男声会报出小时，比如 23:00 会说 “The time is 23”。Clock Max 是我 Chrome 扩展家族里很棒的新成员，感谢你把它做出来。'
      }
    },
    {
      id: 'clockmax-c89',
      author: 'ᴛᴠᴄᴍᴀᴛᴏꜱ',
      store: 'chrome',
      rating: 5,
      lang: 'en',
      date: '2026-10-18',
      avatar: 'assets/reviews/avatars/clockmax-tvcm.jpg',
      body: "this is a very complete tool; it even has a place for a title to the timer. another feature I love is that it shows the alarm count as an icon in the extensions area! I wish there was a way to break the Stopwatch into hours so I don't have to divide a 3-digit number by 60, or ask Gemini for the answer... Yeah, not into Maths, lol!",
      translation: {
        zh: '这是一个非常完整的工具，甚至还能给计时器加标题。另一个我很喜欢的功能是，它会在扩展栏图标上显示闹钟数量！我希望秒表能按小时拆分显示，这样我就不用把三位数除以 60，或者去问 Gemini 了……对，我数学不好，哈哈！'
      }
    },
    {
      id: 'clockmax-c91',
      author: 'Юрий',
      store: 'chrome',
      rating: 5,
      lang: 'ru',
      date: '2026-10-17',
      body: 'Хорошая напоминалка, без рекламы и лишних наворотов. Пользуюсь больше месяца, работает стабильно, без багов. Есть пару недоработок - не более 40 напоминаний, при удалении напоминания в конце списка перескакивает к первому.',
      translation: {
        en: "A good reminder app — no ads, no unnecessary bells and whistles. I've used it for over a month; it runs stably, without bugs. There are a couple of rough edges: no more than 40 reminders, and when you delete a reminder at the end of the list it jumps back to the top.",
        zh: '很好用的提醒工具，没有广告，也没有多余的花哨功能。用了一个多月，运行稳定，没有 bug。有几个小不足：最多只能设 40 个提醒；删除列表末尾的提醒时会跳回顶部。'
      }
    },
    {
      id: 'clockmax-c93',
      author: 'Daniel Schmitt',
      store: 'chrome',
      rating: 5,
      lang: 'fr',
      date: '2026-07-11',
      avatar: 'assets/reviews/avatars/clockmax-daniel-schmitt.jpg',
      body: "Très bien. C'est que je cherchais. Surtout l'alarme 1 fois et pas en continue... (Manque peut-être éventuellement une sonnerie personnelle, et une notification à la place du popup...",
      translation: {
        en: 'Very good. Exactly what I was looking for. Especially the one-time alarm rather than a repeating one... (Perhaps a custom ringtone is missing, and a notification instead of the popup...)',
        zh: '非常好，正是我想要的。尤其是单次闹钟而不是一直重复……（也许还缺一个自定义铃声，以及用通知代替弹窗……）'
      }
    },
    {
      id: 'clockmax-c95',
      author: 'Андрей Б',
      store: 'chrome',
      rating: 5,
      lang: 'en',
      date: '2026-05-25',
      body: 'Great extension!!',
      translation: {
        zh: '很棒的扩展！！'
      }
    },
    {
      id: 'clockmax-c97',
      author: 'Mahesh Manda',
      store: 'chrome',
      rating: 5,
      lang: 'en',
      date: '2026-05-11',
      body: 'Working excellent as per popup and time, but i have some suggestions that 1. after completion of alarm, we can not have a option to delete, it stays always in disable mode, 2. no sorting order as per alarm schedule time and date 3. After opting 24 hour disable, still showing 24 hours time no AM PM showing in time always showing 24 hours time.',
      translation: {
        zh: '弹窗和时间都运行得很好，但我有几个建议：1. 闹钟完成后没有删除选项，它一直停留在禁用状态；2. 没有按闹钟计划时间排序的功能；3. 关闭 24 小时制后，时间仍然以 24 小时显示，没有 AM/PM。'
      }
    },
    {
      id: 'clockmax-c99',
      author: 'Rosie',
      store: 'chrome',
      rating: 5,
      lang: 'zh',
      date: '2026-04-10',
      body: '好用，太好用啦！',
      translation: {
        en: 'Useful — seriously useful!'
      }
    },
    {
      id: 'clockmax-c101',
      author: 'Emi Zárate',
      store: 'chrome',
      rating: 5,
      lang: 'es',
      date: '2026-04-06',
      avatar: 'assets/reviews/avatars/clockmax-emi-zarate.jpg',
      body: 'excelente',
      translation: {
        en: 'Excellent',
        zh: '太棒了'
      }
    }
  ]
};
