/* ===== داده‌ها: مسیر عکس‌ها را اینجا اضافه یا ویرایش کنید ===== */
// نمونه‌کارها؛ هر چند تا خواستید اضافه کنید (هر صفحه ۵ تا نمایش داده می‌شود)
const fa = (n) => n.toLocaleString("fa-IR");
/* هر نمونه‌کار: مسیر عکس + متن توضیحی (alt) که برای سئو و دسترس‌پذیری مهم است */
const works = [
  {
    src: "images/work-1.jpg",
    alt: "قاب عمق دار تجهیزات عروس",
    title: "قاب باکسی تجهیزات عقد و عروسی",
    desc: "قاب ۵سانت سفید قاشقی، باکس Mdf، پس زمینه جنس پارچه‌ای رنک شتری",
  },
  {
    src: "images/work-2.jpg",
    alt: "راهروی منزل با قاب‌ها و آینه‌های دکوراتیو",
    title: "دکوراسیون راهرو",
    desc: "ترکیب قاب و آینه برای راهرو، با هماهنگی رنگ و اندازه.",
  },
  {
    src: "images/work-3.jpg",
    alt: "دیوار پر از قاب‌های نقاشی طلایی در اندازه‌های مختلف",
    title: "دیوار قاب‌ها",
    desc: "چیدمان چند قاب نقاشی در اندازه‌های مختلف روی یک دیوار.",
  },
  {
    src: "images/work-4.jpg",
    alt: "آینه دفرمه با نور پشت آینه کنار گلدان",
    title: "آینه دفرمه",
    desc: "آینه با طرح ارگانیک و نور بکلایت، ساخت سفارشی.",
  },
  {
    src: "images/work-5.jpg",
    alt: "آینه چراغ‌دار گریم روی میز آرایش",
    title: "آینه چراغ‌دار گریم",
    desc: "آینه با لامپ‌های دور قاب، مناسب میز آرایش.",
  },
  ...Array.from({ length: 10 }, (_, i) => ({
    src: `images/work-${i + 6}.jpg`,
    alt: `نمونه کار قاب و آینه سفارشی قربانی کاشان، شماره ${fa(i + 6)}`,
    title: `نمونه کار شماره ${fa(i + 6)}`,
    desc: "توضیحات این نمونه‌کار را اینجا بنویسید.",
  })),
];
const PER_PAGE = 5;

// نمونه قاب‌ها بر اساس ضخامت
/* ساخت سریع نمونه‌ها: عکس‌ها images/<prefix>-1.jpg و ... هستند؛ برای هر عکس یک توضیح بنویسید */
const frameItems = (prefix, label, descs) =>
  descs.map((d, i) => ({
    src: `images/${prefix}-${i + 1}.jpg`,
    alt: `${label}، نمونه ${fa(i + 1)}`,
    title: `${label} – نمونه ${fa(i + 1)}`,
    desc: d,
    ar: "1/1", // نسبت عکس‌های این بخش (مربع)؛ برای افقی '16/9' بگذارید
  }));

const frameGroups = [
  {
    key: "2",
    label: "قاب‌های دو سانتی",
    badge: "۲ سانت",
    items: frameItems("frame-2cm", "قاب دو سانتی", [
      "کل نمونه‌های قاب های ۲سانتی",
      "نمونه قاب‌های ۲سانتی کارشده در آینه",
      "نمونه قاب‌های ۲سانتی اندازه A4 - نمایش دوخت باکیفیت بدون درز",
      "نمونه قاب ۲سانتی کار شده برای بشقاب میناکاری شده - پس زمینه مخمل سیاه و فیبر MDF",
    ]),
  },
  {
    key: "3",
    label: "قاب‌های سه سانتی",
    badge: "۳ سانت",
    items: frameItems("frame-3cm", "قاب سه سانتی", [
      "کل نمونه‌های قاب های ۳سانتی",
      "نمونه قاب‌های ۳سانتی اندازه A4 - نمایش دوخت باکیفیت بدون درز",
      "نمونه قاب ۳سانتی کار شده برای بشقاب میناکاری شده - پس زمینه مخمل سیاه و فیبر MDF",
      "نمونه ۳سانتی کارشده با نقاشی سیاه‌قلم چهره",
    ]),
  },
  {
    key: "45",
    label: "قاب‌های چهار و پنج سانتی",
    badge: "۴ و ۵ سانت",
    items: frameItems("frame-45cm", "قاب چهار و پنج سانتی", [
      "قسمت اول نمونه‌های قاب های ۴و۵سانتی",
      "قسمت دوم نمونه‌های قاب های ۴و۵سانتی",
      "قسمت سوم نمونه‌های قاب های ۴و۵سانتی",
      "نمونه قاب ۴و۵سانتی کارشده با آینه - مستطیل و سرگرد",
    ]),
  },
  {
    key: "wide",
    label: "قاب‌های پهن‌تر",
    badge: "پهن",
    items: frameItems("frame-wide", "قاب پهن", [
      "قسمتی از نمونه‌های قاب های پهنتر",
      "قسمت بعدی از نمونه‌های قاب های پهنتر",
      "نمونه قاب دوبل(ترکیب یک‌قاب پهن با یک قاب ۳سانتی) کارشده با فرش ترک‌بافت تبریز",
      "یک نمونه دیگر مانند قبل - قاب دوبل کارشده با فرش ترک‌بافت تبریز",
    ]),
  },
];

