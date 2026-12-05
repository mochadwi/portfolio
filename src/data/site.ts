// Everything about you lives here. The pages read from this file.
// Project copy only states what the Drive folder or a public profile shows.

import { covers, fits, galleries } from './gallery'

export const site = {
  name: 'Iqbal Dwi Cahyo',
  fullName: 'Mochamad Iqbal Dwi Cahyo',
  role: 'Fullstack and mobile engineer',
  location: 'Bandung',
  timezone: 'Asia/Jakarta',
  email: 'moch.iqbaldc@gmail.com',
  available: true,
  intro:
    'I build mobile apps and the systems behind them. Most of what is on this site is Android and Kotlin, and just as often React Native, Flutter and whatever the backend needs.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/mochadwi' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/mochadwi' },
    { label: 'X', href: 'https://x.com/mochadwic' },
    { label: 'Medium', href: 'https://mochadwi.medium.com' },
  ],
  marquee: ['Android', 'Kotlin Multiplatform', 'React Native', 'Flutter', 'Full-stack', 'Next.js', 'AI tooling'],
}

export interface Project {
  slug: string
  title: string
  client: string
  category: string
  year?: string
  cover: string
  gallery: string[]
  fit: 'cover' | 'contain'
  /** Screens stay blurred on purpose; only public information is shown. */
  blur?: boolean
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  body: string[]
  size: 'large' | 'small'
}

type Seed = Omit<Project, 'cover' | 'gallery' | 'fit'>

