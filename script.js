/* ==========================================================================
   NX Softwares — Configuration & Software Catalog
   --------------------------------------------------------------------------
   HOW TO UPDATE DOWNLOAD LINKS (ඩවුන්ලෝඩ් ලින්ක් දාන හැටි):
   1. GitHub Releases වලට ඔයාගේ .exe / .zip file එක upload කරන්න.
   2. Upload වුණ file එක උඩ Right Click -> "Copy link address" කරන්න.
   3. පහළ SOFTWARE_CATALOG එකේ අදාළ software එකේ `downloadUrl` තැනට ඒ link එක paste කරන්න.
   4. `fileSize` එකට ඇත්ත file size එක දාන්න (උදා: "48 MB").
   ========================================================================== */

const SITE_CONFIG = {
  brandName: "NX Softwares",
  phoneDisplay: "076 600 0059",
  phoneHref: "tel:+94766000059",
  whatsappNumber: "94766000059",
  // ඔයාගේ GitHub Profile / Repo link එක මෙතන දාන්න
  githubUrl: "https://github.com/nxpro-lk",
  // Email එකක් පෙන්නන්න ඕනේ නම් මෙතන දාන්න (උදා: "contact@nxsoftwares.com")
  email: "",
};

const SOFTWARE_CATALOG = [
  {
    id: "nx-print-pro",
    name: "NX PRINT-PRO",
    version: "v1.0.7",
    platform: "Windows 10 / 11 (.exe)",
    fileSize: "134 MB",
    downloadUrl: "https://github.com/nxpro-lk/nxpro-lk.github.io/releases/download/v1.0/NX_PRINT_PRO_Setup_v1.0.7.exe",
    categories: ["windows", "print"],
    accent: "cyan",
    iconType: "printer-spark",
    badge: {
      si: "Print & Design Pro",
      en: "Print & Design Pro",
    },
    shortDesc: {
      si: "Print Shop සහ Communication ආයතනවල එදිනෙදා Printing, PDF, Photo, CV, Sticker, Label සහ WhatsApp වැඩ සියල්ල වේගවත් කරන සුපිරි Windows මෘදුකාංගය.",
      en: "All-in-one Windows desktop suite for fast production printing, PDF control, photo layouts, Pro CV maker, stickers, labels, and instant WhatsApp workflows.",
    },
    highlights: {
      si: [
        { isNew: true, text: "විනාඩි කිහිපයකින් අලංකාර Pro CV සෑදීම & PDF Export" },
        { isNew: true, text: "Printers වලට යන හැම Print Job එකක්ම Cancel / Pause / Stop කිරීම" },
        { isNew: true, text: "Portrait / Landscape හඳුනාගෙන පෙරළෙන පැත්ත Auto සැකසී Print වීම" },
        { isNew: false, text: "PDF Color & B&W පිටු Printer දෙකකින් එකවර Print + Auto Booklet Duplex" },
        { isNew: false, text: "WhatsApp / Facebook Auto Download, Photo BG Remove, Stickers & Number Plates" },
      ],
      en: [
        { isNew: true, text: "Create polished Pro CVs in minutes with instant PDF Export" },
        { isNew: true, text: "Cancel, Pause, or Stop any active print job across your printers" },
        { isNew: true, text: "Auto Portrait/Landscape detection with automatic duplex flip edge" },
        { isNew: false, text: "Split Color & B&W pages across two printers simultaneously + Auto Booklet" },
        { isNew: false, text: "WhatsApp/Facebook auto-download, Photo BG removal, Name Stickers & Number Plates" },
      ],
    },
    featureCountLabel: {
      si: "සම්පූර්ණ පහසුකම් 18ක් ඇතුළත් — සියල්ල බලන්න →",
      en: "Includes 18 powerful features — view full list →",
    },
    featureGroups: {
      si: [
        {
          title: "🆕 අලුත්ම පහසුකම් (New Upgrades)",
          items: [
            "විනාඩි කිහිපයකින් අලංකාර Pro CV සෑදීම, PDF Export කිරීමේ පහසුව",
            "Printers වලට යන හැම Print Job එකක්ම Cancel / Pause / Stop කිරීමේ පහසුව",
            "Portrait/Landscape හඳුනාගෙන පෙරළෙන පැත්ත Auto සැකසී Print වීම",
          ],
        },
        {
          title: "🖨️ ස්මාර්ට් Print හා PDF පාලනය",
          items: [
            "PDF කිහිපයකට වෙන වෙනම Settings දමා Print කිරීමේ පහසුව",
            "නිතර Print කරන Files Settings එක්කම Save කර ක්ෂණිකව Print කිරීම",
            "PDF එකේ Color පිටු හා B&W පිටු Printer දෙකකින් එකවර Print කිරීමේ පහසුව",
            "Booklet Auto සැකසී Duplex Print කිරීමේ පහසුව",
            "PDF එකක පිටු මැකීම, එකතු කිරීම හා Colors වෙනස් කිරීමේ පහසුව",
          ],
        },
        {
          title: "⚡ Auto Download & File Convert",
          items: [
            "WhatsApp ෆයිල් Auto Download කර Print කිරීමට සූදානම් කිරීම",
            "Facebook Link එක Paste කළ පසු සියලු Photos Auto Download වීම",
            "Word, Excel, PPT කෙලින්ම PDF වලට Auto-Convert වීම",
          ],
        },
        {
          title: "🖼️ Photo Studio, Stickers & Labels",
          items: [
            "විවිධ Settings යටතේ විවිධ Layouts වලට Photos Print කිරීම",
            "Photo පසුබිම අයින් කිරීම, Auto-Enhance, Auto-Crop හා Document Scan පහසුව",
            "විනාඩි 2න් පාසල් පොත් Name Sticker සෑදීමේ පහසුව",
            "දින හා Batch No Auto සැකසී Product Label Print වීම",
            "විනාඩියෙන් වාහන Number Plate Print කිරීමේ පහසුව",
          ],
        },
        {
          title: "💰 Billing & Reports",
          items: [
            "Bill එක එවෙලේම WhatsApp යැවීම හා ණය ගිණුම් මතක් කිරීම",
            "දෛනික හා මාසික ආදායම් / ලාභ වාර්තා ලබාගැනීම",
          ],
        },
      ],
      en: [
        {
          title: "🆕 New Upgrades",
          items: [
            "Build professional Pro CVs in minutes with one-click PDF Export",
            "Cancel, Pause, or Stop any print job sent to your connected printers",
            "Auto-detect Portrait & Landscape pages and set duplex flip edge automatically",
          ],
        },
        {
          title: "🖨️ Smart Printing & PDF Control",
          items: [
            "Apply separate custom print settings to multiple PDFs at once",
            "Save frequently printed files along with their print settings for instant printing",
            "Automatically split and print Color & B&W PDF pages on two printers simultaneously",
            "Auto Booklet layout arrangement with Duplex printing support",
            "Delete pages, merge/add pages, and adjust colors directly inside PDFs",
          ],
        },
        {
          title: "⚡ Auto Download & File Conversion",
          items: [
            "Auto-download incoming WhatsApp files and prepare them for instant printing",
            "Paste a Facebook link to automatically download all photos",
            "Auto-convert Word, Excel, and PowerPoint files straight into PDFs",
          ],
        },
        {
          title: "🖼️ Photo Studio, Stickers & Labels",
          items: [
            "Print photos in multiple custom layouts and paper settings",
            "Background removal, Auto-Enhance, Auto-Crop, and Document Scan tools",
            "Create school book Name Stickers in just 2 minutes",
            "Print Product Labels with auto-generated Date & Batch Numbers",
            "Design and print Vehicle Number Plates in a minute",
          ],
        },
        {
          title: "💰 Billing & Business Reports",
          items: [
            "Send customer bills instantly via WhatsApp & send credit account reminders",
            "Generate daily and monthly revenue & profit reports",
          ],
        },
      ],
    },
    extraNote: {
      si: "💡 NX PRINT MANAGER සමඟ එකට භාවිතා කරන විට එකම WhatsApp Login එක App දෙකටම Auto-Share වේ.",
      en: "💡 Seamlessly shares the same WhatsApp login automatically when used alongside NX PRINT MANAGER.",
    },
  },

  {
    id: "nx-print-manager",
    name: "NX PRINT MANAGER",
    version: "v1.1",
    platform: "Windows 10 / 11 (.exe)",
    fileSize: "144 MB",
    downloadUrl: "https://github.com/nxpro-lk/nxpro-lk.github.io/releases/download/v1.0/NX_Print_Manager_Setup_v1.1.exe",
    categories: ["windows", "management"],
    accent: "emerald",
    iconType: "shop-manager",
    badge: {
      si: "Shop & Press Management",
      en: "Shop & Press Management",
    },
    shortDesc: {
      si: "Print Shop, Press හා Communication ව්‍යාපාරයේ Auto-Pricing, Bill Books, Stamps, Framing, Mixed Bills, Inventory හා 100% Auto-WhatsApp පාලනය කරන Offline Desktop මෘදුකාංගය.",
      en: "Complete 100% offline Windows business manager for Print Shops & Presses — covering Auto-Pricing, Bill Books, Framing, Stamps, Mixed Orders, Inventory, and Auto-WhatsApp.",
    },
    highlights: {
      si: [
        { isNew: false, text: "Master Rates & Auto-Pricing — Paper, Board, Lamination, Binding තත්පරෙන් Auto ගණනය" },
        { isNew: false, text: "NCR Bill Books, Books, Cards, Certificates + 1-Click A4 Workshop Job Sheet" },
        { isNew: false, text: "Photo Print & Framing Studio (3-Chart Pricing) + Rubber Stamps Delivery Lock" },
        { isNew: false, text: "100% Auto-WhatsApp — Order Ready, Progress Updates, Invoices & උදෑසන Owner Report" },
        { isNew: false, text: "Stock / Inventory, Daily Dashboard, 1-Click Backup & 100% Offline ආරක්ෂාව" },
      ],
      en: [
        { isNew: false, text: "Master Rates & Auto-Pricing — instant calculation for papers, boards, lamination & binding" },
        { isNew: false, text: "NCR Bill Books, Books, Cards, Certificates + 1-Click A4 Workshop Job Sheet" },
        { isNew: false, text: "Photo Print & Framing Studio (3-Chart Pricing) + Rubber Stamps Delivery Lock" },
        { isNew: false, text: "100% Auto-WhatsApp — Order Ready alerts, Invoices & daily morning Owner Briefing" },
        { isNew: false, text: "Inventory tracking, Low-Stock alerts, 1-Click Backup & 100% Offline Windows speed" },
      ],
    },
    featureCountLabel: {
      si: "සම්පූර්ණ Modules 8ක් ඇතුළත් — සියල්ල බලන්න →",
      en: "Includes 8 complete business modules — view full list →",
    },
    featureGroups: {
      si: [
        {
          title: "📊 Master Rates & Auto-Pricing",
          items: [
            "Paper Sizes, Print Methods, Boards, Laminations, Bindings මිල ගණන් එක පාරක් ඇතුළත් කළ පසු සියලුම ඇණවුම්වල මිල තත්පරෙන් Auto ගණනය වීම",
          ],
        },
        {
          title: "📘 Bill Books & Books Printing",
          items: [
            "Duplicate / Triplicate NCR Bill Books (Cuts, Numbering, Perforation, Binding, Tier Profits) සහ පොත් මුද්‍රණ මිල ගණන් ක්ෂණිකව සෑදීම",
            "Workshop එකට දෙන්න මිල ගණන් නැති පැහැදිලි A4 Workshop Job Sheet 1-Click Print පහසුව",
          ],
        },
        {
          title: "💳 Cards & Certificates",
          items: [
            "Visiting Cards, Wedding/Invitation Cards, Certificates, Loyalty Cards (A4/A3 Ups Auto ගණනය, Special Finishing & Envelopes)",
          ],
        },
        {
          title: "🖼️ Photo Print & Framing Studio",
          items: [
            "Print + Frame, Print Only, Frame Only, Lamination Only සඳහා Smart 3-Chart Pricing, Live Preview, Profit Ticks හා Discount / Round-up පහසුව",
          ],
        },
        {
          title: "🔴 Rubber Stamps & Delivery Security",
          items: [
            "Flash / Self-Inking / Pre-Ink / Wood Stamps ඇණවුම්, NIC / Proof Document සටහන්, A4 Official Seal Handover Sheet සහ Delivery Lock ආරක්ෂාව",
          ],
        },
        {
          title: "🧾 Mixed Orders, Quotations & Utility Bills",
          items: [
            "Bill Books + Stamps + Frames + General Jobs ඔක්කොම එකම Master Bill එකකට දාලා Advance, කොටස් වශයෙන් ගෙවීම් (Partial Payments) සහ ඉතිරි ශේෂය Track කිරීම",
            "1-Click එකෙන් Quotation එක Job එකක් බවට පත් කිරීම & සිංහල/English Corporate Invoice PDF Print කිරීම",
            "ආයතනවල මාසික විදුලි/ජල/ටෙලිකොම් බිල් (Utility Bills) කළමනාකරණය සහ Statement PDF සෑදීම",
          ],
        },
        {
          title: "💬 Smart Auto-WhatsApp System (100% Automatic!)",
          items: [
            "නව Job එකක් දැම්ම ගමන් Customer ට ස්තූති පණිවිඩය + මුළු ගණන / Advance / ඉතිරි ශේෂය Auto WhatsApp වීම",
            "අයිතම කිහිපයක් ඇති Job එකක එක් වැඩක් අවසන් වූ වහාම Progress Update එකක් සහ සියල්ල අවසන් වූ විට Order Ready පණිවිඩය Auto යැවීම",
            "1-Click එකෙන් Invoice PDF, Quotation, Utility Bill PDF සහ හිඟ මුදල් මතක් කිරීම් (Balance Reminders) WhatsApp කිරීම",
            "හැමදාම උදේට Pending වැඩ, භාර දිය යුතු දින සහ පරක්කු වූ වැඩ ගැන සම්පූර්ණ වාර්තාවක් Shop Owner ගේ WhatsApp අංකයට Auto ලැබීම",
          ],
        },
        {
          title: "🛡️ Inventory, Reports & 100% Offline Security",
          items: [
            "Stock / Inventory පාලනය, Low-Stock Alerts, දෛනික ආදායම් / හිඟ මුදල් Dashboard සහ 1-Click Database Backup & Restore",
            "Internet නැතිව 100% Offline වැඩ කරන, වේගවත් Windows Desktop App එකක්",
          ],
        },
      ],
      en: [
        {
          title: "📊 Master Rates & Auto-Pricing",
          items: [
            "Enter Paper Sizes, Print Methods, Boards, Laminations, and Bindings once to auto-calculate every order price in seconds",
          ],
        },
        {
          title: "📘 Bill Books & Books Printing",
          items: [
            "Instant costing for Duplicate / Triplicate NCR Bill Books (Cuts, Numbering, Perforation, Binding, Tier Profits) and Book Printing",
            "1-Click clean A4 Workshop Job Sheet printing (without customer pricing) for workshop staff",
          ],
        },
        {
          title: "💳 Cards & Certificates",
          items: [
            "Visiting Cards, Wedding/Invitation Cards, Certificates, and Loyalty Cards with auto A4/A3 Ups calculation, special finishing & envelopes",
          ],
        },
        {
          title: "🖼️ Photo Print & Framing Studio",
          items: [
            "Smart 3-Chart Pricing for Print + Frame, Print Only, Frame Only & Lamination Only with Live Preview, Profit Ticks, and Discount / Round-up",
          ],
        },
        {
          title: "🔴 Rubber Stamps & Delivery Security",
          items: [
            "Manage Flash / Self-Inking / Pre-Ink / Wood Stamps with NIC / Proof Document tracking, A4 Official Seal Handover Sheet, and Delivery Lock security",
          ],
        },
        {
          title: "🧾 Mixed Orders, Quotations & Utility Bills",
          items: [
            "Combine Bill Books, Stamps, Frames & General Jobs into one Master Bill with Advance, Partial Payments & Balance tracking",
            "Convert Quotations into active Jobs in 1-Click & print Sinhala/English Corporate Invoice PDFs",
            "Manage monthly Electricity / Water / Telecom Utility Bills and export Statement PDFs",
          ],
        },
        {
          title: "💬 Smart Auto-WhatsApp System (100% Automatic!)",
          items: [
            "Automatically sends Thank You message + Total, Advance & Balance to customers as soon as a new Job is created",
            "Sends automatic Progress Updates as items finish and an Order Ready message once everything is complete",
            "1-Click WhatsApp sending for Invoice PDFs, Quotations, Utility Bill PDFs, and Balance Reminders",
            "Automatic daily morning WhatsApp report to the Shop Owner covering Pending jobs, due dates, and overdue items",
          ],
        },
        {
          title: "🛡️ Inventory, Reports & 100% Offline Security",
          items: [
            "Full Stock / Inventory management, Low-Stock Alerts, Daily Revenue / Pending Dashboard & 1-Click Database Backup & Restore",
            "Fast, reliable Windows Desktop application that works 100% offline without internet",
          ],
        },
      ],
    },
    extraNote: {
      si: "💡 NX PRINT-PRO භාවිතා කරන අයට විශේෂයි: එකම WhatsApp Login එක App දෙකටම Auto-Share වෙන නිසා වැඩ තවත් පහසුයි!",
      en: "💡 Bonus for NX PRINT-PRO users: Both apps automatically share the same WhatsApp login for a unified shop workflow!",
    },
  },
];

