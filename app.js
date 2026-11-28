const translations = {
  ar: {
    tagline:"منصة اللاعبين", welcome:"عالمك للألعاب يبدأ من هنا.", welcomeDesc:"مكان واحد يجمع الألعاب والأدوات وأخبار اللاعبين.",
    platformReady:"المنصة جاهزة", accountAccess:"الوصول إلى حسابك", helloAgain:"أهلاً بعودتك",
    authIntro:"سجّل الدخول أو أنشئ حساباً جديداً للمتابعة.", login:"تسجيل الدخول", signup:"إنشاء حساب",
    email:"البريد الإلكتروني", password:"كلمة المرور", authNote:"يتطلب تسجيل الحساب إعداد خدمة Supabase أولاً.",
    madeForPlayers:"صُنع للاعبين", menu:"القائمة", home:"الرئيسية", games:"الألعاب", news:"الأخبار",
    tools:"الأدوات", community:"المجتمع", logout:"تسجيل الخروج", playerAccount:"حساب لاعب", online:"متصل",
    heroTitle:"مرحباً بك في", heroText:"منصة تجمع عالم الألعاب والأدوات والمجتمع في مكان واحد.",
    exploreGames:"استكشف الألعاب", quickAccess:"وصول سريع", exploreHub:"اكتشف المنصة",
    gamesCard:"اكتشف ألعابك المفضلة", newsCard:"آخر أخبار وتحديثات الألعاب",
    toolsCard:"أدوات مفيدة لصناع المحتوى", communityCard:"مساحة للاعبين",
    prototypeTitle:"نسخة البداية", prototypeText:"هذه نسخة تأسيسية للواجهة. سيتم تفعيل الأخبار والمجتمع ولوحة الإدارة بعد ربط قاعدة البيانات.",
    discover:"اكتشف", gamesIntro:"تصفح روابط الألعاب واكتشف تجارب جديدة.", searchGames:"ابحث عن لعبة...",
    allGames:"كل الألعاب", newsIntro:"تابع المستجدات والتحديثات.", newsSoon:"الأخبار قريباً",
    newsEmpty:"ستظهر الأخبار هنا عند ربط لوحة الإدارة.", toolsIntro:"أدوات بسيطة تساعدك في صناعة المحتوى.",
    nameGenerator:"مولّد الأسماء", nameDesc:"اكتب اسماً واحصل على أشكال مزخرفة.", generate:"إنشاء",
    imageInfo:"معلومات الصورة", imageDesc:"اعرف أبعاد الصورة وحجمها.", chooseImage:"اختر صورة",
    communityIntro:"مكان يجمع اللاعبين باحترام.", communitySoon:"المجتمع قيد التجهيز",
    communityEmpty:"سيتم تفعيل المنشورات بعد إعداد قاعدة البيانات والإشراف.",
    footer:"صُنع بشغف للاعبين", authMissing:"إعداد تسجيل الدخول غير مكتمل. يلزم ربط Supabase أولاً.",
    authError:"تعذر إكمال العملية. تحقق من البريد وكلمة المرور وإعدادات المشروع.",
    signupCheck:"تحقق من بريدك الإلكتروني لتأكيد الحساب.", loginSuccess:"تم تسجيل الدخول.",
    copy:"نسخ", openGame:"فتح اللعبة", robloxDesc:"منصة ألعاب وتجارب من صنع المجتمع."
  },
  en: {
    tagline:"PLAYER PLATFORM", welcome:"Your gaming world starts here.", welcomeDesc:"One place for games, tools and player updates.",
    platformReady:"Platform ready", accountAccess:"ACCOUNT ACCESS", helloAgain:"Welcome back",
    authIntro:"Sign in or create an account to continue.", login:"Sign in", signup:"Create account",
    email:"Email address", password:"Password", authNote:"Account access requires Supabase setup first.",
    madeForPlayers:"Made for players", menu:"MENU", home:"Home", games:"Games", news:"News",
    tools:"Tools", community:"Community", logout:"Sign out", playerAccount:"Player account", online:"Online",
    heroTitle:"Welcome to", heroText:"A hub for games, creator tools and the player community.",
    exploreGames:"Explore games", quickAccess:"QUICK ACCESS", exploreHub:"Explore the hub",
    gamesCard:"Discover your favorite games", newsCard:"Gaming news and updates",
    toolsCard:"Useful tools for creators", communityCard:"A space for players",
    prototypeTitle:"Starter version", prototypeText:"This is the foundation of the interface. News, community and admin features will be enabled after database setup.",
    discover:"DISCOVER", gamesIntro:"Browse game links and discover new experiences.", searchGames:"Search games...",
    allGames:"All games", newsIntro:"Follow updates and announcements.", newsSoon:"News coming soon",
    newsEmpty:"News will appear here after the admin panel is connected.",
    toolsIntro:"Simple tools to help with content creation.", nameGenerator:"Name generator",
    nameDesc:"Enter a name and get stylized versions.", generate:"Generate",
    imageInfo:"Image information", imageDesc:"Check an image's dimensions and size.", chooseImage:"Choose image",
    communityIntro:"A respectful place for players.", communitySoon:"Community in development",
    communityEmpty:"Posts will be enabled after database and moderation setup.",
    footer:"Made with passion for players", authMissing:"Authentication is not configured. Connect Supabase first.",
    authError:"Could not complete the request. Check your email, password and project settings.",
    signupCheck:"Check your email to confirm your account.", loginSuccess:"Signed in successfully.",
    copy:"Copy", openGame:"Open game", robloxDesc:"A platform for community-made games and experiences."
  }
};