const seeds: Seed[] = [
  {
    slug: 'ecosystem-of-good',
    title: 'Ecosystem of Good',
    client: 'Native Productions',
    category: 'Full-stack platform',
    year: '2026',
    tint: '#e8eefb',
    summary:
      'A giving platform built on digital tokens: merchants donate products, NGOs redeem them, and every step is recorded instead of guessed.',
    role: ['Full-stack', 'Admin dashboard', 'Token flow'],
    deliverables: ['Public site', 'Donor and merchant flows', 'Admin dashboard'],
    link: 'https://ecosystemofgood.org',
    body: [
      'The landing page says it in its own words: transactional donations, a multi-role platform for donors and volunteers, a product marketplace and service redemption. The screens here run from that page through to the admin view where accounts and organisations are reviewed.',
      'The rest of the folder is the admin side: users, roles, organisations and the token balances behind the transactional donation flow.',
    ],
    size: 'large',
  },
  {
    slug: 'collectivep',
    title: 'Collectivep Platform',
    client: 'Collective Perspectives, London',
    category: 'Internal platform',
    year: '2026',
    tint: '#1a1c1e',
    summary: 'A studio workspace: projects, tasks, owners and due dates, with the reporting coming out of the same data.',
    role: ['Full-stack', 'Data model', 'Interface'],
    deliverables: ['Task board', 'Project views', 'Reporting', 'WhatsApp bot'],
    body: [
      'The screens in this folder are the task board: counts for all projects, in progress, in review and done, then rows with project, status, end date, team and client.',
      'The folder also has the light screens: timeline, sales and reports, plus the settings and profile menus.',
    ],
    size: 'large',
  },
  {
    slug: 'masjid-finder',
    title: 'Masjid Finder',
    client: 'Self-initiated',
    category: 'Android and iOS',
    year: '2024',
    tint: '#d9ecfb',
    summary: 'Finding the nearest masjid with a route to it, built twice: once for Android, then for iOS.',
    role: ['Android', 'iOS', 'Maps'],
    deliverables: ['Android app', 'iOS app', 'Map and routing'],
    body: [
      'The Android folder holds the app screens; the iOS folder holds the same product on an iPhone, plus the Xcode 16 porting notes that came with keeping the two aligned.',
      'The map screen is the one that matters: destination, distance and the walking or driving route, with the list view as the fallback when the map is slow.',
    ],
    size: 'small',
  },
  {
    slug: 'botmd',
    title: 'BotMD',
    client: 'BotMD',
    category: 'Mobile app',
    year: '2025',
    tint: '#efe8fd',
    summary: 'Moving a clinician-facing app to React Native, and keeping it shipping while the native layer and the store rules moved.',
    role: ['React Native', 'Android modules', 'Releases'],
    deliverables: ['RN port', 'Patient importer', 'App banners', 'Incident reviews'],
    body: [
      'This is the largest folder here, and it is surprising how much of a migration is documentation: the RN porting presentation, the patient importer, the app banners, the shoutout screens, and the incident write-ups that came with shipping.',
      'The stack in the folder name is the whole job: React Native on the phone, React on web, Django behind it.',
    ],
    size: 'small',
  },
  {
    slug: 'sampingan',
    title: 'Sampingan',
    client: 'Staffinc Group',
    category: 'Android',
    year: '2026',
    tint: '#e4ecdd',
    summary: 'A workforce app for field agents: v1 to v2 migration, a Dynamic Form UI, the web console and the ADR notes behind it.',
    role: ['Android', 'Architecture', 'ADR'],
    deliverables: ['v2 migration', 'Dynamic Form UI', 'Web console', 'ADR docs'],
    body: [
      'The README for this work lists it plainly: migrating v1 to v2 with MVVM-Clean and unit tests, building a Dynamic Form UI on top of JSON Schema, fixing bugs and shipping new features.',
      'The folder matches that: screen recordings of the form engine in use, the web console, and an ADR folder of the decisions written down as they were taken.',
    ],
    size: 'large',
  },
  {
    slug: 'dompetaman',
    title: 'DompetAman',
    client: 'DompetAman',
    category: 'React Native app',
    year: '2024',
    tint: '#dde9f2',
    summary: 'A wallet app in React Native: product cart, shareable payment links and the checkout flow between them.',
    role: ['React Native', 'iOS', 'Cart and links'],
    deliverables: ['RN app', 'Product cart', 'Payment links'],
    body: [
      'Seventy screenshots, most of them the same flow traced on an iPhone 13 mini across a month of changes: cart, link, checkout, confirmation, then the same three screens again the next week.',
      'The folders are named after what was being built at the time: aman-finance, aman-social, dompetaman-lifestyle, product-cart-link. That is a fair picture of a wallet app finding its shape.',
    ],
    size: 'large',
  },
  {
    slug: 'grinasia-sebasaku',
    title: 'Grinasia and Sebasaku',
    client: 'Nestyard',
    category: 'Digital wallet and bill payments',
    year: '2019',
    tint: '#f0e2dd',
    summary: 'A one-stop bill payment app and the wallet that connected to it. Both stores are gone, so the screens are the record.',
    role: ['Android', 'Kotlin and Java'],
    deliverables: ['Grinasia app', 'Sebasaku wallet'],
    body: [
      'From the README: Grinasia was a one-stop platform to pay bills, and Sebasaku a digital wallet with the same features, connected to it.',
      'The folder holds the photographs and screenshots of both apps as they shipped, which is more useful than it sounds: it is the only remaining copy now that both listings are shut down.',
    ],
    size: 'small',
  },
  {
    slug: 'taaruf-lalu-nikah',
    title: 'Taaruf Lalu Nikah',
    client: 'Volunteer work',
    category: 'Flutter app',
    year: '2025',
    tint: '#efe6f3',
    summary: 'A taaruf app in Flutter, built with a volunteer team, from the app screens to the board the work was run on.',
    role: ['Flutter', 'Android', 'iOS'],
    deliverables: ['Flutter app', 'Store builds'],
    body: [
      'The folder holds both halves of a volunteer project: the screens as they were built, and the Linear board the team ran the releases from.',
      'The board is where the work was tracked; the screenshots are what came out of it.',
    ],
    size: 'small',
  },
  {
    slug: 'idonor',
    title: 'iDonor',
    client: 'Native Productions',
    category: 'Flutter app',
    year: '2025',
    tint: '#fbe6e4',
    summary: 'A blood donation app: the donation card, the schedule, and changing the appointment without calling anyone.',
    role: ['Flutter', 'Scheduling'],
    deliverables: ['Flutter app', 'Scheduling', 'Notifications'],
    body: [
      'The screens cover the donation card, the change-schedule and cancel actions, and the states around them.',
      'Built in Flutter alongside the rest of the team; the folder holds the screenshots and one screen recording.',
    ],
    size: 'small',
  },
  {
    slug: 'rumaysho',
    title: 'Rumaysho Academy',
    client: 'Rumaysho',
    category: 'Full-stack',
    year: '2026',
    tint: '#e7efe4',
    summary: 'A course platform: class builder, pricing and facilities, payment methods, marketplace products and the student side.',
    role: ['React Native', 'Spring Boot', 'Vue'],
    deliverables: ['Class builder', 'Payments', 'Push notifications'],
    body: [
      'The admin screens here are the class builder: banners, teachers, facilities, price and certificate settings, plus the menu for users, roles, classes and payments.',
      'Alongside it, the push notification work for live classes.',
    ],
    size: 'small',
  },
  {
    slug: 'tarbiyah-sunnah',
    title: 'Tarbiyah Sunnah Learning',
    client: 'Tarbiyah Sunnah',
    category: 'Learning site',
    year: '2026',
    tint: '#f0eade',
    summary: 'A course site where each stage unlocks the next: audio material, the evaluation, then the final test.',
    role: ['Frontend', 'Course flow'],
    deliverables: ['Course player', 'Evaluation flow'],
    body: [
      'The student page lists the material by stage, sets a minimum score on the evaluation, and keeps the final test behind the earlier stages.',
    ],
    size: 'small',
  },
  {
    slug: 'mageran',
    title: 'Mageran',
    client: 'Native Productions',
    category: 'Back office',
    year: '2026',
    tint: '#20222a',
    summary: 'A rental and retail back office: products, rentals, transactions and the payment screens between them.',
    role: ['Backend', 'Admin UI'],
    deliverables: ['Admin dashboard', 'Rental flow', 'Payments'],
    body: [
      'The screens are the admin side of a rental business: the product list, rentals, the transaction table and the payment details.',
      'Dark by default, and much of the folder is empty states waiting for data.',
    ],
    size: 'small',
  },
  {
    slug: 'forlance',
    title: 'Forlance',
    client: 'Freelance project',
    category: 'Android and iOS',
    year: '2024',
    tint: '#e6ecf7',
    summary: 'The same app shipped to both stores, kept in two parallel builds.',
    role: ['Android', 'iOS'],
    deliverables: ['Android app', 'iOS app'],
    body: [
      'Two folders, one product: 56 screenshots across the Android and iOS builds, taken as the two were kept in step.',
    ],
    size: 'small',
  },
  {
    slug: 'hsi-taaruf-sakinah',
    title: 'HSI Taaruf Sakinah',
    client: 'Volunteer work',
    category: 'Kotlin Multiplatform',
    year: '2025',
    tint: '#e8eef0',
    summary: 'A marriage-introduction app with shared Kotlin logic and native UI on each platform.',
    role: ['Kotlin Multiplatform', 'Android', 'iOS'],
    deliverables: ['Shared module', 'Android app', 'iOS app'],
    body: [
      'Shared Kotlin for the data and the rules, with native screens on both sides. The folder holds three app screenshots.',
    ],
    size: 'small',
  },
  {
    slug: 'opentrip',
    title: 'OpenTrip',
    client: 'Digital Amoeba',
    category: 'Android',
    year: '2019',
    tint: '#fbf0d2',
    summary: 'Travel app work: favourites, a friends list with followers, and the split-payment flow that pays through Midtrans.',
    role: ['Android', 'Payments'],
    deliverables: ['Favourites', 'Friends list', 'Split payment'],
    body: [
      'From the README: I built the favourite and like feature, the friends list with following and followers, and the patungan feature that splits a trip payment through the Midtrans gateway.',
      'The folder is app-store and on-device screens from that period, including the listing page the app shipped behind.',
    ],
    size: 'small',
  },
  {
    slug: 'dopalearn',
    title: 'Dopalearn',
    client: 'Dopalearn',
    category: 'Android',
    year: '2024',
    tint: '#eae4f7',
    summary: 'A learning app for kids: lessons, quizzes and recordings of the flow as it was built.',
    role: ['Android'],
    deliverables: ['Android app'],
    body: [
      'Screenshots and screen recordings from the build, including the lesson player and the quiz screens children actually see.',
    ],
    size: 'small',
  },
  {
    slug: 'edukasystem',
    title: 'EdukaSystem',
    client: 'EdukaSystem',
    category: 'Web',
    tint: '#e9f0ea',
    summary: 'Store graphics for a learning app: a question bank, many tryout sets, and explanations that come with the answers.',
    role: ['Web frontend'],
    deliverables: ['Landing and store graphics'],
    body: [
      'The folder holds store and landing graphics, captioned in Indonesian: bank soal lengkap, banyak pilihan tryout, pembahasan berkualitas.',
    ],
    size: 'small',
  },
  {
    slug: 'pawpawportal',
    title: 'PawPawPortal',
    client: 'PawPawPortal',
    category: 'Full-stack game',
    year: '2024',
    tint: '#e9e3f6',
    summary: 'A browser game and the portal around it, built full stack.',
    role: ['Full-stack', 'Game client'],
    deliverables: ['Portal', 'Game client'],
    body: ['Screens from the portal and the game client.'],
    size: 'small',
  },
  {
    slug: 'recap',
    title: 'Recap',
    client: 'Recap',
    category: 'iOS and NestJS',
    year: '2025',
    tint: '#e3e8ea',
    summary: 'A recording and recap product: iOS client, NestJS API, and the session screens that join them.',
    role: ['iOS', 'NestJS'],
    deliverables: ['iOS app', 'API'],
    body: ['Two screenshots and two screen recordings from the build.'],
    size: 'small',
  },
  {
    slug: 'cus',
    title: 'CUS',
    client: 'CUS',
    category: 'Android',
    year: '2019',
    tint: '#f3e7dd',
    summary: 'Restaurant ordering on both sides of the counter: one app to take orders, one to order and pick up.',
    role: ['Android', 'MVVM', 'Kotlin'],
    deliverables: ['CUS Toko', 'CUS User'],
    body: [
      'From the README: CUS Toko is the store app for managing customer orders, built from scratch with MVVM and Kotlin. CUS User is the customer app that orders without queueing and picks up when the food is ready.',
      'On CUS User I came in mid-project, aligned the existing Java code and shipped new features on top of it.',
    ],
    size: 'small',
  },
  {
    slug: 'dana',
    title: 'DANA Indonesia',
    client: 'DANA',
    category: 'Fintech SDK',
    year: '2024',
    tint: '#e6ebf7',
    blur: true,
    summary:
      'Payment SDK work on DANA, the Indonesian e-wallet. The screens stay blurred; what is described here comes from the public store listings.',
    role: ['Android', 'SDK integration'],
    deliverables: ['SDK integration'],
    link: 'https://play.google.com/store/apps/details?id=id.dana',
    body: [
      'DANA is a digital wallet for QRIS payments, transfers and bill payments, published by PT Espay Debit Indonesia Koe and, as its store description puts it, licensed and supervised by Bank Indonesia and Komdigi.',
      'Google Play lists it in Finance with 100M+ downloads and around 4.8 stars from roughly 11 million reviews; the App Store carries the same product as the free “DANA Dompet Digital Indonesia” iPhone app. Both listings date back to 2018.',
      'The folder holds a single screen, captured in 2024 while wiring the DANA payment SDK into a merchant app. It stays blurred, so the notes above are public information rather than client material.',
    ],
    size: 'small',
  },
  {
    slug: 'enutri',
    title: 'e-Nutri',
    client: 'GITS Indonesia',
    category: 'Android',
    year: '2019',
    tint: '#e8f0e4',
    summary: 'An e-learning and chat app for nursery care: quizzes, videos, books and a discussion with doctors.',
    role: ['Android'],
    deliverables: ['Android app'],
    body: [
      'From the README: e-learning and chat for nursery, with quizzes, video and book lessons, plus a discussion channel with medical doctors.',
    ],
    size: 'small',
  },
  {
    slug: 'sigap',
    title: 'Sigap',
    client: 'GITS Indonesia',
    category: 'Hackathon app',
    year: '2019',
    tint: '#e6eef3',
    summary: 'A Dicoding hackathon entry: an early-detection app for pre-disaster conditions.',
    role: ['Android'],
    deliverables: ['Android app'],
    body: ['From the README: a national Dicoding hackathon challenge to build early detection for pre-disaster situations.'],
    size: 'small',
  },
  {
    slug: 'ojol',
    title: 'Ojol Driver',
    client: 'Ojol',
    category: 'Android',
    year: '2019',
    tint: '#eaf0e9',
    summary: 'An online bike-transport driver app, rewritten from React Native into Kotlin.',
    role: ['Android', 'Kotlin'],
    deliverables: ['Driver app'],
    body: ['From the README: an online bike-transportation app, where the work was rewriting the React Native code into Kotlin.'],
    size: 'small',
  },
  {
    slug: 'soekirman',
    title: 'Perdjoangan Soekirman',
    client: 'UNIKOM CodeLabs',
    category: 'iOS port',
    year: '2019',
    tint: '#efe7e2',
    summary: 'A short project porting an existing game codebase to iOS.',
    role: ['iOS'],
    deliverables: ['iOS port'],
    body: ['From the README: a short project to port an existing codebase to iOS.'],
    size: 'small',
  },
  {
    slug: 'proofn',
    title: 'Proofn',
    client: 'Myabuy',
    category: 'Android',
    year: '2019',
    tint: '#e7eaf0',
    summary: 'An email-like Android app with chat built into the same flow.',
    role: ['Android'],
    deliverables: ['Android app'],
    body: ['From the README: an Android app with email-like features and chat woven through them.'],
    size: 'small',
  },
  {
    slug: 'satufix',
    title: 'Satufix',
    client: 'Satufix',
    category: 'Android port',
    year: '2019',
    tint: '#e9eef2',
    summary: 'Moving a PhoneGap web app onto native Android.',
    role: ['Android', 'Java'],
    deliverables: ['Native app'],
    body: ['From the README: the app previously ran on PhoneGap, and the job was migrating it to native Android in Java.'],
    size: 'small',
  },
  {
    slug: 'tapto',
    title: 'TapTo Reborn',
    client: 'UNIKOM CodeLabs',
    category: 'Unity game',
    year: '2017',
    tint: '#f0e6e7',
    summary: 'A Unity game with a localisation layer for both the graphics and the in-game language.',
    role: ['Unity', 'Localisation'],
    deliverables: ['Localisation system', 'Game build'],
    link: 'https://medium.com/codelabs-unikom/unity3d-localization-games-fce817f8e1f1',
    body: [
      'From the README: built in Unity, with localisation for the graphics and the in-game language, written up afterwards in a Medium post for the CodeLabs team.',
      'It won GMASA 2017, which is the one award claim on this site that comes with a newspaper link.',
    ],
    size: 'small',
  },
]