/* ==========================================================================
   UI Translations (Sinhala & English)
   ========================================================================== */

const UI_TEXT = {
  si: {
    brand_sub: "Official Download Hub",
    nav_softwares: "මෘදුකාංග",
    nav_ecosystem: "NX Ecosystem",
    nav_howto: "Install & Upgrade",
    nav_contact: "සම්බන්ධ වන්න",
    hero_badge: "Print Shop, Press & Communication සඳහා Smart Windows මෘදුකාංග",
    hero_title_html: 'ඔබේ මුද්‍රණ ව්‍යාපාරය වේගවත් කරන <span class="gradient-text">NX Softwares</span>',
    hero_desc:
      "Print Production, Auto-Pricing, Billing, Photo & Label Printing සිට 100% Auto-WhatsApp පණිවිඩ දක්වා — ඔබට අවශ්‍ය නිල Windows මෘදුකාංග කෙලින්ම මෙතනින් ඩවුන්ලෝඩ් කරගන්න.",
    hero_cta_primary: "මෘදුකාංග ඩවුන්ලෝඩ් කරන්න",
    hero_cta_demo: `Demo / වැඩි විස්තර (${SITE_CONFIG.phoneDisplay})`,
    stat_win: "Desktop Apps",
    stat_offline_title: "100% Offline",
    stat_offline_sub: "වේගවත් හා ආරක්ෂිතයි",
    stat_wa_title: "Auto-WhatsApp",
    stat_wa_sub: "ස්වයංක්‍රීය පණිවිඩ",
    stat_direct_title: "Direct Links",
    stat_direct_sub: "නිල ඩවුන්ලෝඩ් පහසුව",
    catalog_eyebrow: "OFFICIAL RELEASES",
    catalog_title: "අපගේ නිල මෘදුකාංග",
    catalog_subtitle: "ඔබට අවශ්‍ය මෘදුකාංගය තෝරා එහි සම්පූර්ණ විස්තර බලා කෙලින්ම ඩවුන්ලෝඩ් කරගන්න.",
    search_placeholder: "මෘදුකාංගය හෝ පහසුකම සොයන්න (උදා: PDF, Bill Book, WhatsApp, CV)...",
    filter_all: "සියල්ල",
    filter_windows: "Windows",
    filter_print: "Print & Design",
    filter_management: "Shop Management",
    empty_title: "ගැලපෙන මෘදුකාංගයක් හමු නොවුණි",
    empty_desc: "වෙනත් වචනයකින් සොයා බලන්න, නැත්නම් සියලුම මෘදුකාංග බැලීමට Filter එක ඉවත් කරන්න.",
    empty_reset: "සියල්ල පෙන්වන්න",
    synergy_badge: "NX ECOSYSTEM ADVANTAGE",
    synergy_title: "App දෙකම එකට භාවිතා කරන විට වැඩ තවත් පහසුයි!",
    synergy_desc_html:
      "<strong>NX PRINT-PRO</strong> සහ <strong>NX PRINT MANAGER</strong> දෙකම එකම පරිගණකයේ භාවිතා කරන විට, එකම WhatsApp Login එක App දෙකටම Auto-Share වේ. Production Printing සිට Shop Management, Billing සහ Customer WhatsApp Updates දක්වා මුළු ව්‍යාපාරයම එකම පද්ධතියකින් පාලනය කරන්න.",
    synergy_sync: "Shared WhatsApp",
    howto_eyebrow: "INSTALL & UPGRADE GUIDE",
    howto_title: "Install හා Upgrade කරගන්නා ආකාරය",
    howto_subtitle: "අලුතින් Install කරන අයටත්, පරණ Version එකක් දැනටමත් භාවිතා කරන අයටත් සරල පියවර 3න් වැඩේ කරගන්න පුළුවන්.",
    guide_tab_install: "🆕 අලුතින් Install කිරීම",
    guide_tab_upgrade: "⬆️ අලුත් Version එකට Upgrade කිරීම",
    step1_title: "මෘදුකාංගය තෝරා ඩවුන්ලෝඩ් කරන්න",
    step1_desc: 'ඉහත ඇති ඔබට අවශ්‍ය මෘදුකාංගයේ "ඩවුන්ලෝඩ් කරන්න" බොත්තම ඔබා Setup ගොනුව ඔබේ පරිගණකයට ලබාගන්න.',
    step2_title: "Install කර Open කරන්න",
    step2_desc: "ඩවුන්ලෝඩ් වූ Setup file (.exe) එක Double-Click කර සාමාන්‍ය Windows මෘදුකාංගයක් ලෙස Install කරගන්න.",
    step3_title: "Windows SmartScreen පණිවිඩයක් ආවොත්?",
    step3_desc_html:
      'පළමු වරට Run කිරීමේදී Windows ආරක්ෂක පණිවිඩයක් පෙන්වූවොත්, <strong>More info → Run anyway</strong> ඔබා ආරක්ෂිතව ඉදිරියට යන්න.',
    up_step1_title: "App එක Close කර Backup එකක් ගන්න",
    up_step1_desc:
      "Upgrade කිරීමට පෙර දැනට ධාවනය වන App එක සම්පූර්ණයෙන්ම Close කරන්න. ආරක්ෂාව සඳහා මුලින්ම Backup එකක් ගෙන තබන්න (විශේෂයෙන් NX PRINT MANAGER හි 1-Click Backup පහසුව).",
    up_step2_title: "Uninstall නොකර අලුත් Setup එක Run කරන්න",
    up_step2_desc_html:
      "<strong>පරණ Version එක Uninstall කරන්න එපා!</strong> ඉහත ඇති අලුත්ම Setup (.exe) ගොනුව Download කර කෙලින්ම Double-Click කර Run කරන්න — පරණ Data හා Settings මැකෙන්නේ නැතුව Upgrade වේ.",
    up_step3_title: "සාමාන්‍ය පරිදි Open කර වැඩ කරන්න",
    up_step3_desc_html:
      "Upgrade අවසන් වූ පසු App එක Open කරන්න. ඔබගේ <strong>License / Activation එක ආයෙත් දාන්න අවශ්‍ය නැත</strong> — එය ස්වයංක්‍රීයව (Auto) එලෙසම පවතී!",
    up_note_1: "පරණ Version එක Uninstall කරන්න එපා",
    up_note_2: "ඔබගේ Data & Settings ආරක්ෂිතව පවතී",
    up_note_3: "License / Activation Auto රැඳී පවතී",
    modal_upgrade_hint:
      "⬆️ පරණ Version එකක් තියෙනවාද? App එක Close කරලා Backup එකක් ගෙන, Uninstall නොකර අලුත් Setup එක Run කරන්න — Data සහ License ආරක්ෂිතව Upgrade වේ.",
    contact_eyebrow: "DEMO & SUPPORT",
    contact_title: "වැඩි විස්තර, Demo එකක් හෝ සහය සඳහා අමතන්න",
    contact_desc:
      "ඔබේ Print Shop / Press / Communication ආයතනයට මෘදුකාංග ලබාගැනීමට, Demo එකක් බැලීමට හෝ තාක්ෂණික සහය සඳහා දැන්ම WhatsApp පණිවිඩයක් එවන්න හෝ ඇමතුමක් ලබාදෙන්න.",
    contact_wa_btn: "WhatsApp කරන්න",
    footer_tagline: "ශ්‍රී ලංකාවේ Print Shop හා ව්‍යාපාර සඳහා Smart Windows මෘදුකාංග.",
    footer_rights: "All rights reserved.",
    btn_download: "ඩවුන්ලෝඩ් කරන්න",
    btn_details: "සම්පූර්ණ විස්තර",
    modal_demo_btn: "WhatsApp විමසන්න",
    results_count: (n) => `මෘදුකාංග ${n}ක් පෙන්වයි`,
    toast_coming_soon: (name) =>
      `${name} ඩවුන්ලෝඩ් ලින්ක් එක ළඟදීම යාවත්කාලීන කෙරේ. දැන්ම ලබාගැනීමට WhatsApp කරන්න: ${SITE_CONFIG.phoneDisplay}`,
    toast_downloading: (name) => `${name} ඩවුන්ලෝඩ් වීම ආරම්භ විය...`,
    wa_general_msg: "හෙලෝ! NX Softwares ගැන වැඩි විස්තර සහ Demo එකක් දැනගන්න පුළුවන්ද?",
    wa_app_msg: (name) => `හෙලෝ! ${name} මෘදුකාංගය ගැන වැඩි විස්තර සහ Demo එකක් දැනගන්න පුළුවන්ද?`,
  },
  en: {
    brand_sub: "Official Download Hub",
    nav_softwares: "Softwares",
    nav_ecosystem: "NX Ecosystem",
    nav_howto: "Install & Upgrade",
    nav_contact: "Contact",
    hero_badge: "Smart Windows Softwares for Print Shops, Presses & Communications",
    hero_title_html: 'Supercharge Your Print Business with <span class="gradient-text">NX Softwares</span>',
    hero_desc:
      "From high-speed Print Production, Auto-Pricing, Billing & Photo/Label tools to 100% Auto-WhatsApp updates — download our official Windows desktop applications directly.",
    hero_cta_primary: "Download Softwares",
    hero_cta_demo: `Demo & Info (${SITE_CONFIG.phoneDisplay})`,
    stat_win: "Desktop Apps",
    stat_offline_title: "100% Offline",
    stat_offline_sub: "Fast & Private",
    stat_wa_title: "Auto-WhatsApp",
    stat_wa_sub: "Automated Alerts",
    stat_direct_title: "Direct Links",
    stat_direct_sub: "Official Releases",
    catalog_eyebrow: "OFFICIAL RELEASES",
    catalog_title: "Our Official Softwares",
    catalog_subtitle: "Explore all features and download the latest Windows setup directly.",
    search_placeholder: "Search software or feature (e.g. PDF, Bill Book, WhatsApp, CV)...",
    filter_all: "All",
    filter_windows: "Windows",
    filter_print: "Print & Design",
    filter_management: "Shop Management",
    empty_title: "No matching software found",
    empty_desc: "Try a different keyword or reset the category filter to view all softwares.",
    empty_reset: "Show All Softwares",
    synergy_badge: "NX ECOSYSTEM ADVANTAGE",
    synergy_title: "Even Better Together on One Machine!",
    synergy_desc_html:
      "When you run <strong>NX PRINT-PRO</strong> and <strong>NX PRINT MANAGER</strong> together, a single WhatsApp login automatically syncs across both apps — unifying production printing, shop management, billing, and automated customer updates.",
    synergy_sync: "Shared WhatsApp",
    howto_eyebrow: "INSTALL & UPGRADE GUIDE",
    howto_title: "How to Install & Upgrade",
    howto_subtitle: "Whether installing for the first time or upgrading an existing version, it takes just 3 simple steps.",
    guide_tab_install: "🆕 Fresh Install",
    guide_tab_upgrade: "⬆️ Upgrade Existing Version",
    step1_title: "Choose & Download",
    step1_desc: 'Click the "Download" button on your preferred software card above to get the official setup file.',
    step2_title: "Run the Setup",
    step2_desc: "Double-click the downloaded installer (.exe) and follow the standard Windows installation wizard.",
    step3_title: "See a Windows SmartScreen Prompt?",
    step3_desc_html:
      'If Windows shows a SmartScreen notice on first launch, simply click <strong>More info → Run anyway</strong> to proceed safely.',
    up_step1_title: "Close the App & Take a Backup",
    up_step1_desc:
      "Before upgrading, completely close the running app and take a quick backup for safety (use the 1-Click Database Backup inside NX PRINT MANAGER).",
    up_step2_title: "Run the New Setup (Do Not Uninstall!)",
    up_step2_desc_html:
      "<strong>Do NOT uninstall your existing version.</strong> Download the latest Setup (.exe) above and run it directly — it upgrades cleanly while keeping all your data and settings.",
    up_step3_title: "Open & Continue Working",
    up_step3_desc_html:
      "Once finished, open the app as usual. <strong>No need to re-activate</strong> — your existing License / Activation stays active automatically!",
    up_note_1: "Do NOT uninstall the old version",
    up_note_2: "All Data & Settings stay safe",
    up_note_3: "License / Activation stays automatic",
    modal_upgrade_hint:
      "⬆️ Already installed? Close the app, take a backup, and run the new Setup directly without uninstalling — your data & license stay intact.",
    contact_eyebrow: "DEMO & SUPPORT",
    contact_title: "Need a Demo, Activation, or Support?",
    contact_desc:
      "Reach out via WhatsApp or phone for a live product demo, licensing for your Print Shop / Press / Communication center, or technical assistance.",
    contact_wa_btn: "Chat on WhatsApp",
    footer_tagline: "Smart Windows Solutions for Print Shops & Businesses in Sri Lanka.",
    footer_rights: "All rights reserved.",
    btn_download: "Download",
    btn_details: "Full Features",
    modal_demo_btn: "Ask on WhatsApp",
    results_count: (n) => `Showing ${n} ${n === 1 ? "software" : "softwares"}`,
    toast_coming_soon: (name) =>
      `The direct download link for ${name} is being updated. Contact WhatsApp ${SITE_CONFIG.phoneDisplay} for immediate access.`,
    toast_downloading: (name) => `Starting download for ${name}...`,
    wa_general_msg: "Hello! I would like to get more details and a demo for NX Softwares.",
    wa_app_msg: (name) => `Hello! I would like to get more details and a demo for ${name}.`,
  },
};

