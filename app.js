const lucideIcon = (name, size = 14) => {
  const paths = {
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'
  };
  return `<svg class="lucide-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
};

const asset = (name) => `public/images/${name}`;

const projects = [
  {
    id: 'aideal-dashboard', company: 'Appier · AI', title: 'AI Ad Performance Dashboard Redesign',
    summary: 'I revamped the AI Coupon dashboard so clients could quickly spot changes in performance and CSMs could switch to the client view to discuss results together.',
    category: 'B2B SaaS · Dashboard', tone: 'tone-sand', role: 'UX Designer', scope: 'User interviews · Wireframes · Prototyping · Usability testing', date: 'Released Oct 2020',
    visual: 'appier_campaign_dashboard.avif', visualAlt: 'AI Coupon performance dashboard',
    question: 'How can clients spot performance changes quickly and CSMs discuss the results using the same view?',
    context: 'The dashboard served two groups. Client-side marketers needed to spot daily trends and understand what the totals meant. CSMs also needed to know which metrics their clients could see when discussing campaign results.',
    approach: 'I interviewed marketers and CSMs to identify where they got stuck when reading the dashboard. Those interviews shaped the order in which I presented key metrics and daily trends, as well as the way CSMs switched between views. I explored these decisions in wireframes and a prototype, then tested the design with users.',
    decisions: [
      'Show the big picture first, then the daily changes. Cards bring conversion rate, conversion value, and revenue growth to the top. A line chart shows when conversion rates rose or fell.',
      'Make comparisons easier to interpret. I clarified metric definitions, identified which totals were useful, and added filters for date range, device, and audience segment so users could focus on the data relevant to their question.',
      'Make it easy to check the client’s view. I added a quick switch between admin and client views so CSMs could see which figures clients had in front of them when discussing results.'
    ],
    outcome: 'The dashboard brings key metrics and daily trends together, giving CSMs a starting point for performance reports. In client discussions, CSMs can switch to the client view so both sides can refer to and verify the same figures. Test participants valued the metric cards and trend charts, and CSMs asked for a clearer distinction between internal and client-visible metrics.',
    visualLabel: 'CAMPAIGN PERFORMANCE DASHBOARD'
  },
  {
    id: 'aideal-creation', company: 'Appier · AI', title: 'AI Coupon Campaign Creation Redesign',
    summary: 'I clarified the campaign setup steps, added code-free editing and preview, and designed creatives to adapt to different screen sizes.',
    category: 'B2B SaaS · Workflow', tone: 'tone-lilac', role: 'UX Designer', scope: 'Client and internal interviews · Interactive wireframe testing', date: 'Released Jan 2021',
    visual: 'appier_campaign_creation_1_basic.avif', visualAlt: 'AI campaign creation basic settings screen',
    extraVisuals: [
      { file: 'appier_campaign_creation_2_creative.avif', alt: 'AI campaign creative editor', caption: 'Visual controls for editing and previewing campaign creatives.' }
    ],
    question: 'How can marketers follow the setup steps and check how their creatives will look on different devices, all without writing code?',
    context: 'The old campaign setup had seven steps, but users found it hard to tell what to do next. Customizing creatives required HTML/CSS, previews were unavailable before publishing, and creatives didn’t adapt to different screen sizes.',
    approach: 'I interviewed marketers and CSMs, then used their feedback to regroup the steps and explore visual editing and previews. I turned the designs into wireframes and interactive prototypes and tested them with users.',
    decisions: [
      'I regrouped related settings from the original seven-step flow, showed progress, and clarified labels so marketers could see where they were and what to do next.',
      'I turned common HTML/CSS edits into visual controls. Marketers could add countdown timers, buttons, and images, and set a primary color directly.',
      'I added a live preview so marketers could check the result as they edited, before publishing.',
      'I planned responsive layouts so the same creative could adapt to different screen sizes.'
    ],
    outcome: 'Users across multiple countries reported that the new flow was easier to learn and understand, and that they could work more efficiently. CSMs in Japan and Southeast Asia also asked for more interactive elements and customization options.'
  },
  {
    id: 'handsup-live', company: 'HANDSUP · 17 LIVE', title: 'Cross-Market Merchant Live App',
    summary: 'Merchants can reply to viewers, feature products, and manage inventory while hosting a live stream.',
    category: 'Live commerce · Merchant app', tone: 'tone-rose', role: 'UX Designer', scope: 'User interviews · Wireframes', date: 'Released Aug 2019',
    visual: 'handsup_live_1.avif', visualAlt: 'HandsUP merchant live-streaming app interface',
    extraVisuals: [
      { file: 'handsup_live_2.avif', alt: 'HandsUP live broadcast wireframe and product screen', caption: 'The live broadcast screen keeps viewer comments and featured product details within reach while the merchant is hosting.' },
      { file: 'handsup_live_3.avif', alt: 'HandsUP live product list wireframe and product screen', caption: 'Merchants can select products for the stream and switch which one is featured as they introduce each item.' }
    ],
    question: 'How can merchants keep hosting while responding to viewers and managing products?',
    context: 'HandsUP served Taiwan, Japan, Thailand, and Vietnam. Interviews with merchants and creators showed how much they had to manage while hosting. They needed to monitor viewer counts and messages, introduce products, and keep track of inventory.',
    approach: 'I interviewed merchants and creators to understand which tasks they needed to handle while live. I used those findings to design wireframes for audience interaction, product promotion, and inventory management.',
    decisions: [
      'Keep live viewer counts and messages visible so merchants can follow the conversation while hosting.',
      'Give merchants a way to create products and manage inventory in the app.',
      'Show viewers the featured product so they can open its details and buy it during the stream.',
      'Explore short interactive games as another way for viewers to take part.'
    ],
    outcome: 'The mobile wireframes covered product and stock setup before going live, then viewer messages and featured products during the stream. This gave merchants a place in the live interface to keep up with the conversation and direct viewers to the product they were introducing.'
  },
  {
    id: 'handsup-cart', company: 'HANDSUP · 17 LIVE', title: 'Cross-Market Live-Commerce Payment & Logistics',
    summary: 'Leading cross-market checkout redesign and Agile delivery across Taiwan, Thailand, Vietnam, and Japan.',
    category: 'Live commerce · Checkout', tone: 'tone-blue', role: 'Product Manager', scope: 'User Research · Cross-Market Spec · Agile Delivery', date: 'Released Feb 2020 · Taiwan, Thailand, Vietnam and Japan',
    visual: 'handsup_cart_ui.avif', visualAlt: 'HandsUP shopping cart interface', extraVisuals: ['handsup_cart_flow.avif'],
    question: 'How might we unify checkout UX across four countries while supporting local payment and logistics rules?',
    context: 'HandsUP served live-stream merchants across Taiwan, Thailand, Vietnam, and Japan. In the legacy checkout, discount codes, shipping, and payment rules conflicted—causing calculation and limit errors—while each market had distinct payment habits such as heavy Cash-on-Delivery (COD) reliance in Thailand and Vietnam.',
    approach: 'I led user research, aligned cross-market specs with regional PMs, and partnered with the Taiwan UI/UX and engineering teams to ship the revamp through Agile iterations—keeping the core UI universal while handling local payment integrations and address variations.',
    decisions: [
      'Restructure checkout into three clear steps (Review Items → Shipping & Payment → Order Complete) and move discount codes into cart review so discounted totals accurately determine free-shipping thresholds.',
      'Place shipping selection before payment selection to resolve COD eligibility and amount-limit conflicts, while saving previous delivery details.',
      'Separate time-limited live-stream items (with checkout deadlines and low-stock cues) from regular storefront items, and surface clear next steps for offline payments.',
      'Maintain one universal UI framework across four markets while collaborating with regional PMs on local payment integrations, COD-heavy flows in TH/VN, and market-specific address fields.'
    ],
    outcome: 'The revamped checkout shipped successfully across markets and received positive feedback from regional teams. In markets where live sellers previously relied on social media and manual offline tracking, integrated payment and logistics became a strong competitive advantage for merchant onboarding.'
  },
  {
    id: 'handsup-orders', company: 'HANDSUP · 17 LIVE', title: 'Cross-Market Order Split & Merge UX',
    summary: 'As Product Owner, led end-to-end order split, merge, and status-editing rules through Agile delivery to fit live-commerce fulfillment.',
    category: 'Live commerce · Order management', tone: 'tone-sand', role: 'Product Owner', scope: 'Merchant Research · Rule Matrix · Agile Delivery', date: 'Released Apr 2020',
    visual: 'handsup_order_1.avif', visualAlt: 'HandsUP order merge rule matrix across payment and shipping statuses', extraVisuals: ['handsup_order_2.avif', 'handsup_order_3.avif', 'handsup_order_4.avif'],
    question: 'How do we support diverse live-commerce fulfillment needs without building one-off customizations?',
    context: 'During live streams, popular items frequently sell out mid-broadcast, requiring split shipments. Shoppers also place multiple orders across streams and ask to ship together, while in-store pickup requires manual status updates. Rather than blindly fulfilling individual merchant requests, we needed a scalable rule set.',
    approach: 'As Product Owner, I led the project through Agile sprints from discovery to launch. I interviewed merchants to uncover the root scenarios behind their requests, then mapped existing payment and logistics constraints into a state matrix—finding the broadest common denominator across business models that remained feasible to build and intuitive in the UI.',
    decisions: [
      'Define an Order A × Order B merge matrix across payment and shipping statuses—blocking unsafe merges (such as delayed virtual-account notices) and handling paid-order shipping fees via notes and discount codes instead of risky auto-refunds.',
      'Support order splitting with flexible payment and shipping resets, letting merchants keep original methods with an added shipping fee or reassign fulfillment.',
      'Enable inline order-item editing with real-time inventory checks to prevent overselling when adjusting quantities or swapping items.',
      'Allow manual order status updates for offline fulfillment like in-store pickup, backed by clear permission rules per status.'
    ],
    outcome: 'Shipped through Agile delivery as a market-differentiating capability tailored to live-commerce workflows. Together with parent company 17 LIVE’s streaming ecosystem, this flexible order management helped expand HandsUP’s product-selling reach.'
  },
  {
    id: 'worklink-clockin', company: 'WORKLINK', title: 'Mobile Clock-In & Overtime App',
    summary: 'Designing GPS/Wi-Fi clock-in, overtime requests, and manager approval flows as a modular HR solution for SMBs.',
    category: 'HR software · Mobile and web', tone: 'tone-lilac', role: 'UX Designer', scope: 'User Flow · Wireframe · Mockup · Prototype', date: 'Released Jan 2019',
    visual: 'worklink_clockin_1.avif', visualAlt: 'WorkLink GPS clock-in and overtime entry interface', extraVisuals: ['worklink_clockin_2.avif'],
    question: 'How might we replace paper punch cards with a flexible attendance flow for both field and office teams?',
    context: 'Traditional punch clocks could not support remote staff or field sales reps, while paper timecards at fixed offices forced HR teams to manually cross-check and calculate hours. WorkLink needed an all-in-one attendance module adaptable to different SMB sizes.',
    approach: 'Based on product requirements across HR, managers, and employees, I designed the end-to-end attendance experience—covering User Flows, Wireframes, Mockups, and Interactive Prototypes.',
    decisions: [
      'Support mobile clock-in with GPS geofencing and Wi-Fi verification, showing allowed-range feedback upfront to prevent failed check-ins.',
      'Surface total worked hours and a direct Apply Overtime action on the confirmation screen, connecting clock-out directly to overtime requests.',
      'Design manager approval views for retroactive clock-ins with missing-location flags, previous edit history, and quick Approve/Reject actions.',
      'Build work-group calendars that visually distinguish custom shifts, holidays, and national make-up workdays across departments.'
    ],
    outcome: 'By combining GPS/Wi-Fi verification, instant hour feedback, and a direct overtime entry, employees can complete daily attendance tasks in just a few taps on mobile. Meanwhile, clear edit histories and visual shift calendars give managers and HR a structured, trustworthy way to review exceptions without manual back-and-forth.'
  },
  {
    id: 'worklink-dashboard', company: 'WORKLINK', title: 'All-in-One Workplace App Dashboard Revamp',
    summary: 'Reorganizing a cluttered workplace app dashboard for employees into a responsive hub across iOS, Android, and Web.',
    category: 'Workplace App · Dashboard', tone: 'tone-rose', role: 'UX / UI Designer', scope: 'Information Architecture · Responsive UI · Cross-Platform Design', date: 'Released Apr 2019',
    visual: 'worklink_dashboard_1.avif', visualAlt: 'WorkLink mobile workplace dashboard showing profile status, conversations, and announcements', extraVisuals: ['worklink_dashboard_2.avif'],
    question: 'How might we untangle a cluttered workplace app dashboard and surface key conversations first?',
    context: 'WorkLink is an all-in-one workplace app built for company employees—bringing together instant messaging, clock in/out, overtime requests, cloud drive, and announcements. However, the legacy home dashboard suffered from cluttered information hierarchy and lacked responsive behavior across mobile and desktop screens.',
    approach: 'Focusing on UI/UX design, I reorganized the home dashboard around daily employee priorities—most notably surfacing live conversations upfront—while defining responsive layouts and consistent visual patterns across iOS, Android, and Web.',
    decisions: [
      'Prioritize live conversations on the home screen (latest threads on mobile, persistent date-grouped sidebar on web) so employees can catch up immediately upon opening the app.',
      'Restructure announcements and notifications with clear priority tags, attachment previews, and visual cards to eliminate legacy clutter.',
      'Design responsive layouts tailored to each device: a thumb-friendly 5-tab mobile home for quick scanning, and a 3-column web workspace for multitasking.',
      'Unify component patterns and visual hierarchy across iOS, Android, and Web so employees switch devices seamlessly.'
    ],
    outcome: 'The redesigned dashboard replaced visual clutter with a clear, responsive hierarchy. Employees can immediately review messages, announcements, and pending notifications upon landing on the home screen, with a consistent experience across mobile and web.'
  }
];

const selectedWork = [
  { id: 'seasons-pick', company: '個人專案', title: '好時菜', lang: 'zh-Hant', featured: true,
    tags: ['Design × AI', 'Vibe Coding', '產品設計', 'Design System'], tone: 'tone-blue' },
  { id: 'funpodium', company: 'FUNPODIUM', title: 'Online Gaming Back-Office Revamp',
    summary: 'Helps CS and Compliance teams find player and transaction records faster and make fewer mistakes when editing them.',
    tags: ['Online Gaming', 'B2B Back Office', 'IA & Data Tables', 'Design System'], tone: 'tone-blue',
    visual: 'funpodium_bo.png', visualAlt: 'FUNPODIUM online gaming back-office platform screen',
    visualLabel: 'Customer Management Main Screen' },
  { id: 'identity-verification', company: 'CXC Studio', title: 'Cross-Market Multi-Brand Gaming OTP',
    summary: 'Redesigning OTP verification across three brands to keep users anchored to deposit and withdrawal tasks.',
    tags: ['Web & Mobile', 'Account Security', 'Multi-Brand System', 'Localization'], tone: 'tone-sand',
    visual: 'cxc_otp.png', visualAlt: 'CXC mobile phone verification and OTP flow across Brand A and Brand B',
    visualLabel: 'OTP Bottom Sheet / Desktop Popup' }
];

const aidealDashboard = projects.find(project => project.id === 'aideal-dashboard');
const aidealCreation = projects.find(project => project.id === 'aideal-creation');
const handsupLive = projects.find(project => project.id === 'handsup-live');
const handsupCart = projects.find(project => project.id === 'handsup-cart');
const handsupOrders = projects.find(project => project.id === 'handsup-orders');
const worklinkClockin = projects.find(project => project.id === 'worklink-clockin');
const worklinkDashboard = projects.find(project => project.id === 'worklink-dashboard');

const caseStudies = {
  'aideal-dashboard': {
    ...aidealDashboard,
    subtitle: aidealDashboard.summary,
    tags: ['B2B SaaS', 'Dashboard'],
    roleTitle: aidealDashboard.role,
    when: aidealDashboard.date,
    decisionsTitle: 'Make key metrics easy to read and discuss from the client view',
    outcomeTitle: 'Reduce reporting effort for CSMs and build client trust in the product'
  },
  'aideal-creation': {
    ...aidealCreation,
    subtitle: aidealCreation.summary,
    tags: ['B2B SaaS', 'Workflow Design'],
    roleTitle: aidealCreation.role,
    when: aidealCreation.date,
    decisionsTitle: 'Redesign the workflow from setup to pre-publish checks',
    outcomeTitle: 'Users across countries found the new flow easier to learn and more efficient'
  },
  'handsup-live': {
    ...handsupLive,
    subtitle: handsupLive.summary,
    tags: ['Live Commerce', 'Mobile App'],
    roleTitle: handsupLive.role,
    when: handsupLive.date,
    decisionsTitle: 'Make audience and product controls available during the stream',
    caption: 'Preparing a live sale. Wireframe on the left, product interface on the right.',
    outcomeTitle: 'Designed the workflow from product setup to live selling'
  },
  'handsup-cart': {
    ...handsupCart,
    subtitle: handsupCart.summary,
    tags: ['Live Commerce', 'Product Management'],
    roleTitle: handsupCart.role,
    when: handsupCart.date,
    decisionsTitle: 'Unify the UI flow while resolving cross-market payment and logistics rules',
    caption: 'Redesigned 3-step live-stream checkout: Review Items, Shipping & Payment, and Order Complete.',
    outcomeTitle: 'Shipped across markets as a key advantage for live sellers'
  },
  'handsup-orders': {
    ...handsupOrders,
    subtitle: handsupOrders.summary,
    tags: ['Live Commerce', 'Product Management'],
    roleTitle: handsupOrders.role,
    when: handsupOrders.date,
    extraVisuals: [
      { file: 'handsup_order_2.avif', alt: 'HandsUP order detail page with 5-step progress bar and buyer-seller chat', caption: 'Order detail view combining a 5-step status bar, manual completion controls, item breakdown, and buyer-seller messages.' },
      { file: 'handsup_order_3.avif', alt: 'HandsUP edit order items modal with real-time stock validation', caption: 'Item editing modal with real-time inventory validation to prevent overselling.' },
      { file: 'handsup_order_4.avif', alt: 'HandsUP split order modal for resetting payment and shipping fee', caption: 'Split-order modal allowing merchants to keep original methods with an added shipping fee or assign new ones.' }
    ],
    decisionsTitle: 'Synthesize merchant needs into a scalable order-rule matrix',
    caption: 'Order A × Order B merge rule matrix across payment and shipping statuses.',
    outcomeTitle: 'Shipped a market-differentiating capability integrated with 17 LIVE'
  },
  'worklink-clockin': {
    ...worklinkClockin,
    subtitle: worklinkClockin.summary,
    tags: ['HR Software', 'App', 'Mobile & Web'],
    roleTitle: worklinkClockin.role,
    when: worklinkClockin.date,
    decisionsTitle: 'Connect mobile clock-in, overtime requests, and manager audits',
    caption: 'GPS-verified mobile clock-in and confirmation screen with a direct overtime application entry.',
    outcomeTitle: 'Unified mobile attendance, overtime, and manager review into one clear flow'
  },
  'worklink-dashboard': {
    ...worklinkDashboard,
    subtitle: worklinkDashboard.summary,
    tags: ['Workplace App', 'Responsive Dashboard'],
    roleTitle: worklinkDashboard.role,
    when: worklinkDashboard.date,
    decisionsTitle: 'Surface conversations first with responsive cross-platform layouts',
    caption: 'WorkLink mobile home dashboard featuring profile status, top conversations, and company announcements.',
    outcomeTitle: 'Replaced legacy clutter with a responsive, conversation-first home experience'
  },
  funpodium: {
    ...selectedWork.find(project => project.id === 'funpodium'),
    subtitle: 'Simplified search and review so CS and Compliance teams can quickly find the information they need across large volumes of player and transaction records.',
    decisionsTitle: 'Restructuring back-office information around team workflows',
    outcomeTitle: 'Fewer page switches, faster support',
    roleTitle: 'UX Designer', scope: 'Information Architecture · High-Density Tables & Search · Record Editing · Design System', when: 'Released Oct 2022',
    extraVisuals: [
      { file: 'funpodium_filter_table.png', alt: 'FUNPODIUM back-office filters and high-density data table', caption: 'Advanced filters and a high-density data table alongside the main navigation.' },
      { file: 'funpodium_detail_edit.png', alt: 'FUNPODIUM record detail with inline status edits and section-level forms', caption: 'The record detail page uses inline status edits or section-level forms depending on the risk of changing each field.' }
    ],
    question: 'How might we reorganize a sprawling back office for precise lookup and safe record editing?',
    context: 'CS uses this online gaming back office to handle player inquiries, while Compliance investigates account security and unusual activity. As the business grew, scattered information and slow searches made it harder to see the full picture of an account. Repeated steps raised the risk of mistakes.',
    approach: 'I mapped where the old workflows broke down and worked with Research to learn how the two teams search and review records. After clarifying business rules with PMs and engineers, I redesigned the site structure, data tables, search, and the way users view and edit individual records.',
    decisions: [
      'Reorganize navigation and page hierarchy around CS and Compliance tasks, bringing player status and risk information together.',
      'Add multi-condition filters, quick sorting, and clearer column hierarchy so teams can find player and transaction records with less switching between pages.',
      'Separate viewing and editing based on each field’s purpose and risk. Remove redundant steps and confirmations to speed up edits and reduce mistakes.',
      'Build a back-office design system on Ant Design with shared patterns for tables, forms, status labels, and responsive behavior so future modules stay consistent.'
    ],
    outcome: 'Customer Support can now look up player details, review records, and make the necessary edits on one screen. Bringing these tasks together reduced page switching, shortened the time it took to resolve issues, and cut down on errors. The Customer Support team was more satisfied with the new workflow.',
    caption: 'Revamped online gaming back office with clearer Information Architecture, data tables, and streamlined editing.'
  },
  'identity-verification': {
    ...selectedWork.find(project => project.id === 'identity-verification'),
    subtitle: 'A shared OTP flow for 3 brands and 4 languages that lets users resume deposits or withdrawals after verification.',
    decisionsTitle: 'Keeping the task in view with a shared verification flow tailored to each brand and language',
    outcomeTitle: 'Higher verification completion and fewer support tickets',
    roleTitle: 'UX Designer', scope: 'Flow Redesign · Multi-Brand Design System · Localization Architecture', when: 'Released Mar 2026',
    question: 'How can we fit account verification into the task at hand and support multiple brands and languages?',
    context: 'This verification experience serves three brands across three markets. Before a deposit, withdrawal, or other sensitive action, users must verify their phone number or email. In the legacy flow, tapping Deposit redirected users to a separate full-page screen without explaining why, required manually requesting a code, and failed to return them to Deposit afterward—causing unnecessary drop-offs.',
    approach: 'I reframed OTP from a disruptive detour into an inline checkpoint within the original task: Deposit → Verification → Continue Deposit. By clarifying intent upfront and automating code delivery, the interaction keeps users anchored to what they came to complete.',
    decisions: [
      'Use a Bottom Sheet on mobile and a Popup on desktop titled “Complete Verification to Deposit,” keeping the underlying balance and action context visible.',
      'Automatically send the OTP upon opening with clear SMS feedback, OS autofill support, and a visible resend cooldown—removing manual steps.',
      'Build one reusable OTP component powered by color variables so Brand A, Brand B, and sister products share identical interaction rules while adapting to each brand’s theme.',
      'Establish a Figma string database covering Simplified Chinese, Vietnamese, Thai, and one shared internal language—scaling four language versions without duplicating UI screens.'
    ],
    outcome: 'The redesigned flow keeps users anchored to their deposit or withdrawal task, resulting in higher OTP completion rates, faster verification times, and fewer verification-related support tickets. Meanwhile, the multi-brand component and string database let engineering maintain a single shared codebase across three brands and four languages.',
    caption: 'Mobile Bottom Sheet across Brand A and Brand B showing auto-sent OTP, SMS autofill, and resend states while keeping the underlying account context visible.'
  },
  'seasons-pick': {
    ...selectedWork.find(project => project.id === 'seasons-pick'),
    liveUrl: 'https://seasons-pick.vercel.app/',
    visual: 'seasons-pick-v51-zh-hero-full-2x.png?v=2',
    visualSize: [2480, 1600],
    visualAlt: '好時菜 v5.1 正式版手機畫面，由左至右為今日推薦、全部蔬果的菌菇分類，以及 E1 柳丁的詳細分析',
    subtitle: '把蔬果行情轉成採買建議，從決定買什麼、和攤商溝通，到回家料理。',
    roleTitle: '產品設計主導 · 一人與 AI 協作建置', scope: '使用者流程與資訊架構 · Design System · Product Spec · AI 協作開發與上線', when: '2026 年 12 月 10 日正式上線',
    caption: 'v5.1 正式版手機畫面。由左至右為今日推薦、全部蔬果的菌菇分類，以及柳丁（E1）的詳細分析。',
    sections: [
      {
        id: 'overview', title: '到了市場，怎麼快速決定買什麼？',
        paragraphs: [
          '對剛開始自己買菜、下廚的人來說，走到攤位前，面對琳瑯滿目的蔬果，很難當場判斷哪些正當季、哪些正值盛產，以及今天哪些值得買。',
          '面對 600 多筆開放資料與複雜的農產交易規格，好用的採買工具需要清晰的資訊架構與貼近市場現場的決策流程。我主導整體 UX 架構、Design System 與 Product Spec，並透過 AI 協作獨立完成從 0 到 1 的開發與上線，讓使用者先從今日推薦找到方向，再一路銜接到挑選、買菜字卡與料理指南。'
        ]
      },
      {
        id: 'recommendations', label: '使用體驗設計', title: '01｜先給今日精選品項，再讓人瀏覽更多選擇',
        paragraphs: [
          '面對數百種蔬果，直接列出完整清單容易造成選擇疲勞。首頁採漸進式揭露：先以「今日精選」給還沒想法的人一個低門檻起點，再依類別展開比較；卡片只回答「為什麼現在推薦」，把挑選與料理細節收進詳情頁，維持市場現場的掃讀速度。'
        ],
        visuals: [
          { file: 'seasons-pick-v51-zh-picks-full-2x.jpg', size: [471, 1024], alt: '今日推薦頁的今日精選、分類卡片與完整底部導覽', caption: '今日精選先提供一個採買選擇。' },
          { file: 'seasons-pick-v51-zh-detail-full-2x.jpg', size: [471, 1024], alt: '圓葉菠菜詳情，顯示行情建議、挑選與料理入口及買菜字卡', caption: '圓葉菠菜詳情說明目前的採買建議。選擇「挑選 &amp; 料理」可開啟指南。' }
        ]
      },
      {
        id: 'catalog', title: '02｜以常用品名顯示，將過多的規格整合',
        paragraphs: [
          '官方 API 的「萵苣菜 - 本島尖葉」，在市場上通常叫「A 菜」。我用 AI 整理官方品名並提出常用名稱，再逐一確認是否符合日常買菜用語。列表卡片顯示「A 菜」，搜尋也支援官方品名。',
          '此外，我將同一種菜的不同交易規格（如一般、不留葉、留外葉）在列表整併為單張卡片，避免重複品項干擾視線，讓使用者在市場能更快掃完選項；點入詳情頁後再透過分頁切換並獨立計算各規格行情，兼顧快速辨識與數據準確性。'
        ],
        visuals: [
          { file: 'seasons-pick-v51-li4-zh-2x.jpg', size: [815, 648], alt: 'A 菜詳細分析，顯示官方原名 LI4・萵苣菜 - 本島尖葉與「多比較」訊號', caption: '詳細分析以常用名「A 菜」為標題，並在下方保留官方原名「LI4・萵苣菜 - 本島尖葉」。' },
          { file: 'seasons-pick-v51-zh-cabbage-full-2x.jpg', size: [815, 746], alt: '初秋高麗菜詳情頁的一般、不留葉、留外葉規格分頁', caption: '初秋高麗菜在詳情頁以分頁切換一般、不留葉與留外葉。' }
        ]
      },
      {
        id: 'market', title: '03｜用近 90 日看近期行情，用近一年看長期趨勢',
        paragraphs: [
          '我把交易資料拆成「近 90 日」與「近一年」兩個視圖：買菜前用近 90 日掌握近期波動與單日價量；想確認這波漲跌在全年中的位置，則切到按週彙整的年度視圖，讓手機螢幕也能看清長期起伏。',
          '折線顯示週均批發價、長條顯示交易量，讓一般人不用懂統計名詞，也能直覺對照供貨量與價格的消長。缺資料的週次不補零，改以斷線與灰底標示，避免誤讀為零元成交。'
        ],
        visuals: [
          { file: 'seasons-pick-v51-zh-90-full-2x.jpg', size: [815, 746], alt: '白梗花椰菜近 90 日的價格折線與每日交易量長條', caption: '近 90 日視圖保留每日交易量，方便對照近期價格變化。' },
          { file: 'seasons-pick-v51-zh-365-full-2x.jpg', size: [815, 746], alt: '白梗花椰菜近一年的價格折線與每週交易量長條', caption: '近一年視圖按週彙整量價，方便把近期的變動放回一整年來看。' }
        ]
      },
      {
        id: 'shopping-to-table', navLabel: '採買到料理', title: '04｜讓選好的蔬果買得到、煮得成',
        subsections: [
          {
            title: '用圖像字卡跨過攤位前的語言障礙',
            paragraphs: [
              '英文版讓不懂華語的使用者能自行瀏覽與選菜。到了攤位，我設計了可直接出示給攤商的蔬果字卡，把蔬果圖片與中文品名放在一起。即使不會念出菜名，使用者也能指著字卡確認要買的品項。'
            ],
            visual: { file: 'seasons-pick-v51-zh-shopping-card-full-2x.jpg', size: [830, 1080], alt: '豌豆芽買菜字卡彈窗，顯示蔬果圖片、中文品名與「老闆您好，我要買這個」', caption: '以豌豆芽為例，字卡把品項照片、中文品名與採買用語放在一起，可直接出示給攤商。' }
          },
          {
            title: '在同一頁接續挑選、保存與料理',
            paragraphs: [
              '「怎麼挑怎麼煮」依蔬果提供挑選、保存與料理建議，並說明該品項的營養成分。使用者在市場能先確認怎麼挑，回家後也能查怎麼保存，再依手邊食材決定做哪道菜。頁尾接上料理配料的購物連結，需要補買時可直接從該道料理出發。'
            ],
            visual: { file: 'seasons-pick-v51-li71-zh-2x.png', size: [634, 470], alt: '紅捲萵苣的詳細分析頁，顯示品項圖片、推薦理由，以及挑選與料理和買菜字卡的按鈕', caption: '紅捲萵苣的詳情頁把兩個入口放在品名下方：點「挑選 &amp; 料理」查看指南，或點「買菜字卡」開啟可出示給攤商的字卡。' }
          }
        ]
      },
      {
        id: 'planning', label: '專案規劃', title: '從建立採買推薦，到串起市場與廚房',
        subsections: [
          {
            title: '階段一｜建立有意義的推薦訊號 & 品項詳細頁架構',
            paragraphs: ['先抓取 10 日行情進行推薦條件探討，避免過多資訊拖慢開發速度，並以最小數據快速呈現基本 UI 內容。']
          },
          {
            title: '階段二｜驗證中期價格脈絡與圖表可讀性',
            paragraphs: ['先以葉菜類測試 90 日歷史資料與雙軸圖表，確認手機上的價格位置與供需變化容易判讀後，再擴展至五大類蔬果。']
          },
          {
            title: '階段三｜補齊全年季節脈絡，維持小螢幕易讀性',
            paragraphs: ['分月回補 365 日資料並設計按週彙整的年度視圖，避免大量數據壓縮手機版面，協助使用者從全年尺度判斷菜價高低。']
          },
          {
            title: '階段四｜補上挑選與料理指南，支援跨語言採買',
            paragraphs: ['加入蔬果挑選與料理指南、英文版與買菜字卡，讓使用者從決定買什麼，到與攤商確認品項、回家料理，都有資訊可用。']
          }
        ]
      },
      {
        id: 'implementation', label: '開發與交付', title: '以 UX 規格與 Design System 引導 AI，完成從資料到上線的獨立交付',
        subsections: [
          {
            title: '串接農糧署 API，先定義體驗與數據驗收規則',
            paragraphs: [
              '我先在 Product Spec 明訂推薦門檻、近 7 日資料新鮮度與缺值處理原則（如無交易週次不補零），再與 AI 協作串接農糧署 037 API。驗收時逐一核對 90 日區間邊界，並確保使用者切換語言或交易規格後，仍能保留原本選取的圖表期間。'
            ]
          },
          {
            title: '依買菜到下廚的任務順序，設計 AI 內容產出框架',
            paragraphs: [
              '我依照使用者從挑選、保存到料理的實際順序規劃內容結構，讓 AI 協助起草各品項的指南與食譜配料，並將配料與料理情境綁定，讓購物連結能自然接續當下的下廚需求。'
            ]
          },
          {
            title: '把視覺與辨識度標準寫成可重用的 AI Skill',
            paragraphs: [
              '為了確保數百張蔬果圖在手機卡片上好辨識，我將去背、構圖比例與留白規範整理成 AI Skill 與 prompt 模板進行批次處理，並以實際卡片逐一檢視呈現效果；同時將 Design System 與 Product Spec 整理成可瀏覽的規格頁，讓 AI 與後續擴充都有一致的依據。'
            ]
          },
          {
            title: '用 Git 管理版本迭代，獨立發布至 Vercel',
            paragraphs: [
              '即使是一人開發，我仍透過 Git 為每個主要版本保留可比對與回復的基準，從早期 web prototype 到正式站上線皆獨立完成驗證與發布。'
            ]
          }
        ]
      },
      {
        id: 'outcome', label: '專案成果', title: '從原型到正式上線，串起選菜、採買與料理',
        paragraphs: [
          '好時菜於 2026 年 12 月 10 日正式上線。使用者可以用中英文瀏覽當季建議與行情，到攤位出示蔬果字卡，再回到同一個品項頁查看料理方式或補買配料。',
          '開發階段以五大類蔬果、634 個官方作物代碼和 629,197 筆市場紀錄建立資料基礎。我也留下可持續擴充的 Design System、Product Spec 與版本紀錄，支援後續新增品項、內容與功能。'
        ]
      },
      {
        id: 'learnings', label: '設計反思', title: '上線後優先驗證的 4 個核心體驗假設',
        subsections: [
          {
            title: '今日精選會影響使用者先看什麼',
            paragraphs: [
              '把一項蔬果放在最前面，能幫買菜新手快速開始，也會讓他更傾向先考慮這項。我把推薦理由放在卡片上。下一輪會請使用者先說出自己的選擇理由，再觀察看到攤位的售價與品相後，是否仍能做出自己的判斷。'
            ]
          },
          {
            title: '合併品項後，仍要看得出規格差異',
            paragraphs: [
              '把初秋高麗菜的不同交易規格合併成一張卡，讓列表更容易掃讀，辨認規格的負擔也移到詳情頁。我會用「比較一般與留外葉的行情」這個任務，觀察使用者是否看得出目前選的是哪個規格，以及切換後哪些數字跟著變。'
            ]
          },
          {
            title: '行情圖要回答買菜時的問題',
            paragraphs: [
              '近 90 日保留每日交易量，近一年則按週彙整。這個取捨讓長期趨勢在手機上更容易讀。我會請使用者說明目前價格是否只是比前幾週高，還是放在全年也算偏高，藉此判斷接下來該先調整摘要、圖例，還是兩種期間的切換方式。'
            ]
          },
          {
            title: '買菜字卡同時有兩位讀者',
            paragraphs: [
              '買菜的人要在開口前快速找到字卡，攤商看到螢幕時，需要一眼看懂品項和買家的意思。我會觀察兩件事：不熟華語的使用者能否在需要時自己打開字卡，以及攤商只看畫面能否確認對方要買什麼。這能幫我決定先改善入口，還是調整字卡本身的資訊層級。'
            ]
          }
        ]
      }
    ]
  }
};

const allWorkItems = [...selectedWork, ...projects];

const pageURL = new URL(window.location.href);
const isHome = Boolean(document.getElementById('main-content'));
const isCv = Boolean(document.getElementById('cv-content'));
const caseSlug = document.getElementById('case-content') ? pageURL.searchParams.get('project') : null;
const isSeasonsPick = caseSlug === 'seasons-pick';
const hasLanguagePreview = isHome || isCv || Object.hasOwn(caseStudies, caseSlug);
const requestedLanguage = pageURL.searchParams.get('lang');
const language = ['zh', 'en'].includes(requestedLanguage)
  ? requestedLanguage
  : isSeasonsPick ? 'zh' : 'en';

const seasonsPickEnglish = {
  lang: 'en',
  company: 'Personal project',
  title: 'Season’s Pick',
  tags: ['Design × AI', 'Vibe Coding', 'Product Design', 'Design Systems'],
  visual: 'seasons-pick-v51-en-hero-full-2x.png?v=2',
  visualAlt: 'Season’s Pick v5.1 English mobile release showing Today’s Picks, the Mushrooms filter in All Produce, and Sweet Orange details',
  subtitle: 'From produce market data to practical guidance on what to buy, how to ask for it at the stall, and what to cook at home.',
  roleTitle: 'Lead UX / Product Designer · Solo AI Builder',
  scope: 'UX Architecture · Design System · Product Spec · AI-Assisted Build & Launch',
  when: 'Launched December 10, 2026',
  caption: 'v5.1 English mobile release. From left to right: Today’s Picks, Mushrooms in All Produce, and Sweet Orange details.'
};

const seasonsPickEnglishSections = {
  overview: {
    title: 'How can shoppers decide what to buy once they reach the market?',
    paragraphs: [
      'For people just starting to shop for produce and cook at home, a market stall offers plenty of choices and few clues about what’s in season, what’s plentiful, and what’s worth buying today.',
      'Turning 600+ crop codes and complex market variants into a useful shopping tool takes clear information architecture and stall-ready decision flows. I led the UX architecture, design system, and product spec, and partnered with AI to build and ship Season’s Pick solo from 0 to 1—guiding shoppers from today’s picks to picking tips, visual stall cards, and cooking ideas.'
    ]
  },
  recommendations: {
    label: 'UX Design',
    title: '01｜Show Today’s Pick first, then let shoppers browse more options',
    paragraphs: [
      'Listing hundreds of items upfront causes decision fatigue. The home screen uses progressive disclosure: Today’s Picks offers one low-friction starting point before shoppers browse by category. Cards answer only why an item is recommended, keeping selection and cooking tips in the detail view so scanning stays fast.'
    ],
    visuals: {
      'seasons-pick-v51-zh-picks-full-2x.jpg': {
        file: 'seasons-pick-v51-en-picks-full-2x.jpg',
        alt: 'English Today’s Picks screen with a featured item and category filters',
        caption: 'The featured item gives shoppers one option to start with.'
      },
      'seasons-pick-v51-zh-detail-full-2x.jpg': {
        file: 'seasons-pick-v51-en-detail-full-2x.jpg',
        alt: 'English round-leaf spinach detail page showing market advice and buttons for the cooking guide and shopping card',
        caption: 'The round-leaf spinach detail page explains the current market advice and provides a shortcut to the picking and cooking guide.'
      }
    }
  },
  catalog: {
    title: '02｜Use familiar names and group market variants',
    paragraphs: [
      'The official API records A choy as “<span lang="zh-Hant">萵苣菜 - 本島尖葉</span>,” while shoppers usually call it “<span lang="zh-Hant">A 菜</span>.” I used AI to suggest everyday names across the catalog and reviewed them one by one. List cards use familiar names, and search also accepts the official names.',
      'I also grouped trading variants of the same vegetable (such as standard, outer leaves removed, or outer leaves retained) into a single list card. This eliminates duplicate clutter so shoppers can scan options faster at the stall, while variant tabs in the detail view calculate each price independently.'
    ],
    visuals: {
      'seasons-pick-v51-li4-zh-2x.jpg': {
        file: 'seasons-pick-v51-li4-en-2x.jpg',
        alt: 'A-Choy Lettuce detail screen showing the Chinese name and the Compare prices signal',
        caption: 'The English detail screen shows “A-Choy Lettuce” as the title and keeps the Chinese name visible underneath.'
      },
      'seasons-pick-v51-zh-cabbage-full-2x.jpg': {
        file: 'seasons-pick-v51-en-cabbage-full-2x.jpg',
        size: [815, 802],
        alt: 'Early Autumn cabbage detail page with three tabs for market variants',
        caption: 'Tabs separate the standard, outer leaves removed, and outer leaves retained variants.'
      }
    }
  },
  market: {
    title: '03｜Show recent changes over 90 days and longer trends over a year',
    paragraphs: [
      'I split market history into two views: a 90-day view to check recent swings and daily volume before shopping, and a weekly-aggregated one-year view so shoppers can see where today’s price sits across a full year on a mobile screen.',
      'Combining the price line with volume bars lets shoppers spot supply-and-price shifts intuitively without reading raw tables. Missing weeks break the line with gray shading instead of plotting zeros, so gaps aren’t mistaken for $0 trades.'
    ],
    visuals: {
      'seasons-pick-v51-zh-90-full-2x.jpg': {
        file: 'seasons-pick-v51-en-90-full-2x.jpg',
        size: [815, 746],
        alt: 'White-stem cauliflower price line and daily volume bars in the 90-day view',
        caption: 'The 90-day view shows daily trading volume alongside recent price changes.'
      },
      'seasons-pick-v51-zh-365-full-2x.jpg': {
        file: 'seasons-pick-v51-en-365-full-2x.jpg',
        size: [815, 746],
        alt: 'White-stem cauliflower price line and weekly volume bars in the one-year view',
        caption: 'The one-year view groups prices and volume by week to put recent changes in context.'
      }
    }
  },
  'shopping-to-table': {
    navLabel: 'Market to Kitchen',
    title: '04｜Help shoppers buy what they choose and turn it into a meal',
    subsections: [
      {
        title: 'Use visual cards to bridge the language gap at the stall',
        paragraphs: [
          'The English version lets shoppers who don’t speak Mandarin browse and choose produce on their own. At the stall, they can open a card with the produce photo and its Chinese name and show it to the vendor, giving both people a way to confirm the item without needing to say its name aloud.'
        ],
        visual: { file: 'seasons-pick-v51-en-shopping-card-full-2x.jpg', size: [830, 1250], alt: 'Pea sprouts shopping card dialog with a photo, the Chinese name and its pinyin, and a phrase translated into English', caption: 'The pea sprouts card shows the vendor the produce photo and Chinese name. Pinyin and an English translation help shoppers use the phrase.' }
      },
      {
        title: 'Keep picking, storage, and cooking guidance on one page',
        paragraphs: [
          'The How to Pick and Cook section offers tips on choosing and storing each item, cooking ideas, and nutrition information. Shoppers can check what to look for at the market, then return to the same page to decide how to store it or what to make. Ingredient shopping links at the bottom help them pick up anything missing from a recipe.'
        ],
        visual: { file: 'seasons-pick-v51-li71-en-2x.png', size: [634, 502], alt: 'Red Curly Lettuce detail screen in English with Pick &amp; cook, Shopping card, and a Good buy signal', caption: 'The Red Curly Lettuce (LI71) detail page places “Pick &amp; cook” and “Shopping card” directly below the produce name.' }
      }
    ]
  },
  planning: {
    label: 'Project Planning',
    title: 'From building produce recommendations to connecting the market and kitchen',
    subsections: [
      {
        title: 'Phase 1 · Meaningful signals & detail architecture',
        paragraphs: ['Start with a 10-day window to explore recommendation criteria and render the core UI quickly without data overhead slowing down iteration.']
      },
      {
        title: 'Phase 2 · Mid-term price context & chart readability',
        paragraphs: ['Test 90-day history and dual-axis charts on leafy greens first to confirm mobile readability before scaling to all five categories.']
      },
      {
        title: 'Phase 3 · Full-year seasonal context on small screens',
        paragraphs: ['Backfill 365 days by month into a weekly-aggregated annual view so shoppers can judge prices across a full year without cluttering mobile screens.']
      },
      {
        title: 'Phase 4 · Add produce guides and support shopping across languages',
        paragraphs: ['Add picking and cooking guides, an English version, and visual shopping cards to help people choose what to buy, confirm it with a vendor, and cook it at home.']
      }
    ]
  },
  implementation: {
    label: 'Development & Delivery',
    title: 'Steering AI with UX specs and a Design System for solo end-to-end delivery',
    subsections: [
      {
        title: 'Integrate Taiwan’s agricultural market API with upfront UX & data acceptance rules',
        paragraphs: [
          'Before partnering with AI to integrate Taiwan’s Agriculture and Food Agency 037 API, I defined recommendation thresholds, a seven-day freshness rule, and missing-data behavior in the Product Spec. In QA, I verified 90-day date boundaries, ensured zero-trade weeks aren’t plotted as $0, and preserved the selected chart period when switching languages or variants.'
        ]
      },
      {
        title: 'Structure the AI content workflow around the shopper’s journey',
        paragraphs: [
          'I structured the content model around a shopper’s journey from picking and storage to cooking, then used AI to draft item guides and recipe ingredients. Tying ingredients directly to each recipe keeps shopping links relevant to what someone is actually cooking.'
        ]
      },
      {
        title: 'Codify visual & scannability standards into a reusable AI Skill',
        paragraphs: [
          'To keep hundreds of produce thumbnails scannable on mobile cards, I codified background removal, framing, aspect ratio, and padding rules into a reusable AI Skill and prompt templates, then reviewed them in live cards. I also documented the Design System and Product Spec as browsable references to keep solo iterations consistent.'
        ]
      },
      {
        title: 'Track iterations in Git and manage solo releases on Vercel',
        paragraphs: [
          'Even as a solo builder, I tracked code and data iterations in Git to maintain comparable, reversible baselines—managing QA and releases from early web prototypes through the Vercel launch.'
        ]
      }
    ]
  },
  outcome: {
    label: 'Outcome',
    title: 'From prototype to public launch, connecting shopping and cooking',
    paragraphs: [
      'Season’s Pick launched on December 10, 2026. Shoppers can browse seasonal recommendations and market trends in Chinese or English, show a produce card at the stall, and return to the item page for cooking ideas and ingredient links.',
      'During development, I built the data foundation with five produce categories, 634 official crop codes, and 629,197 market records. The Design System, Product Spec, and Git history support future additions to the catalog, content, and features.'
    ]
  },
  learnings: {
    label: 'Design Reflection',
    title: '4 key UX hypotheses to validate post-launch',
    subsections: [
      {
        title: 'The featured pick shapes what shoppers consider first',
        paragraphs: [
          'Featuring one item helps new market shoppers get started and makes that item more likely to be considered. I show the reason for the recommendation on the card. In the next round, I’d ask shoppers why they chose an item, then observe how they make their own decision once they see the price and quality at the stall.'
        ]
      },
      {
        title: 'Grouping items still leaves variants to distinguish',
        paragraphs: [
          'Grouping Early Autumn Cabbage variants into one card makes the list easier to scan and moves the work of distinguishing them to the detail page. I’d ask shoppers to compare the standard and outer-leaves-kept variants, then see whether they can identify the selected tab and tell which figures change when they switch.'
        ]
      },
      {
        title: 'Market charts should answer a shopping question',
        paragraphs: [
          'The 90-day view keeps daily trading volume, while the one-year view groups it by week to keep long-term trends legible on a phone. I’d ask shoppers whether the current price is only high compared with recent weeks or also high for the year. Their answers would help me decide what to revise first: the summary, the legend, or the period switch.'
        ]
      },
      {
        title: 'The shopping card has two readers',
        paragraphs: [
          'Shoppers need to find the card quickly at the stall. Vendors need to recognize the item and understand what the shopper is asking for at a glance. I’d observe whether shoppers who don’t speak Mandarin can open the card on their own and whether vendors can identify what they want to buy from the screen alone. That would tell me whether to improve the entry point or the card’s information hierarchy first.'
        ]
      }
    ]
  }
};

const homeProjectChinese = {
  funpodium: {
    title: '線上遊戲 Back Office 系統改版',
    summary: '協助 CS Team 與 Compliance Team 更快查找會員資料與交易紀錄，並減少編輯錯誤。',
    tags: ['線上遊戲', 'B2B 後台改版', 'Information Architecture 與表格', 'Design System'],
    visualAlt: 'FUNPODIUM 線上遊戲後台管理平台畫面'
  },
  'identity-verification': {
    title: '線上遊戲跨國多品牌 OTP 驗證',
    summary: '跨三品牌重構 OTP 驗證流程，兼顧帳號安全並讓使用者順暢接續儲值與提領任務。',
    tags: ['網頁與行動裝置', '帳號安全', '多品牌 Design System', '多語系架構'],
    visualAlt: 'CXC 跨品牌手機驗證與 OTP 操作流程'
  },
  'aideal-dashboard': {
    title: 'AI 廣告成效 Dashboard 改版',
    summary: 'Revamp AI Coupon 成效 Dashboard，讓客戶快速掌握成效變化，也讓 CSM 能切換到客戶視角，一起討論成果。',
    category: 'B2B SaaS · 儀表板',
    visualAlt: 'AI Coupon 成效 Dashboard'
  },
  'aideal-creation': {
    title: 'AI Coupon 廣告建立流程改版',
    summary: '我重新整理活動設定步驟，加入免寫程式的素材編輯與預覽，並規劃跨裝置的素材呈現。',
    category: 'B2B SaaS · 流程設計',
    visualAlt: 'AI 廣告活動的基本設定畫面'
  },
  'handsup-live': {
    title: '跨國商家直播銷售 App',
    summary: '讓商家一邊主持直播，一邊回覆觀眾、展示主打商品與管理庫存。',
    category: '直播電商 · 商家 App',
    visualAlt: 'HandsUP 商家直播 App 介面'
  },
  'handsup-cart': {
    title: '跨國直播電商金物流系統',
    summary: '主導跨台灣、泰國、越南與日本的直播結帳改版，整合通用 UI 架構與各地金物流規格並順利上線。',
    category: '直播電商 · 結帳流程',
    visualAlt: 'HandsUP 購物車介面'
  },
  'handsup-orders': {
    title: '跨國直播電商拆併訂單體驗優化',
    summary: '擔任 Product Owner 主導拆單、併單與狀態調整規格並透過 Agile 開發上線，以通用規則滿足多元直播商家的出貨情境。',
    category: '直播電商 · 訂單管理',
    visualAlt: 'HandsUP 合併訂單規則矩陣表'
  },
  'worklink-clockin': {
    title: '行動出勤打卡與加班申請 App',
    summary: '為中小企業設計結合 GPS／Wi-Fi 打卡、加班申請與主管審核的模組化出勤功能，取代繁瑣的人工對帳。',
    category: '人資管理軟體 · 行動與網頁',
    visualAlt: 'WorkLink 行動出勤打卡介面'
  },
  'worklink-dashboard': {
    title: '一站式企業辦公 App Dashboard 改版',
    summary: '重整整合企業內部事務的舊版辦公 App 首頁，打造兼具 Responsive 排版與即時對話優先的跨平台工作入口。',
    category: '企業辦公 App · Dashboard',
    visualAlt: 'WorkLink 手機版企業辦公 App Dashboard 畫面'
  }
};

const funpodiumChinese = {
  ...homeProjectChinese.funpodium,
  decisionsTitle: '從使用者的工作流程出發，重新組織後台 Information Architecture',
  outcomeTitle: '減少跨頁切換，加快客服處理',
  lang: 'zh-Hant',
  subtitle: '簡化查詢與審核流程，讓 CS Team 與 Compliance Team 能從大量會員資料與交易紀錄中快速找到所需資料。',
  roleTitle: 'UX 設計師',
  scope: 'Information Architecture・高密度資料表格與搜尋・資料編輯流程・Design System',
  when: '2022 年 10 月上線',
  extraVisuals: [
    { file: 'funpodium_filter_table.png', alt: 'FUNPODIUM 後台多條件搜尋篩選與高密度資料表格畫面', caption: '多條件進階搜尋與高密度資料表格，搭配左側全站 Information Architecture 導覽。' },
    { file: 'funpodium_detail_edit.png', alt: 'FUNPODIUM 單筆資料詳情頁，呈現行內狀態編輯與分區表單編輯入口', caption: '單筆資料詳情頁：依欄位風險區分就地狀態編輯與分區表單編輯。' }
  ],
  question: '如何重整龐雜的後台架構，讓團隊精準查找並安全編輯資料？',
  context: '這套線上遊戲的 Back Office 平台，主要供 CS Team 處理玩家諮詢，以及 Compliance Team 調查帳號安全與異常紀錄。隨著業務擴張，舊後台資訊散落在各個頁面，表格與查詢效率低落、流程累積過多重複步驟，導致團隊難以快速掌握帳號全貌，也提高誤操作風險。',
  approach: '我先系統性盤點舊後台的流程斷點，並與 Research 團隊合作取得內部使用者訪談洞察，釐清 CS Team 與 Compliance Team 在高頻查詢與審核任務上的差異；接著與 PM 及工程師對齊業務規則，由全站 Information Architecture（IA） 出發，重新設計大量資料表格、搜尋機制與單筆資料的檢視及編輯體驗。',
  decisions: [
    '重整全站 Information Architecture（IA）：依據 CS Team 與 Compliance Team 的任務情境重新歸納導覽與頁面層級，將分散的會員狀態與風控資訊集中呈現。',
    '設計高密度資料表格與進階搜尋：針對龐大的玩家與交易紀錄，設計支援多條件篩選、快速排序與清晰欄位層級的表格與搜尋功能，大幅縮短跨頁查找時間。',
    '優化單筆資料的呈現與編輯方式：依欄位屬性與風險程度區分檢視與編輯狀態，合併重複步驟與多餘確認，降低誤改風險並加快處理速度。',
    '建立基於 Ant Design 的後台 Design System：統一表格、表單、狀態標籤與 responsive behavior 規範，讓大型後台在後續擴充模組時維持一致體驗。'
  ],
  outcome: '改版後，客服能在同一畫面查閱會員資料、核對紀錄並完成必要的編輯。原本分散在不同頁面的操作集中後，客服切換頁面的次數變少，處理問題更快，操作錯誤也減少。客服團隊對新版的作業流程更滿意。',
  caption: '全面改版後的線上遊戲 Back Office，具備更清晰的 Information Architecture、資料表格與編輯流程。'
};

const identityVerificationChinese = {
  ...homeProjectChinese['identity-verification'],
  decisionsTitle: '保留操作脈絡，共用驗證流程，兼顧品牌特色與多語系',
  outcomeTitle: '驗證完成率提升，客服工單減少',
  lang: 'zh-Hant',
  subtitle: '為 3 個品牌、4 種語言設計共用的 OTP 驗證流程，讓使用者驗證後能接續儲值或提領。',
  roleTitle: 'UX 設計師',
  scope: '流程重構・Multi-Brand Design System・多語系架構',
  when: '2026 年 3 月上線',
  question: '如何讓帳號驗證融入原有操作，並支援多品牌與多語系？',
  context: '這套驗證體驗服務跨三個市場的三個不同品牌。在進行儲值、提領等敏感操作前，使用者必須完成手機或 Email 驗證。在舊版流程中，點選「儲值」後會直接跳離原頁面進入獨立的驗證全頁，不僅未說明驗證目的、需手動點擊發送驗證碼，驗證完成後也不會自動帶回儲值頁，造成明顯的流程中斷與流失。',
  approach: '我將 OTP 從「被迫跳離的獨立頁面」重新定義為任務中的暫時性檢查點：「儲值 → 驗證 → 自動接續儲值」。透過在入口處即明確說明目的並簡化取碼步驟，讓安全規範與使用者的原始意圖保持連貫。',
  decisions: [
    '行動裝置採用 Bottom Sheet、桌面版採用 Popup，並以「完成驗證以繼續儲值」直接交代目的，讓背後的帳戶與操作脈絡保持可見。',
    '開啟彈窗即自動發送 OTP 並顯示發送提示，結合系統簡訊自動帶入（SMS Autofill）與明確的重發倒數，省去手動取碼與切換複製的步驟。',
    '建立單一可複用的 OTP 元件，透過色彩變數（Color Variables）切換不同品牌的淺／深色主題與主色調，同時共用同一套驗證規則。',
    '在 Figma 建立涵蓋簡體中文、越南文、泰文與內部共用語言的字串資料庫，無需重畫介面即可同步支援四種語言版本。'
  ],
  outcome: '改版後讓使用者能順暢接續原本的儲值或提領任務，不僅提升了 OTP 驗證完成率、縮短完成驗證所需的時間，也讓客服詢問驗證流程的工單隨之減少；同時，多品牌共用元件與字串資料庫讓工程團隊只需維護一套架構，即可支援三個品牌與四種語言。',
  caption: '跨品牌（Brand A / Brand B）手機版 Bottom Sheet 驗證流程：開啟即自動發送 OTP、支援簡訊自動帶入，並保留背景帳戶脈絡。'
};

const aidealDashboardChinese = {
  ...homeProjectChinese['aideal-dashboard'],
  lang: 'zh-Hant',
  subtitle: homeProjectChinese['aideal-dashboard'].summary,
  tags: ['B2B SaaS', '儀表板'],
  roleTitle: 'UX 設計師',
  scope: '使用者訪談・wireframe・interactive prototype・usability testing',
  when: '2020 年 10 月上線',
  question: '如何讓客戶快速看出成效變化，也讓 CSM 用同一個畫面討論成果？',
  context: '這個儀表板服務兩種使用者。客戶端的行銷人員需要看出每日成效的趨勢，也要知道累計指標代表什麼。內部 CSM在和客戶討論成效時，還得確認哪些數字是對方看得到的。',
  approach: '我訪談了行銷人員與 CSM，找出他們讀儀表板時卡住的地方，再決定哪些指標該先看、每日趨勢怎麼呈現，以及 CSM 如何切換視角。我用 wireframe 和 interactive prototype 探索這些做法，再請使用者實際操作。',
  decisionsTitle: '優先呈現關鍵成效，讓 CSM 用客戶畫面說明',
  decisions: [
    '先看整體，再追每日變化。我把轉換率、轉換價值與營收成長放在最上方的卡片，並用折線圖呈現每日轉換率，方便找出成效起伏的時間。',
    '讓每次比較都有清楚的範圍。我釐清指標定義與哪些數字適合累計，再提供時間區間、裝置及受眾分群篩選，讓行銷人員能聚焦在想比較的資料。',
    '討論成效前，先確認客戶看到什麼。我加入管理端與客戶視角的快速切換，讓 CSM 在解讀數字前，能先確認客戶眼前有哪些指標。'
  ],
  outcomeTitle: '降低 CSM 製作成效報告成本，提高客戶與產品的信任感',
  outcome: 'Dashboard 將關鍵指標與每日趨勢集中在一起，方便 CSM 準備成效報告。和客戶討論時，CSM 可以切換到客戶視角，讓雙方用同一組數字說明與核對結果。測試參與者肯定成效卡片與趨勢圖，CSM 也建議更清楚區分內部使用與客戶可見的指標。'
};

const aidealCreationChinese = {
  ...homeProjectChinese['aideal-creation'],
  lang: 'zh-Hant',
  subtitle: homeProjectChinese['aideal-creation'].summary,
  tags: ['B2B SaaS', '流程設計'],
  roleTitle: 'UX 設計師',
  scope: '客戶與內部訪談・Interactive Wireframe Testing',
  when: '2021 年 1 月上線',
  extraVisuals: [
    { file: 'appier_campaign_creation_2_creative.avif', alt: 'AI 廣告活動素材編輯介面', caption: '用視覺化操作編輯素材，並在設定過程中預覽。' }
  ],
  question: '如何讓行銷人員跟著步驟完成設定，不用寫程式也能確認素材在不同裝置上的呈現？',
  context: '舊版建立流程有七個步驟，但使用者常不清楚下一步要做什麼。客製素材需要懂 HTML／CSS，發布前無法預覽，素材也無法適應不同的螢幕尺寸。',
  approach: '我訪談行銷人員與 CSM，依照他們遇到的問題重新整理設定步驟，探索視覺化編輯與預覽的做法，再用 wireframe 和 interactive prototype 請使用者實際操作。',
  decisionsTitle: '重整從活動設定到發布前檢查的流程',
  decisions: [
    '我重新整理原本七個步驟中的相關設定，加入進度提示並釐清欄位文字，讓行銷人員知道自己在哪一步、接下來要做什麼。',
    '我把原本需要用 HTML／CSS 調整的常用設定做成視覺化操作。行銷人員可以直接加入倒數計時、按鈕和圖片，也能設定主色。',
    '我加入即時預覽，讓行銷人員邊改邊確認素材效果，發布前就能檢查。',
    '我規劃 responsive layouts，讓同一份素材能適應不同的螢幕尺寸。'
  ],
  outcomeTitle: '多國使用者回饋，新版更好上手，操作更有效率',
  outcome: '來自多個國家的使用者回饋，新版的步驟更容易理解，上手與操作也更有效率。日本與東南亞的 CSM 另提出，希望增加更多互動元件與客製選項。'
};

const handsupLiveChinese = {
  ...homeProjectChinese['handsup-live'],
  lang: 'zh-Hant',
  subtitle: homeProjectChinese['handsup-live'].summary,
  tags: ['直播電商', '行動 App'],
  roleTitle: 'UX 設計師',
  scope: '使用者訪談・wireframe',
  when: '2019 年 8 月上線',
  extraVisuals: [
    { file: 'handsup_live_2.avif', alt: 'HandsUP 直播畫面的 wireframe 與產品介面', caption: '直播畫面保留觀眾留言與主打商品資訊，商家主持時也能隨時查看。' },
    { file: 'handsup_live_3.avif', alt: 'HandsUP 直播商品清單的 wireframe 與產品介面', caption: '商家可從清單挑選直播商品，並依介紹順序切換目前主打的品項。' }
  ],
  question: '如何讓商家邊主持直播，邊回覆觀眾與管理商品？',
  context: 'HandsUP 服務台灣、日本、泰國與越南。訪談發現，商家和創作者開播時得同時留意觀看人數與留言、介紹商品，還要掌握庫存。',
  approach: '我訪談商家與創作者，釐清哪些操作必須在直播中完成，再用 wireframe 設計觀眾互動、商品展示與庫存管理的流程。',
  decisionsTitle: '讓商家直播時就能處理互動與商品操作',
  decisions: [
    '直播中保留即時觀看人數與留言，讓商家能邊主持邊掌握觀眾反應。',
    '讓商家直接在 App 裡新增商品、管理庫存。',
    '讓觀眾從直播看到目前主打的商品，並開啟商品詳情購買。',
    '探索直播小遊戲，讓觀眾有更多方式參與。'
  ],
  caption: '直播前的商品準備畫面。左圖為 wireframe，右圖為產品介面。',
  outcomeTitle: '完成從開播準備到直播銷售的流程設計',
  outcome: '行動版 wireframe 涵蓋開播前設定商品與庫存，以及直播中查看留言、展示主打商品。商家可以在直播介面掌握觀眾反應，觀眾也能直接開啟正在介紹的商品。'
};

const handsupCartChinese = {
  ...homeProjectChinese['handsup-cart'],
  lang: 'zh-Hant',
  subtitle: homeProjectChinese['handsup-cart'].summary,
  tags: ['直播電商', 'Product Management'],
  roleTitle: '產品經理（PM）',
  scope: '使用者研究・跨國規格定義・Agile 開發交付',
  when: '2020 年 2 月上線・台灣、泰國、越南與日本',
  extraVisuals: [
    { file: 'handsup_cart_flow.avif', alt: 'HandsUP 舊版與新版跨國結帳流程盤點圖', caption: '從舊版痛點盤點到新版三步驟流程：將折扣碼前置，並調整取貨與付款順序以解決金額計算衝突。' }
  ],
  question: '如何用一套通用 UI 架構，同時滿足四個市場的金物流與結帳差異？',
  context: 'HandsUP 服務台灣、泰國、越南與日本的直播電商。舊版結帳將折扣碼、取貨與付款方式混在同一層，容易造成金額計算與代收限額衝突；同時各國消費習慣差異大（例如泰國與越南高度依賴貨到付款），需要一套能兼顧系統一致與在地金物流的解決方案。',
  approach: '我主導前期研究與舊流程盤點，在 PM 會議中與各國 PM 對齊當地金流串接與規格差異，並與台灣的 UI/UX 及開發團隊以 Agile 方式協作推進上線。設計上維持四國通用的核心介面，僅針對地址欄位與在地金物流規則做彈性適配。',
  decisionsTitle: '重整結帳順序，以通用介面支援跨國金物流規則',
  decisions: [
    '重整為三步驟結帳架構（確認商品 → 運送與付款 → 成立訂單），並將折扣碼前置到購物清單頁，讓折後金額能正確計算免運門檻。',
    '將「選擇取貨方式」排在「選擇付款方式」之前，先確認宅配或超商取貨再帶出對應的貨到付款與金額上限，並自動記憶常用寄送資訊。',
    '區分「直播限時商品（含結帳期限與低庫存提示）」與「一般賣場商品」，並強化線下付款（虛擬帳號／超商代碼）的下一步指引。',
    '保持四國共用同一套 UI 框架，同時與各地 PM 合作完成在地金流串接、支援泰越高度依賴的貨到付款流程，並依國別調整地址欄位。'
  ],
  caption: '重新設計後的三步驟直播購物車介面：確認商品、運送與付款、成立訂單。',
  outcomeTitle: '順利上線四國市場，成為當地直播主採用的關鍵優勢',
  outcome: '新版結帳流程順利上線後，獲得各國營運團隊的正面回饋。尤其在多數賣家仍仰賴社群軟體（如 Facebook）與人工線下對帳的市場中，HandsUP 整合完善的金流與物流系統成為推行給當地直播主時的強大競爭優勢。'
};

const handsupOrdersChinese = {
  ...homeProjectChinese['handsup-orders'],
  lang: 'zh-Hant',
  subtitle: homeProjectChinese['handsup-orders'].summary,
  tags: ['直播電商', 'Product Management'],
  roleTitle: '產品經理（PM）',
  scope: '商家訪談・狀態規則矩陣・Agile 開發交付',
  when: '2020 年 4 月上線',
  extraVisuals: [
    { file: 'handsup_order_2.avif', alt: 'HandsUP 訂單詳情頁，包含五段進度條、手動完成訂單與買賣家留言', caption: '單筆訂單詳情頁：整合五段進度條、手動完成訂單按鈕、購買明細與右側訂單留言。' },
    { file: 'handsup_order_3.avif', alt: 'HandsUP 編輯購買明細彈窗與即時庫存防呆提示', caption: '編輯購買明細彈窗：調整數量時即時檢查剩餘庫存，避免商家超賣。' },
    { file: 'handsup_order_4.avif', alt: 'HandsUP 拆開訂單彈窗，設定拆單後的金物流與運費', caption: '拆開訂單彈窗：可選擇沿用原金物流並補收運費，或為拆出的訂單重新指定付款與貨運方式。' }
  ],
  question: '如何在不做單一客製化的前提下，滿足多元直播商家的出貨彈性？',
  context: '直播銷售常遇到熱門商品現場售罄而需要拆單出貨，也有買家跨場次下單希望合併寄送，或是門市自取需要手動更新狀態。但不同商家的商業模式各異，我們不能一味順應單一商家做客製，而必須找到能服務最多人的通用解法。',
  approach: '我擔任專案的 Product Owner，主導整個專案並透過 Agile 迭代完成上線。先透過訪談理解商家提出需求背後的使用情境，再盤點既有的金流與物流限制，從不同商業模式中找出最大交集，轉化為技術可行且介面上好理解的狀態規則矩陣。',
  decisionsTitle: '以商業模式的最大交集，制定可落地的訂單規則矩陣',
  decisions: [
    '建立「訂單 A × 訂單 B」合併規則矩陣：依待付款、已付款、已出貨等狀態定義合併條件，擋掉假日虛擬帳號通知延遲等高風險情境；已付款訂單合併則透過備註與折扣代碼處理運費差額，兼顧帳務安全。',
    '設計彈性拆單與金物流重設機制：允許商家在拆開訂單時選擇沿用原金物流並補收運費，或重新指派新的付款與貨運方式。',
    '提供購買明細編輯與即時庫存防呆：修改商品規格、價格或數量時即時校驗庫存數，防止超賣或金額計算錯誤。',
    '開放門市自取等線下履約手動調整狀態，並為每種訂單狀態定義清晰的編輯權限。'
  ],
  caption: '「訂單 A × 訂單 B」合併訂單規則矩陣：完整定義不同付款與出貨狀態下的合併條件與金額計算方式。',
  outcomeTitle: '順利上線，整合 17 LIVE 資源擴展直播電商版圖',
  outcome: '此功能透過 Agile 迭代上線後，提供了當時市面上少見的完整直播訂單彈性管理服務，完全貼合直播商家的真實作業需求；並與母公司 17 LIVE 的直播資源深度整合，為平台擴展了商品銷售的版圖。'
};

const worklinkClockinChinese = {
  ...homeProjectChinese['worklink-clockin'],
  lang: 'zh-Hant',
  subtitle: homeProjectChinese['worklink-clockin'].summary,
  tags: ['人資管理軟體', 'App', '行動與網頁'],
  roleTitle: 'UX 設計師',
  scope: 'User Flow・Wireframe・Mockup・Prototype',
  when: '2019 年 1 月上線',
  extraVisuals: [
    { file: 'worklink_clockin_2.avif', alt: 'WorkLink 主管出勤審核與工作群組行事曆介面', caption: '主管補打卡審核與工作群組班表行事曆，清楚呈現前次修改紀錄、假別與補班規則。' }
  ],
  question: '如何取代傳統紙本打卡，兼顧外勤人員彈性與人資核對效率？',
  context: '傳統打卡鐘無法滿足遠端工作或業務外勤人員的需求；而定點上班若採紙本打卡，月底仍需要 HR 人工逐筆比對與計算工時，流程相當繁瑣。WorkLink 需要一套能配合不同企業規模彈性選購的行動出勤模組。',
  approach: '我依據產品需求梳理員工、主管與 HR 在日常打卡及例外處理上的使用情境，完成整套功能的 User Flow、Wireframe、Mockup 與可互動 Prototype。',
  decisionsTitle: '串聯行動定位打卡、加班申請與主管審核體驗',
  decisions: [
    '設計 GPS 地圖範圍與 Wi-Fi 雙重定位驗證，打卡前即提示是否位於允許範圍內，降低外勤與定點人員的操作焦慮。',
    '在打卡成功頁即時顯示當日累計時數，並直接提供「申請加班」入口，讓下班打卡與加班申報無縫銜接。',
    '為主管設計補打卡審核介面，標示無地點資訊與前次修改紀錄並提供一鍵同意／拒絕，兼顧外勤彈性與稽核可信度。',
    '建立工作群組班表行事曆，以顏色與標記區分自訂班表、國定假日與補班日，支援跨部門出勤規則。'
  ],
  caption: '支援 GPS 定位驗證的手機打卡畫面，打卡完成後可直接查看工時並銜接加班申請。',
  outcomeTitle: '將打卡、加班申請與審核整合成一致的使用體驗',
  outcome: '透過 GPS／Wi-Fi 雙重定位提示、即時工時回饋與直接銜接加班申請的設計，員工在手機上就能直覺完成日常出勤任務；同時，清晰的補打卡修改紀錄與視覺化班表行事曆，也讓主管與 HR 能有條理地核對例外狀況，減少來回確認的溝通成本。'
};

const worklinkDashboardChinese = {
  ...homeProjectChinese['worklink-dashboard'],
  lang: 'zh-Hant',
  subtitle: homeProjectChinese['worklink-dashboard'].summary,
  tags: ['企業辦公 App', 'Responsive Dashboard'],
  roleTitle: 'UX / UI 設計師',
  scope: '資訊架構・Responsive UI・跨平台視覺規範',
  when: '2019 年 4 月上線',
  extraVisuals: [
    { file: 'worklink_dashboard_2.avif', alt: 'WorkLink 網頁版企業辦公 Dashboard 介面', caption: '網頁版三欄式儀表板：整合公司公告、行政通知與右側常駐的即時對話列表。' }
  ],
  question: '如何重整雜亂的辦公 App 首頁，讓員工一打開就掌握關鍵對話與工作動態？',
  context: 'WorkLink 是一套服務公司員工日常辦公需求的一站式 App，整合了即時對話、打卡、加班申請、雲端硬碟與公司公告簽核等功能。但舊版首頁 Dashboard 的畫面資訊雜亂、缺乏清楚的視覺層級，且未能支援 Responsive 跨裝置排版，影響日常使用效率。',
  approach: '我專注於 UI/UX 設計與資訊架構重整，將最多使用者反映需求的「即時對話」提升至首頁核心位置，同時重新規劃公告與通知卡片，並建立跨 iOS、Android 與網頁版的 Responsive 介面規範。',
  decisionsTitle: '以即時對話為核心，重構跨裝置的清晰資訊層級',
  decisions: [
    '首頁優先呈現即時對話（手機版顯示最新對話摘要、網頁版右側常駐依日期分組的對話欄），讓員工一打開就掌握最新溝通進度。',
    '重新梳理公告與通知的視覺層級，加入「一般／重要」狀態標籤與 PDF 附件預覽，解決舊版畫面雜亂的問題。',
    '依裝置場景設計 Responsive 版型：手機版以單手掃讀與 5 項底部導覽為主，網頁版則展開完整模組導覽與三欄多工視窗。',
    '統一 iOS、Android 與網頁版的元件語彙與排版規範，確保員工在不同裝置切換時維持一致的操作體驗。'
  ],
  caption: 'WorkLink 手機版首頁儀表板：將個人狀態、最新對話與公司公告清楚分區呈現。',
  outcomeTitle: '揮別舊版雜亂介面，打造一進首頁就看懂的跨平台工作入口',
  outcome: '改版後的儀表板成功改善了舊版資訊擁擠與缺乏 Responsive 的問題，讓員工一進首頁就能直接掌握對話內容、公司公告與待辦通知，並在手機與網頁端獲得一致流暢的使用體驗。'
};

function localizeHomeProject(project) {
  if (project.id === 'seasons-pick') {
    const caseStudy = caseStudies[project.id];
    const localized = language === 'en' ? { ...caseStudy, ...seasonsPickEnglish } : caseStudy;
    return { ...localized, summary: localized.subtitle };
  }
  return language === 'zh' ? { ...project, ...homeProjectChinese[project.id], lang: 'zh-Hant' } : project;
}

function projectCard(p, index) {
  const chinese = p.lang === 'zh-Hant';
  const link = chinese ? '查看案例' : 'View case study';
  const media = p.visual
    ? `<img src="${asset(p.visual)}" alt="${p.visualAlt}" loading="lazy">`
    : `<div class="placeholder-art"><span>3 PRODUCTS</span><b>×</b><span>3 MARKETS</span><small>${p.visualLabel}</small></div>`;
  return `<article class="project-card ${p.tone} ${p.featured ? 'featured-card' : ''}" lang="${p.lang || 'en'}">
    <a class="project-media" href="case.html?project=${p.id}" aria-label="${chinese ? '查看' : 'Open'} ${p.company}: ${p.title}">${media}<span class="media-index">${String(index + 1).padStart(2, '0')}</span><span class="media-arrow">${lucideIcon('arrow-up-right', 16)}</span></a>
    <div class="project-info"><div class="project-kicker"><span>${p.company}</span><span>${p.category}</span></div><h3><a href="case.html?project=${p.id}">${p.title}</a></h3><p>${p.summary}</p><a class="project-link" href="case.html?project=${p.id}">${link} <span>${lucideIcon('arrow-up-right', 14)}</span></a></div>
  </article>`;
}

function renderCaseHeroVisual(p) {
  const size = imageSizeAttributes(p.visualSize);
  const picture = `<img src="${asset(p.visual)}" alt="${p.visualAlt}"${size}>`;
  const handsupScreens = p.id === 'handsup-live';
  const media = handsupScreens
    ? `<div class="handsup-hero-screens" aria-hidden="true">
        <div><img src="${asset(p.visual)}" alt="" width="1400" height="890"></div>
        <div><img src="${asset(p.visual)}" alt="" width="1400" height="890"></div>
      </div>`
    : picture;
  return p.visual
    ? `<figure class="case-hero-visual case-visual-${p.id} ${p.tone}">${media}<figcaption>${p.caption || p.visualAlt}</figcaption></figure>`
    : `<figure class="case-placeholder"><div class="placeholder-art"><span>3 PRODUCTS</span><b>×</b><span>3 MARKETS</span><small>${p.visualLabel}</small></div><figcaption>Supporting visuals to confirm.</figcaption></figure>`;
}

function renderCaseGallery(p) {
  return p.extraVisuals?.length
    ? `<section class="case-gallery wrap">${p.extraVisuals.map((image, index) => {
      const { file, alt, caption } = typeof image === 'string'
        ? { file: image, alt: `${p.company} supporting design visual ${index + 1}` }
        : image;
      return `<figure><img src="${asset(file)}" alt="${alt}" loading="lazy">${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
    }).join('')}</section>`
    : '';
}

function applyStaticChineseAttributes() {
  document.querySelectorAll('[data-zh]').forEach(element => { element.textContent = element.dataset.zh; });
  document.querySelectorAll('[data-zh-html]').forEach(element => { element.innerHTML = element.dataset.zhHtml; });
  document.querySelectorAll('[data-zh-leading]').forEach(element => {
    element.firstChild.textContent = element.dataset.zhLeading;
  });
  document.querySelectorAll('[data-zh-label]').forEach(element => {
    element.setAttribute('aria-label', element.dataset.zhLabel);
  });
  document.querySelectorAll('[data-zh-href]').forEach(element => {
    element.setAttribute('href', element.dataset.zhHref);
  });
  document.querySelectorAll('[data-zh-download]').forEach(element => {
    element.setAttribute('download', element.dataset.zhDownload);
  });
  const description = document.querySelector('meta[name="description"]');
  if (description?.dataset.zhContent) description.content = description.dataset.zhContent;
}

function renderCv() {
  if (!isCv || language !== 'zh') return;
  applyStaticChineseAttributes();
  document.title = 'CV — Ally Lin | 資深產品設計師';
}

function renderHome() {
  if (!isHome) return;
  const chinese = language === 'zh';
  if (chinese) {
    applyStaticChineseAttributes();
  }

  const grid = document.getElementById('project-grid');
  if (grid) {
    const newCaseCards = selectedWork.map((project, index) => {
      const p = localizeHomeProject(project);
      const media = p.visual
        ? `<img src="${asset(p.visual)}" alt="${p.visualAlt}" loading="lazy">`
        : `<div class="work-placeholder"><span>${p.visualLabel}</span><small>Project visual coming soon</small></div>`;
      const link = p.lang === 'zh-Hant' ? '查看案例' : 'View case study';
      const statusBadge = p.featured
        ? `<span class="project-status-pill">${p.lang === 'zh-Hant' ? '已正式上線' : 'Live Product'}</span>`
        : '';
      const actionMarkup = p.featured
        ? `<div class="project-actions"><a class="project-link" href="case.html?project=${p.id}">${link} <span>${lucideIcon('arrow-up-right', 14)}</span></a>${statusBadge}</div>`
        : `<a class="project-link" href="case.html?project=${p.id}">${link} <span>${lucideIcon('arrow-up-right', 14)}</span></a>`;
      return `<article class="project-card project-${p.id} ${p.tone} ${p.featured ? 'featured-card' : ''}" lang="${p.lang || 'en'}"><a class="project-media" href="case.html?project=${p.id}" aria-label="${link} — ${p.title}">${media}<span class="media-index">${String(index + 1).padStart(2, '0')}</span><span class="media-arrow">${lucideIcon('arrow-up-right', 16)}</span></a><div class="project-info"><div class="project-kicker"><span>${p.company}</span><span>${p.tags.join(' · ')}</span></div><h3><a href="case.html?project=${p.id}">${p.title}</a></h3><p>${p.summary}</p>${actionMarkup}</div></article>`;
    });
    const existingCards = projects.filter(p => p.id !== 'funpodium')
      .map((project, index) => projectCard(localizeHomeProject(project), index + selectedWork.length));
    const cards = [...newCaseCards, ...existingCards];
    grid.innerHTML = cards.join('');
    const toggle = document.getElementById('work-toggle');
    const remainingCards = [...grid.querySelectorAll('.project-card')].slice(3);
    remainingCards.forEach(card => { card.hidden = true; });
    if (toggle && remainingCards.length) {
      const allLabel = chinese ? '顯示所有作品' : 'Show all projects';
      const fewerLabel = chinese ? '收合其他作品' : 'Show fewer projects';
      toggle.firstChild.textContent = allLabel + ' ';
      toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        remainingCards.forEach(card => { card.hidden = expanded; });
        toggle.setAttribute('aria-expanded', String(!expanded));
        toggle.firstChild.textContent = (expanded ? allLabel : fewerLabel) + ' ';
        toggle.querySelector('span').innerHTML = lucideIcon(expanded ? 'arrow-down' : 'arrow-up', 14);
      });
    } else if (toggle) {
      toggle.hidden = true;
    }
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}

function renderCase() {
  const outlet = document.getElementById('case-content');
  if (!outlet) return;
  const slug = caseSlug;
  if (Object.hasOwn(caseStudies, slug)) {
    const project = caseStudies[slug];
    let content = project;
    if (isSeasonsPick && language === 'en') {
      content = { ...project, ...seasonsPickEnglish, sections: translateSeasonsPickSections(project.sections) };
    } else if (slug === 'funpodium' && language === 'zh') {
      content = { ...project, ...funpodiumChinese };
    } else if (slug === 'identity-verification' && language === 'zh') {
      content = { ...project, ...identityVerificationChinese };
    } else if (slug === 'aideal-dashboard' && language === 'zh') {
      content = { ...project, ...aidealDashboardChinese };
    } else if (slug === 'aideal-creation' && language === 'zh') {
      content = { ...project, ...aidealCreationChinese };
    } else if (slug === 'handsup-live' && language === 'zh') {
      content = { ...project, ...handsupLiveChinese };
    } else if (slug === 'handsup-cart' && language === 'zh') {
      content = { ...project, ...handsupCartChinese };
    } else if (slug === 'handsup-orders' && language === 'zh') {
      content = { ...project, ...handsupOrdersChinese };
    } else if (slug === 'worklink-clockin' && language === 'zh') {
      content = { ...project, ...worklinkClockinChinese };
    } else if (slug === 'worklink-dashboard' && language === 'zh') {
      content = { ...project, ...worklinkDashboardChinese };
    }
    return renderStructuredSelectedCase(outlet, content, slug);
  }
  let index = projects.findIndex(p => p.id === slug);
  if (index < 0) index = 0;
  const p = projects[index];
  const workIndex = allWorkItems.findIndex(item => item.id === p.id);
  document.title = `${p.company} — ${p.title} | Ally Lin`;
  const facts = [['Role', p.role], ['Scope', p.scope], ['When', p.date || 'Project details to confirm']];
  const heroVisual = renderCaseHeroVisual(p);
  const extras = renderCaseGallery(p);
  const outcomeSection = ['worklink-dashboard', 'worklink-clockin', 'handsup-orders', 'handsup-cart', 'handsup-live'].includes(p.id)
    ? ''
    : `<section id="case-outcome" class="outcome-section wrap"><p class="eyebrow">OUTCOME & LEARNING</p><h2>What we can say<br><em>with confidence.</em></h2><p>${p.outcome}</p></section>`;
  const decisions = p.decisions.map((d, i) => `<li><span>0${i+1}</span><p>${d}</p></li>`).join('');
  const prev = allWorkItems[(workIndex - 1 + allWorkItems.length) % allWorkItems.length];
  const next = allWorkItems[(workIndex + 1) % allWorkItems.length];
  outlet.innerHTML = `<div class="case-top wrap"><a href="index.html#work" class="back-link">${lucideIcon('arrow-left', 14)} All selected work</a><span class="case-counter">CASE ${String(workIndex + 1).padStart(2, '0')} / ${String(allWorkItems.length).padStart(2, '0')}</span></div>
    <section class="case-intro wrap"><p class="eyebrow">${p.company} <span>·</span> ${p.category}</p><h1>${p.title}</h1><p class="case-deck">${p.summary}</p><div class="case-facts">${facts.map(f => `<div><span>${f[0]}</span><b>${f[1]}</b></div>`).join('')}</div></section>
    ${heroVisual}
    <section id="case-story" class="case-story wrap"><div class="story-lead"><p class="eyebrow">THE QUESTION</p><h2>${p.question}</h2></div><div class="story-copy"><div><p class="eyebrow">CONTEXT</p><p>${p.context}</p></div><div><p class="eyebrow">APPROACH</p><p>${p.approach}</p></div></div></section>
    <section id="case-decisions" class="decision-section"><div class="wrap decision-wrap"><div><p class="eyebrow">DESIGN DECISIONS</p><h2>What shaped<br><em>the experience.</em></h2></div><ol>${decisions}</ol></div></section>
    ${extras}
    ${outcomeSection}
    <nav class="case-pagination wrap" aria-label="Case study navigation"><a href="case.html?project=${prev.id}"><span>${lucideIcon('arrow-left', 12)} PREVIOUS</span><b>${prev.title}</b><small>${prev.company}</small></a><a href="case.html?project=${next.id}" class="next-case"><span>NEXT ${lucideIcon('arrow-right', 12)}</span><b>${next.title}</b><small>${next.company}</small></a></nav>`;
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}

function renderStructuredSelectedCase(outlet, p, slug) {
  const index = allWorkItems.findIndex(item => item.id === slug);
  const neighbors = [
    allWorkItems[(index - 1 + allWorkItems.length) % allWorkItems.length],
    allWorkItems[(index + 1) % allWorkItems.length]
  ];
  const [prev, next] = hasLanguagePreview ? neighbors.map(localizeHomeProject) : neighbors;
  const tags = p.tags.map(tag => `<span>${tag}</span>`).join('');
  const decisions = p.decisions?.map((item, i) => `<li><span>0${i + 1}</span><p>${item}</p></li>`).join('');
  const visual = renderCaseHeroVisual(p);
  const extras = renderCaseGallery(p);
  const chinese = p.lang === 'zh-Hant';
  const liveLink = p.liveUrl ? `<a class="button button-dark" href="${p.liveUrl}" target="_blank" rel="noreferrer">${chinese ? '體驗線上網站' : 'Visit Live Site'} ${lucideIcon('arrow-up-right', 14)}</a>` : '';
  document.documentElement.lang = p.lang || 'en';
  document.title = `${p.title} — ${p.company} | Ally Lin`;
  outlet.innerHTML = `<div class="case-top wrap"><a href="index.html#work" class="back-link">${lucideIcon('arrow-left', 14)} ${chinese ? '返回精選作品' : 'All selected work'}</a><span class="case-counter">${chinese ? '案例' : 'CASE'} ${String(index + 1).padStart(2, '0')} / ${String(allWorkItems.length).padStart(2, '0')}</span></div>
    <section class="selected-case-intro wrap"><p class="eyebrow">${p.company}</p><h1>${p.title}</h1><p class="case-deck">${p.subtitle}</p><div class="project-tags">${tags}</div><div class="selected-case-meta"><div class="case-facts"><div><span>${chinese ? '角色' : 'Role'}</span><b>${p.roleTitle}</b></div><div><span>${chinese ? '負責範圍' : 'Scope'}</span><b>${p.scope}</b></div><div><span>${chinese ? '時間' : 'When'}</span><b>${p.when}</b></div></div>${liveLink}</div></section>
    ${visual}
    ${p.sections ? renderCaseSections(p.sections, chinese, p.liveUrl) : `<section id="case-story" class="case-story wrap"><div class="story-lead"><p class="eyebrow">${chinese ? '設計問題' : 'THE QUESTION'}</p><h2>${p.question}</h2></div><div class="story-copy"><div><p class="eyebrow">${chinese ? '專案背景' : 'CONTEXT'}</p><p>${p.context}</p></div><div><p class="eyebrow">${chinese ? '設計過程' : 'APPROACH'}</p><p>${p.approach}</p></div></div></section>
    <section id="case-decisions" class="decision-section"><div class="wrap decision-wrap"><div><p class="eyebrow">${chinese ? '設計決策' : 'DESIGN DECISIONS'}</p><h2>${p.decisionsTitle ?? (chinese ? '如何讓後台更好操作？' : 'What shaped<br><em>the experience.</em>')}</h2></div><ol>${decisions}</ol></div></section>
    ${extras}
    <section id="case-outcome" class="outcome-section wrap"><p class="eyebrow">${chinese ? '成果與收穫' : 'OUTCOME & LEARNING'}</p><h2>${p.outcomeTitle ?? (chinese ? '改版後的變化' : 'What we can say<br><em>with confidence.</em>')}</h2><p>${p.outcome}</p></section>`}
    <nav class="case-pagination wrap" aria-label="${chinese ? '案例導覽' : 'Case study navigation'}"><a href="case.html?project=${prev.id}"><span>${lucideIcon('arrow-left', 12)} ${chinese ? '上一個案例' : 'PREVIOUS'}</span><b>${prev.title}</b><small>${prev.company}</small></a><a href="case.html?project=${next.id}" class="next-case"><span>${chinese ? '下一個案例' : 'NEXT'} ${lucideIcon('arrow-right', 12)}</span><b>${next.title}</b><small>${next.company}</small></a></nav>`;
}

function translateSeasonsPickSections(sections) {
  return sections.map(section => {
    const { visuals, ...copy } = seasonsPickEnglishSections[section.id];
    return {
      ...section,
      ...copy,
      visuals: section.visuals?.map(image => ({ ...image, ...visuals[image.file] }))
    };
  });
}

function renderCaseSections(sections, chinese, liveUrl) {
  const jumpLinks = sections.filter(section => ['recommendations', 'shopping-to-table', 'planning', 'implementation', 'outcome', 'learnings'].includes(section.id));
  return `<nav class="case-sections wrap" aria-label="${chinese ? '頁內導覽' : 'On this page'}">
    ${jumpLinks.map(({ id, label, navLabel }) => `<a href="#${id}">${navLabel ?? label}</a>`).join('')}
  </nav>
  ${sections.map(section => `<section id="${section.id}" class="selected-case-section case-feature wrap">
    ${section.label ? `<p class="eyebrow">${section.label}</p>` : ''}
    <h2>${section.title}</h2>
    ${section.subsections
      ? `<div class="case-subsections">${section.subsections.map(({ title, paragraphs, visual }) => `<section class="case-subsection">
        <h3>${title}</h3>
        <div class="case-subsection-copy">
          ${paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}
        </div>
        ${visual ? `<div class="case-gallery">${renderCaseSectionFigure(visual)}</div>` : ''}
      </section>`).join('')}</div>`
      : section.paragraphs ? `<div>${section.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}${section.id === 'outcome' && liveUrl ? `<div class="case-outcome-cta"><a class="button button-dark" href="${liveUrl}" target="_blank" rel="noreferrer">${chinese ? '體驗線上網站' : 'Visit Live Site'} ${lucideIcon('arrow-up-right', 14)}</a></div>` : ''}</div>` : ''}
    ${section.visuals ? `<div class="case-gallery${section.visuals.length === 3 ? ' case-gallery-three' : ''}">${section.visuals.map(renderCaseSectionFigure).join('')}</div>` : ''}
  </section>`).join('')}`;
}

function imageSizeAttributes(size) {
  return size ? ` width="${size[0]}" height="${size[1]}"` : '';
}

function renderCaseSectionFigure(image) {
  return `<figure>${renderCaseSectionImage(image)}<figcaption>${image.caption}</figcaption></figure>`;
}

function renderCaseSectionImage(image) {
  return `<img src="${asset(image.file)}" alt="${image.alt}" loading="lazy"${imageSizeAttributes(image.size)}>`;
}

function setupLanguagePreview() {
  if (!hasLanguagePreview) return;
  const chinese = language === 'zh';
  document.documentElement.lang = chinese ? 'zh-Hant' : 'en';
  const header = document.querySelector('.site-header');
  const nav = header.querySelector('.primary-nav');
  if (chinese) {
    const labels = ['作品', '關於我', '工作經歷', '聯絡'];
    nav.querySelectorAll('a:not(.nav-contact)').forEach((link, index) => { link.textContent = labels[index]; });
    nav.querySelector('.nav-contact').lang = 'en';
    nav.setAttribute('aria-label', '網站導覽');
    header.querySelector('.menu-toggle').setAttribute('aria-label', '開啟選單');
    document.querySelector('.skip-link').textContent = isHome ? '跳到主要內容' : isCv ? '跳到履歷內容' : '跳到案例內容';
    document.querySelector('.site-footer > a:last-child').innerHTML = isHome ? `返回頂部 ${lucideIcon('arrow-up', 14)}` : isCv ? `精選作品 ${lucideIcon('arrow-up-right', 14)}` : `所有作品 ${lucideIcon('arrow-up-right', 14)}`;
    if (isHome) document.title = 'Ally Lin — 資深產品設計師 | B2B SaaS · Product Strategy · AI Builder';
  }

  const selector = document.createElement('nav');
  selector.className = 'language-switch';
  selector.setAttribute('aria-label', chinese ? '選擇語言' : 'Choose language');
  for (const [code, lang, label, name] of [['zh', 'zh-Hant', '繁中', '繁體中文'], ['en', 'en', 'EN', 'English']]) {
    const link = document.createElement('a');
    const destination = new URL(pageURL);
    destination.searchParams.set('lang', code);
    if (isHome) destination.hash = '';
    link.href = destination;
    link.lang = lang;
    link.hreflang = lang;
    link.textContent = label;
    link.setAttribute('aria-label', name);
    if (code === language) link.setAttribute('aria-current', 'true');
    selector.append(link);
  }
  nav.after(selector);

  if (isHome) {
    preserveHomeViewOnLanguageSwitch(selector);
    return;
  }

  function currentSection() {
    const headerBottom = header.getBoundingClientRect().bottom + 16;
    return [...document.querySelectorAll('main > section[id]')].find(section => {
      const { top, bottom } = section.getBoundingClientRect();
      return top <= headerBottom && bottom > headerBottom;
    });
  }

  function updateSwitchLinks() {
    const anchor = window.location.hash || currentSection()?.id || '';
    for (const link of selector.querySelectorAll('a')) {
      const destination = new URL(link.href);
      destination.hash = anchor;
      link.href = destination;
    }
  }
  selector.addEventListener('pointerdown', updateSwitchLinks);
  selector.addEventListener('click', updateSwitchLinks);
  window.addEventListener('hashchange', updateSwitchLinks);

  if (pageURL.hash) {
    // The case sections are rendered after the browser first looks for the fragment.
    const target = document.getElementById(pageURL.hash.slice(1));
    if (target) {
      window.addEventListener('pageshow', event => {
        if (!event.persisted) target.scrollIntoView({ behavior: 'instant' });
      }, { once: true });
    }
  }
}

function preserveHomeViewOnLanguageSwitch(selector) {
  const storageKey = 'portfolio.homeLanguageSwitch';
  const workToggle = document.getElementById('work-toggle');
  selector.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({
        destination: link.href,
        scrollTop: window.scrollY,
        workExpanded: workToggle?.getAttribute('aria-expanded') === 'true'
      }));
    } catch {
      // The language link still works when session storage is unavailable.
    }
  });

  let previousView;
  try {
    const savedView = sessionStorage.getItem(storageKey);
    sessionStorage.removeItem(storageKey);
    previousView = JSON.parse(savedView);
  } catch {
    return;
  }
  if (previousView?.destination !== pageURL.href) return;
  if (previousView.workExpanded) workToggle?.click();
  window.addEventListener('pageshow', event => {
    if (!event.persisted) window.scrollTo({ top: previousView.scrollTop, behavior: 'instant' });
  }, { once: true });
}