// A few folders open on the wrong image: an error dialog, a Slack thread, a
// screen recording frame. These are the ones picked by hand after looking at
// every candidate; anything not listed falls back to the widest shot.
const curation: Record<string, { cover?: string; fit?: 'cover' | 'contain'; size?: 'large' | 'small' }> = {
  'ecosystem-of-good': { cover: '/images/work/ecosystem-of-good/ecosystem-of-good--screenshot-2026-09-28-at-10-25-40.webp' },
  collectivep: { cover: '/images/work/collectivep/platform--screenshot-2026-08-24-at-09-11-44.webp' },
  botmd: {
    cover: '/images/work/botmd/patient-importer--screenshot-2025-04-23-at-12-01-42-pm.webp',
    fit: 'cover',
    size: 'large',
  },
  sampingan: { cover: '/images/work/sampingan/web--screenshot-2026-07-15-at-18-53-58.webp', fit: 'cover', size: 'large' },
  'masjid-finder': {
    cover: '/images/work/masjid-finder/masjid-finder-ios--screenshot-2024-10-03-at-1-13-56-pm.webp',
    fit: 'cover',
    size: 'large',
  },
  opentrip: { cover: '/images/work/opentrip/opentrip-android-bdv--open-trip.webp', fit: 'cover', size: 'large' },
  dompetaman: {
    cover: '/images/work/dompetaman/dompetaman-product-cart-link--screenshot-2024-10-26-at-8-29-55-pm.webp',
    fit: 'cover',
    size: 'large',
  },
  dopalearn: {
    cover: '/images/work/dopalearn/dopalearn-android-education-learning-app--screenshot-20240106-005150.webp',
    fit: 'contain',
  },
  'taaruf-lalu-nikah': { cover: '/images/work/taaruf-lalu-nikah/demo--2023-07-15-09-06-50.webp', fit: 'contain' },
  'grinasia-sebasaku': {
    cover:
      '/images/work/grinasia-sebasaku/grinasia-sebasaku--29a2ee0e-3a5a-4f52-9e9c-1c539e6ae5d6-1-105-c.webp',
    fit: 'contain',
    size: 'small',
  },
  idonor: { cover: '/images/work/idonor/idonor-flutter--screenshot-2025-06-26-at-10-05-32-pm.webp', fit: 'contain' },
  rumaysho: {
    cover: '/images/work/rumaysho/rumaysho-react-native-springboot-vue-js--screenshot-2026-11-10-at-13-11-05.webp',
  },
  'hsi-taaruf-sakinah': {
    cover:
      '/images/work/hsi-taaruf-sakinah/hsi-taaruf-sakinah-kotlin-multiplatform---screen-shot-2023-12-05-at-12-23-13-am.webp',
    fit: 'contain',
  },
}

