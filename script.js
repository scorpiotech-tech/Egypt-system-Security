const phone = "201008282160"; // رقم الواتساب

// [الصورة, الاسم, التصنيف] - ضيف أو عدّل المنتجات من هنا
const products = [
  ["dome", "كاميرات داخلية (دوم)", "in"],
  ["bullet", "كاميرات خارجية (بلت)", "out"],
  ["turret", "كاميرات توربت (داخلي / خارجي)", "in out"],
  ["ptz", "كاميرات PTZ متحركة 360°", "out"],
  ["fisheye", "كاميرات فيش آي 360°", "in"],
  ["wifi", "كاميرات لاسلكية (Wi-Fi)", "in out"],
  ["solar", "كاميرات شمسية تعمل 24 ساعة", "out"],
  ["box", "كاميرات صندوقية (Box)", "out"],
  ["ip67", "كاميرات مقاومة للماء (IP67)", "out"],
  ["mini", "كاميرات مخفية (ميني)", "in"],
  ["dvr", "أجهزة التسجيل DVR / NVR", "system"],
  ["intercom", "إنتركوم (بابي)", "system"]
];

const wa = text => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
const grid = document.getElementById("grid");

function show(filter) {
  grid.innerHTML = products
    .filter(p => filter === "all" || p[2].split(" ").includes(filter))
    .map(([img, name]) => `
      <article class="card">
        <img src="images/${img}.jpg" alt="${name}">
        <h3>${name}</h3>
        <a href="${wa("السلام عليكم، عايز أعرف سعر " + name)}" target="_blank">اسأل عن السعر</a>
      </article>`)
    .join("");
}

document.querySelectorAll(".filters button").forEach(btn => {
  btn.onclick = () => {
    document.querySelector(".filters .active").classList.remove("active");
    btn.classList.add("active");
    show(btn.dataset.filter);
  };
});

document.getElementById("form").onsubmit = e => {
  e.preventDefault();
  const value = id => document.getElementById(id).value;
  window.open(wa(`الاسم: ${value("name")}\nالخدمة: ${value("service")}\n${value("msg")}`), "_blank");
};

show("all");