/* ===== صفحه‌بندی گالری ===== */
const worksEl = document.getElementById("works"),
  pagerEl = document.getElementById("pager");
const totalPages = Math.ceil(works.length / PER_PAGE);
let page = 1;
function renderWorks(scroll) {
  worksEl.innerHTML = "";
  works.slice((page - 1) * PER_PAGE, page * PER_PAGE).forEach((w, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<figure><button type="button" class="work-btn" data-i="${(page - 1) * PER_PAGE + i}" aria-label="مشاهده بزرگ‌تر: ${w.title}"><span class="pic"><img src="${w.src}" alt="${w.alt}" width="800" height="450" loading="lazy" decoding="async"></span></button></figure>`;
    worksEl.appendChild(li);
  });
  worksEl.scrollLeft = 0;
  pagerEl.innerHTML = "";
  const btn = (txt, p, opts = {}) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = txt;
    if (opts.disabled) b.disabled = true;
    if (opts.current) {
      b.setAttribute("aria-current", "page");
      b.setAttribute("aria-label", "صفحه " + txt);
    }
    b.onclick = () => {
      page = p;
      renderWorks(true);
    };
    pagerEl.appendChild(b);
  };
  btn("‹ قبلی", page - 1, { disabled: page === 1 });
  for (let i = 1; i <= totalPages; i++) btn(fa(i), i, { current: i === page });
  btn("بعدی ›", page + 1, { disabled: page === totalPages });
  if (totalPages < 2) pagerEl.style.display = "none";
  if (scroll)
    document
      .getElementById("gallery")
      .scrollIntoView({ behavior: "smooth", block: "start" });
}
renderWorks(false);
/* ===== مودال مشترک (نمونه‌کارها + نمونه قاب‌ها) ===== */
const modal = document.getElementById("workModal"),
  mImg = document.getElementById("modalImg"),
  mTitle = document.getElementById("modalTitle"),
  mDesc = document.getElementById("modalDesc"),
  mCount = document.getElementById("modalCount");
let list = works,
  cur = 0; // list = فهرستی که الان در مودال باز است
function openItem(i, l) {
  if (l) list = l;
  cur = (i + list.length) % list.length;
  const w = list[cur];
  mImg.style.visibility = "";
  mImg.parentElement.style.setProperty("--ar", w.ar || "16/9");
  mImg.src = w.src;
  mImg.alt = w.alt;
  mTitle.textContent = w.title;
  mDesc.textContent = w.desc;
  mCount.textContent = `${fa(cur + 1)} از ${fa(list.length)}`;
  if (!modal.open) modal.showModal();
}
worksEl.addEventListener("click", (e) => {
  const b = e.target.closest(".work-btn");
  if (b) openItem(+b.dataset.i, works);
});
modal.querySelector(".modal-close").onclick = () => modal.close();
modal.querySelector(".m-prev").onclick = () => openItem(cur - 1);
modal.querySelector(".m-next").onclick = () => openItem(cur + 1);
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});
modal.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") openItem(cur - 1);
  if (e.key === "ArrowLeft") openItem(cur + 1);
});

/* ===== تب‌های نمونه قاب‌ها ===== */
const tabsEl = document.getElementById("frameTabs"),
  gridEl = document.getElementById("frameGrid");
let activeFrames = [];
function showFrames(key) {
  const g = frameGroups.find((x) => x.key === key);
  activeFrames = g.items;
  [...tabsEl.children].forEach((b) =>
    b.setAttribute("aria-selected", b.dataset.key === key),
  );
  gridEl.innerHTML = "";
  g.items.forEach((w, i) => {
    const f = document.createElement("figure");
    f.className = "fs-item";
    f.innerHTML = `<span class="badge">${g.badge}</span>
      <button type="button" class="work-btn" data-i="${i}" aria-label="مشاهده بزرگ‌تر: ${w.title}">
        <span class="pic"><img src="${w.src}" alt="${w.alt}" width="600" height="600" loading="lazy" decoding="async"></span>
      </button>
      <figcaption>نمونه ${fa(i + 1)}</figcaption>`;
    gridEl.appendChild(f);
  });
}
gridEl.addEventListener("click", (e) => {
  const b = e.target.closest(".work-btn");
  if (b) openItem(+b.dataset.i, activeFrames);
});
frameGroups.forEach((g) => {
  const b = document.createElement("button");
  b.type = "button";
  b.role = "tab";
  b.textContent = g.label;
  b.dataset.key = g.key;
  b.onclick = () => showFrames(g.key);
  tabsEl.appendChild(b);
});
showFrames(frameGroups[0].key);

/* ===== منوی موبایل ===== */
const burger = document.querySelector(".burger"),
  nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  burger.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    document.body.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", false);
  }
});