export const projects: Project[] = seeds.map((seed) => {
  const pick = curation[seed.slug] ?? {}
  const gallery = galleries[seed.slug] ?? []
  const fallback = pick.cover && !gallery.includes(pick.cover) ? [pick.cover, ...gallery] : gallery
  return {
    ...seed,
    size: pick.size ?? seed.size,
    cover: pick.cover ?? covers[seed.slug] ?? fallback[0] ?? '',
    // A folder that was exported twice lists the same shot twice; one entry is enough.
    gallery: [...new Set(fallback)],
    fit: pick.fit ?? fits[seed.slug] ?? 'cover',
  }
})

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Mobile apps',
    body: 'Android with Kotlin, and cross-platform work in React Native, Flutter and Kotlin Multiplatform. From the first screen to the store release, including the SDK upgrades nobody wants.',
  },
  {
    title: 'Full-stack builds',
    body: 'React and Next.js on the front, Spring Boot, Django, Go or Node behind it, with the data modelled once so the reporting does not have to be rebuilt later.',
  },
  {
    title: 'Platforms and SDKs',
    body: 'Payment and fintech SDK integrations, dynamic form engines built on JSON Schema, and the migrations from one stack to another that nobody volunteers for.',
  },
  {
    title: 'Delivery and tooling',
    body: 'CI, release automation, ADRs and code review habits, plus the newer half of the job: building with AI agents without letting the codebase fill up with things nobody understands.',
  },
]