/* ==========================================================================
   SVG Icons Helper
   ========================================================================== */

function getAppIconSvg(iconType) {
  if (iconType === "shop-manager") {
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" rx="1" />
    </svg>
  `;
}

function buildWhatsappUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* ==========================================================================
   Application State & DOM References
   ========================================================================== */

const state = {
  lang: "si",
  filter: "all",
  query: "",
  activeModalId: null,
};

const dom = {
  softwareGrid: document.getElementById("softwareGrid"),
  resultsCount: document.getElementById("resultsCount"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  filterGroup: document.getElementById("filterGroup"),
  emptyState: document.getElementById("emptyState"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  navLinks: document.getElementById("navLinks"),
  langButtons: document.querySelectorAll(".lang-btn"),
  guideTabs: document.getElementById("guideTabs"),
  guideInstallPanel: document.getElementById("guideInstallPanel"),
  guideUpgradePanel: document.getElementById("guideUpgradePanel"),
  featureModal: document.getElementById("featureModal"),
  modalAppIcon: document.getElementById("modalAppIcon"),
  modalTitle: document.getElementById("modalTitle"),
  modalVersion: document.getElementById("modalVersion"),
  modalSubtitle: document.getElementById("modalSubtitle"),
  modalBody: document.getElementById("modalBody"),
  modalSpecs: document.getElementById("modalSpecs"),
  modalDownloadBtn: document.getElementById("modalDownloadBtn"),
  modalWhatsappBtn: document.getElementById("modalWhatsappBtn"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  toast: document.getElementById("toast"),
};

let toastTimer = null;

function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.toast.classList.add("hidden");
  }, 4500);
}

/* ==========================================================================
   Site Config Binding
   ========================================================================== */

function applySiteConfig() {
  document.getElementById("brandNameText").textContent = SITE_CONFIG.brandName;
  document.getElementById("footerBrandName").textContent = SITE_CONFIG.brandName;
  document.getElementById("footerCopyBrand").textContent = SITE_CONFIG.brandName;
  document.getElementById("contactPhoneNumber").textContent = SITE_CONFIG.phoneDisplay;
  document.getElementById("contactPhoneBtn").href = SITE_CONFIG.phoneHref;
  document.getElementById("currentYear").textContent = String(new Date().getFullYear());

  const githubLink = document.getElementById("footerGithubLink");
  if (SITE_CONFIG.githubUrl && SITE_CONFIG.githubUrl.trim()) {
    githubLink.href = SITE_CONFIG.githubUrl.trim();
    githubLink.classList.remove("hidden");
  }

  const emailLink = document.getElementById("footerEmailLink");
  if (SITE_CONFIG.email && SITE_CONFIG.email.trim()) {
    emailLink.href = `mailto:${SITE_CONFIG.email.trim()}`;
    document.getElementById("footerEmailText").textContent = SITE_CONFIG.email.trim();
    emailLink.classList.remove("hidden");
  }
}

function updateWhatsappLinks() {
  const t = UI_TEXT[state.lang];
  const generalWa = buildWhatsappUrl(t.wa_general_msg);
  document.getElementById("navWhatsappBtn").href = generalWa;
  document.getElementById("heroWhatsappBtn").href = generalWa;
  document.getElementById("contactWhatsappBtn").href = generalWa;

  const footerWa = document.getElementById("footerWhatsappLink");
  footerWa.href = generalWa;
  footerWa.querySelector("span").textContent = `WhatsApp: ${SITE_CONFIG.phoneDisplay}`;
}

/* ==========================================================================
   Language Application
   ========================================================================== */

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  const t = UI_TEXT[lang];

  dom.langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key in t && typeof t[key] === "string") {
      el.textContent = t[key];
    }
  });

  // Rich HTML translations with highlighted spans/bold text
  document.getElementById("heroTitle").innerHTML = t.hero_title_html;
  const richBindings = [
    ["synergy_desc", t.synergy_desc_html],
    ["step3_desc", t.step3_desc_html],
    ["up_step2_desc", t.up_step2_desc_html],
    ["up_step3_desc", t.up_step3_desc_html],
  ];
  richBindings.forEach(([key, html]) => {
    const el = document.querySelector(`[data-i18n="${key}"]`);
    if (el) el.innerHTML = html;
  });

  dom.searchInput.placeholder = t.search_placeholder;
  updateWhatsappLinks();
  renderCards();

  if (state.activeModalId) {
    openFeatureModal(state.activeModalId);
  }
}

/* ==========================================================================
   Filtering & Card Rendering
   ========================================================================== */

function matchesSearch(app, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  const searchableParts = [
    app.name,
    app.version,
    app.platform,
    app.badge.si,
    app.badge.en,
    app.shortDesc.si,
    app.shortDesc.en,
    ...app.featureGroups.si.flatMap((g) => [g.title, ...g.items]),
    ...app.featureGroups.en.flatMap((g) => [g.title, ...g.items]),
  ];
  return searchableParts.some((text) => text.toLowerCase().includes(q));
}

function getFilteredApps() {
  return SOFTWARE_CATALOG.filter((app) => {
    const categoryOk = state.filter === "all" || app.categories.includes(state.filter);
    const searchOk = matchesSearch(app, state.query);
    return categoryOk && searchOk;
  });
}

function handleDownloadClick(event, app) {
  const t = UI_TEXT[state.lang];
  const url = (app.downloadUrl || "").trim();

  if (!url || url === "#") {
    event.preventDefault();
    showToast(t.toast_coming_soon(app.name));
    return;
  }

  showToast(t.toast_downloading(app.name));
}

function renderCards() {
  const t = UI_TEXT[state.lang];
  const apps = getFilteredApps();
  dom.resultsCount.textContent = t.results_count(apps.length);
  dom.softwareGrid.innerHTML = "";

  if (apps.length === 0) {
    dom.emptyState.classList.remove("hidden");
    return;
  }

  dom.emptyState.classList.add("hidden");

  apps.forEach((app) => {
    const card = document.createElement("article");
    card.className = `software-card accent-${app.accent}`;

    const highlightsHtml = app.highlights[state.lang]
      .map(
        (item) => `
          <li>
            <span class="highlight-bullet" aria-hidden="true">✓</span>
            <span>${item.isNew ? '<span class="new-tag">NEW</span>' : ""}${item.text}</span>
          </li>
        `
      )
      .join("");

    const downloadBtnClass = app.accent === "emerald" ? "btn btn-emerald" : "btn btn-primary";
    const safeUrl = (app.downloadUrl || "").trim() || "#";
    const hasRealUrl = Boolean((app.downloadUrl || "").trim());

    card.innerHTML = `
      <div class="card-top">
        <div class="app-identity">
          <div class="app-icon">${getAppIconSvg(app.iconType)}</div>
          <div>
            <span class="app-category-tag">${app.badge[state.lang]}</span>
            <h3 class="app-name">${app.name}</h3>
          </div>
        </div>
        <span class="version-pill">${app.version}</span>
      </div>

      <p class="app-desc">${app.shortDesc[state.lang]}</p>

      <div class="meta-chips">
        <span class="meta-chip">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
          <span>${app.platform}</span>
        </span>
        <span class="meta-chip">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          <span>${app.fileSize}</span>
        </span>
      </div>

      <ul class="card-highlights">
        ${highlightsHtml}
        <li class="feature-count-note">
          <span>${app.featureCountLabel[state.lang]}</span>
        </li>
      </ul>

      <div class="card-actions">
        <a
          href="${safeUrl}"
          class="${downloadBtnClass} js-download-btn"
          ${hasRealUrl ? 'target="_blank" rel="noopener noreferrer" download' : ""}
        >
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span>${t.btn_download}</span>
        </a>

        <button type="button" class="btn btn-secondary js-details-btn">
          <span>${t.btn_details}</span>
        </button>
      </div>
    `;

    card.querySelector(".js-download-btn").addEventListener("click", (e) => handleDownloadClick(e, app));
    card.querySelector(".js-details-btn").addEventListener("click", () => openFeatureModal(app.id));
    card.querySelector(".feature-count-note").style.cursor = "pointer";
    card.querySelector(".feature-count-note").addEventListener("click", () => openFeatureModal(app.id));

    dom.softwareGrid.appendChild(card);
  });
}

/* ==========================================================================
   Feature Details Modal
   ========================================================================== */

function openFeatureModal(appId) {
  const app = SOFTWARE_CATALOG.find((item) => item.id === appId);
  if (!app) return;

  const t = UI_TEXT[state.lang];
  state.activeModalId = appId;

  dom.modalAppIcon.className = `modal-app-icon accent-${app.accent}`;
  dom.modalAppIcon.innerHTML = getAppIconSvg(app.iconType);
  dom.modalTitle.textContent = app.name;
  dom.modalVersion.textContent = app.version;
  dom.modalSubtitle.textContent = app.shortDesc[state.lang];

  const groupsHtml = app.featureGroups[state.lang]
    .map(
      (group) => `
        <div class="feature-group">
          <h3>${group.title}</h3>
          <ul>
            ${group.items
              .map(
                (feat) => `
                  <li>
                    <span class="feature-check" aria-hidden="true">✔</span>
                    <span>${feat}</span>
                  </li>
                `
              )
              .join("")}
          </ul>
        </div>
      `
    )
    .join("");

  const noteHtml = app.extraNote
    ? `<div class="modal-note">${app.extraNote[state.lang]}</div>`
    : "";
  const upgradeHintHtml = `<div class="modal-note">${t.modal_upgrade_hint}</div>`;

  dom.modalBody.innerHTML = groupsHtml + noteHtml + upgradeHintHtml;

  dom.modalSpecs.innerHTML = `
    <span class="meta-chip">${app.platform}</span>
    <span class="meta-chip">${app.fileSize}</span>
  `;

  const hasRealUrl = Boolean((app.downloadUrl || "").trim());
  dom.modalDownloadBtn.href = hasRealUrl ? app.downloadUrl.trim() : "#";
  dom.modalDownloadBtn.className = app.accent === "emerald" ? "btn btn-emerald" : "btn btn-primary";
  if (hasRealUrl) {
    dom.modalDownloadBtn.setAttribute("target", "_blank");
    dom.modalDownloadBtn.setAttribute("rel", "noopener noreferrer");
    dom.modalDownloadBtn.setAttribute("download", "");
  } else {
    dom.modalDownloadBtn.removeAttribute("target");
    dom.modalDownloadBtn.removeAttribute("rel");
    dom.modalDownloadBtn.removeAttribute("download");
  }

  dom.modalDownloadBtn.onclick = (e) => handleDownloadClick(e, app);
  dom.modalWhatsappBtn.href = buildWhatsappUrl(t.wa_app_msg(app.name));

  dom.featureModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
}

function closeFeatureModal() {
  state.activeModalId = null;
  dom.featureModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

/* ==========================================================================
   Event Listeners & Initialization
   ========================================================================== */

function initEvents() {
  dom.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value.trim();
    dom.clearSearchBtn.classList.toggle("hidden", state.query.length === 0);
    renderCards();
  });

  dom.clearSearchBtn.addEventListener("click", () => {
    dom.searchInput.value = "";
    state.query = "";
    dom.clearSearchBtn.classList.add("hidden");
    renderCards();
    dom.searchInput.focus();
  });

  dom.filterGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    dom.filterGroup.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
    renderCards();
  });

  dom.resetFiltersBtn.addEventListener("click", () => {
    state.filter = "all";
    state.query = "";
    dom.searchInput.value = "";
    dom.clearSearchBtn.classList.add("hidden");
    dom.filterGroup.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === "all");
    });
    renderCards();
  });

  dom.langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  dom.guideTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".guide-tab-btn");
    if (!btn) return;
    const mode = btn.dataset.guide;
    dom.guideTabs.querySelectorAll(".guide-tab-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    dom.guideInstallPanel.classList.toggle("hidden", mode !== "install");
    dom.guideUpgradePanel.classList.toggle("hidden", mode !== "upgrade");
  });

  dom.mobileMenuBtn.addEventListener("click", () => {
    const isOpen = dom.navLinks.classList.toggle("open");
    dom.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  dom.navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      dom.navLinks.classList.remove("open");
      dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  dom.modalCloseBtn.addEventListener("click", closeFeatureModal);
  dom.featureModal.addEventListener("click", (e) => {
    if (e.target === dom.featureModal) {
      closeFeatureModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.activeModalId) {
      closeFeatureModal();
    }
  });
}

applySiteConfig();
initEvents();
applyLanguage("si");