let language = "ar";
let authMode = "login";
let client = null;
const $ = (s) => document.querySelector(s);
const text = (key) => translations[language][key] || key;

function applyLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = text(el.dataset.i18n));
  document.querySelectorAll("[data-placeholder]").forEach(el => el.placeholder = text(el.dataset.placeholder));
  ["auth-lang","app-lang"].forEach(id => { if ($("#"+id)) $("#"+id).textContent = next === "ar" ? "EN" : "عربي"; });
  if ($("#auth-submit")) $("#auth-submit").textContent = text(authMode);
  const active = $(".nav-link.active")?.dataset.page || "home";
  if ($("#page-title")) $("#page-title").textContent = text(active);
}

function openPage(page) {
  document.querySelectorAll(".page").forEach(el => el.classList.remove("active"));
  $("#page-" + page)?.classList.add("active");
  document.querySelectorAll(".nav-link").forEach(el => el.classList.toggle("active", el.dataset.page === page));
  if ($("#page-title")) $("#page-title").textContent = text(page);
  $("#sidebar")?.classList.remove("open");
  window.scrollTo({top:0, behavior:"smooth"});
}
document.querySelectorAll(".nav-link").forEach(el => el.addEventListener("click", () => openPage(el.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(el => el.addEventListener("click", () => openPage(el.dataset.goto)));
$("#menu-toggle")?.addEventListener("click", () => $("#sidebar")?.classList.toggle("open"));

const games = [{name:"Roblox",descKey:"robloxDesc",url:"https://www.roblox.com/",type:"roblox",symbol:"R"}];
function renderGames() {
  const grid = $("#games-grid");
  if (!grid) return;
  const q = ($("#game-search")?.value || "").toLowerCase();
  const filter = $("#game-filter")?.value || "all";
  grid.innerHTML = "";
  games.filter(g => g.name.toLowerCase().includes(q) && (filter === "all" || g.type === filter)).forEach(g => {
    const card = document.createElement("article");
    card.className = "game-card";
    const cover = document.createElement("div"); cover.className = "game-cover"; cover.textContent = g.symbol;
    const body = document.createElement("div"); body.className = "game-body";
    const title = document.createElement("h3"); title.textContent = g.name;
    const desc = document.createElement("p"); desc.textContent = text(g.descKey);
    const link = document.createElement("a"); link.href = g.url; link.target = "_blank"; link.rel = "noopener"; link.textContent = text("openGame") + " ↗";
    body.append(title,desc,link); card.append(cover,body); grid.append(card);
  });
}
$("#game-search")?.addEventListener("input", renderGames);
$("#game-filter")?.addEventListener("change", renderGames);

$("#generate-name")?.addEventListener("click", () => {
  const value = $("#name-input").value.trim() || "GHAZWAN";
  const options = [`『${value}』`,`亗 ${value} 亗`,`乂 ${value} 乂`,`★ ${value} ★`,`ＧＨ・${value}`];
  const results = $("#name-results"); results.innerHTML = "";
  options.forEach(name => {
    const b = document.createElement("button"); b.className = "result-chip"; b.textContent = name;
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(name); b.textContent = "✓ " + name; }
      catch { b.textContent = name; }
    });
    results.append(b);
  });
});

$("#image-input")?.addEventListener("change", event => {
  const file = event.target.files?.[0]; if (!file) return;
  const img = new Image();
  img.onload = () => {
    $("#image-result").textContent = `${img.width} × ${img.height}px  •  ${(file.size/1024).toFixed(1)} KB`;
    URL.revokeObjectURL(img.src);
  };
  img.src = URL.createObjectURL(file);
});

applyLanguage("ar");
renderGames();