function preserveLanguageLinks() {
  if (!hasLanguagePreview && requestedLanguage !== 'zh' && requestedLanguage !== 'en') return;
  document.querySelectorAll('a[href^="index.html"], a[href^="case.html?"], a[href^="cv.html"]').forEach(link => {
    const destination = new URL(link.href);
    destination.searchParams.set('lang', language);
    link.href = destination;
  });
}

function setupMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  const header = toggle?.closest('.site-header');
  if (!toggle || !nav || !header) return;
  const chinese = document.documentElement.lang === 'zh-Hant';
  const closeMenu = (restoreFocus = false) => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', chinese ? '開啟選單' : 'Open navigation');
    nav.classList.remove('is-open');
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    const label = chinese ? ['關閉選單', '開啟選單'] : ['Close navigation', 'Open navigation'];
    toggle.setAttribute('aria-label', label[Number(open)]);
    nav.classList.toggle('is-open', !open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('click', event => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
}

function setupCopyEmail() {
  const chinese = document.documentElement.lang === 'zh-Hant';
  document.querySelectorAll('[data-copy-email]').forEach(button => {
    const idleLabel = button.textContent;
    const updateLabel = label => {
      if (!button.classList.contains('copy-button-icon')) button.textContent = label;
    };
    button.addEventListener('click', async () => {
      const email = button.getAttribute('data-copy-email');
      const status = button.parentElement.querySelector('.copy-status');
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const field = document.createElement('textarea');
          field.value = email;
          field.setAttribute('readonly', '');
          field.style.position = 'fixed';
          field.style.opacity = '0';
          document.body.appendChild(field);
          field.select();
          const copied = document.execCommand('copy');
          field.remove();
          if (!copied) throw new Error('Clipboard unavailable');
        }
        updateLabel(chinese ? '已複製' : 'Copied');
        status.textContent = chinese ? '已複製電子郵件地址' : 'Email copied';
      } catch {
        updateLabel(chinese ? '再試一次' : 'Try again');
        status.textContent = chinese ? '無法複製電子郵件地址' : 'Copy unavailable';
      }
      window.setTimeout(() => {
        updateLabel(idleLabel);
        status.textContent = '';
      }, 1800);
    });
  });
}

renderHome();
renderCv();
renderCase();
preserveLanguageLinks();
setupLanguagePreview();
setupMenu();
setupCopyEmail();