export const principles = [
  {
    title: 'Ship in slices',
    body: 'The version in someone’s hands teaches you more in a week than the perfect design does in a quarter. I would rather release small, watch, and correct.',
  },
  {
    title: 'Own the unglamorous part',
    body: 'Migrations, SDK upgrades, incident write-ups, the release that fails at 11pm. That work is the job, not the tax on the job.',
  },
  {
    title: 'Leave it readable',
    body: 'A codebase is a letter to whoever comes next. Tests, ADRs and honest naming are how you keep a product cheap to change.',
  },
]

export const experience = [
  { period: '2026 to now', title: 'Full-stack engineer, Santren Koding', detail: 'App and platform work, Semarang' },
  { period: '2025 to now', title: 'Android engineer, SLYYK', detail: 'Ride-hailing app for Victoria, Australia' },
  {
    period: '2025 to 2026',
    title: 'Backend AI engineer, Native Productions',
    detail: 'Built ecosystemofgood.org for Bali merchants and NGOs',
  },
  { period: '2025 to 2026', title: 'Full-stack engineer, Rumaysho Academy', detail: 'Live classes and the push notifications for them' },
  {
    period: '2025 to 2026',
    title: 'Full-stack engineer, Thought&Function',
    detail: 'Navigation into a recording session, from 9s to under 500ms',
  },
]
