const $ = (id) => document.getElementById(id);
const formatPrice = (number) => number.toLocaleString("vi-VN") + " ₫";
const findCar = (id) => PRODUCTS.find((p) => p.id === Number(id));

// Người dùng bật "giảm chuyển động" trong máy thì trang sẽ bớt hiệu ứng
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");

// Bỏ dấu để gõ "huracan" vẫn tìm ra "Huracán"
const removeAccents = (text) =>
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

// Ảnh xe đơn giản, dùng cho hình nhỏ
const carImg = (car, color = car.colors[0]) => `<img src="${color.photo}" alt="" draggable="false">`;

// Ảnh xe kèm bóng đổ và đèn pha, dùng cho hình lớn
const carStage = (car, color = car.colors[0]) =>
  `<span class="car">${carImg(car, color)}${
    color === car.colors[0] ? car.lights.map(([x, y]) => `<i class="lamp" style="left:${x}%;top:${y}%"></i>`).join("") : ""
  }</span>`;

// Khi ảnh tải xong thì báo tỷ lệ ngang/dọc cho CSS, để xe nào cũng vừa khung
document.addEventListener(
  "load",
  ({ target }) => {
    if (target.parentElement?.classList.contains("car")) {
      target.parentElement.style.setProperty("--ratio", target.naturalWidth / target.naturalHeight);
    }
  },
  true
);

// ---------- SÂN KHẤU LÁI XE ----------
const hero = $("hero");
let heroCar = PRODUCTS[0];
let speed = 0;      // km/h đang chạy
let distance = 0;   // quãng đường, dùng để cuộn cảnh
let offset = 0;     // xe lệch khỏi giữa màn hình (theo % chiều rộng)
let gasOn = false;
let lastTime = 0;
let running = false;

function chooseHero(car) {
  heroCar = car;
  hero.style.setProperty("--stage", car.stage);
  $("heroName").textContent = car.name;
  $("heroPrice").textContent = formatPrice(car.price);
  $("heroCar").innerHTML = carStage(car);
  document.querySelectorAll("#shelf button").forEach((b) =>
    b.setAttribute("aria-pressed", Number(b.dataset.id) === car.id)
  );
  // Xe mới phóng vào từ bên phải rồi phanh lại ở giữa
  offset = lessMotion.matches ? 0 : 100;
  speed = lessMotion.matches ? 0 : 150;
  startEngine();
}

function startEngine() {
  if (running) return;
  running = true;
  lastTime = performance.now();
  requestAnimationFrame(drive);
}

function drive(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  speed += gasOn ? (260 - speed) * dt * 0.9 : -speed * dt * 1.5;
  if (!gasOn && speed < 0.6) speed = 0;
  offset += (0 - offset) * dt * 3.2;
  if (Math.abs(offset) < 0.05) offset = 0;
  if (!lessMotion.matches) distance += speed * dt * 6;

  hero.style.setProperty("--move", distance.toFixed(1));
  hero.style.setProperty("--fast", Math.max(0, (speed - 70) / 190).toFixed(3));
  hero.style.setProperty("--offset", offset.toFixed(2));
  hero.style.setProperty("--bob", (lessMotion.matches ? 0 : Math.sin(now / 45) * Math.min(speed / 200, 1) * 0.9).toFixed(2));
  $("heroCar").classList.toggle("lights-on", speed > 20);
  $("speed").textContent = Math.round(speed);

  // Xe đứng yên thì dừng tính toán cho nhẹ máy
  running = gasOn || speed > 0 || offset !== 0;
  if (running) requestAnimationFrame(drive);
}

function setGas(on) {
  gasOn = on;
  $("gas").classList.toggle("on", on);
  if (on) startEngine();
}
$("gas").addEventListener("pointerdown", (event) => event.button === 0 && setGas(true));
$("gas").addEventListener("contextmenu", (event) => event.preventDefault());
$("gas").addEventListener("keydown", (event) => {
  if (event.key === " " || event.key === "Enter") {
    event.preventDefault();
    setGas(true);
  }
});
$("gas").addEventListener("keyup", () => setGas(false));
["pointerup", "pointercancel", "blur"].forEach((name) => window.addEventListener(name, () => setGas(false)));
$("gas").addEventListener("blur", () => setGas(false));

$("shelf").innerHTML = PRODUCTS.map(
  (p) => `<button type="button" data-id="${p.id}" aria-label="${p.name}">${carImg(p)}</button>`
).join("");
$("shelf").addEventListener("click", (event) => {
  const button = event.target.closest("[data-id]");
  if (button) chooseHero(findCar(button.dataset.id));
});
$("heroOpen").addEventListener("click", () => openViewer(heroCar));

// ---------- BỘ SƯU TẬP ----------
let currentType = "Tất cả";

function showFilters() {
  const types = ["Tất cả", ...new Set(PRODUCTS.map((p) => p.type))];
  $("filters").innerHTML = types
    .map((t) => `<button type="button" data-type="${t}" aria-pressed="${t === currentType}">${t}</button>`)
    .join("");
}

function showProducts() {
  const keyword = removeAccents($("search").value.trim());
  const list = PRODUCTS.filter(
    (p) =>
      (currentType === "Tất cả" || p.type === currentType) &&
      removeAccents(p.name + " " + p.type + " " + p.desc).includes(keyword)
  );
  $("grid").innerHTML = list
    .map(
      (p) => `<article class="product">
        <button class="picture" type="button" data-open="${p.id}" style="--stage:${p.stage}" aria-label="Xem hình ảnh ${p.name}">
          <span class="hint">Xem hình ảnh</span>${carStage(p)}
        </button>
        <div class="product-row"><h3>${p.name}</h3><p class="price">${formatPrice(p.price)}</p></div>
        <p class="desc">${p.desc}</p>
        <button class="button" type="button" data-add="${p.id}" aria-label="Thêm ${p.name} vào giỏ">Thêm vào giỏ</button>
      </article>`
    )
    .join("");
  $("noResult").hidden = list.length > 0;
}

$("filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-type]");
  if (!button) return;
  currentType = button.dataset.type;
  document.querySelectorAll("#filters button").forEach((b) => b.setAttribute("aria-pressed", b === button));
  showProducts();
});
$("search").addEventListener("input", showProducts);

$("grid").addEventListener("click", (event) => {
  const open = event.target.closest("[data-open]");
  if (open) return openViewer(findCar(open.dataset.open));
  const add = event.target.closest("[data-add]");
  if (!add) return;
  addToCart(add, add.dataset.add + "-0");
  flyToCart(add.closest(".product").querySelector(".picture img"));
});

// Thẻ xe nghiêng theo chuột
$("grid").addEventListener("pointermove", (event) => {
  const card = event.target.closest(".picture");
  if (!card || event.pointerType !== "mouse" || lessMotion.matches) return;
  const box = card.parentElement.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / card.offsetHeight - 0.5;
  card.style.setProperty("--ry", x * 12 + "deg");
  card.style.setProperty("--rx", y * -10 + "deg");
});
$("grid").addEventListener("pointerout", (event) => {
  const card = event.target.closest(".picture");
  if (!card || card.contains(event.relatedTarget)) return;
  card.style.removeProperty("--rx");
  card.style.removeProperty("--ry");
});

// Xe chạy từ thẻ sản phẩm vào nút giỏ hàng
function flyToCart(image) {
  if (lessMotion.matches) return;
  const from = image.getBoundingClientRect();
  const to = $("openCart").getBoundingClientRect();
  const car = document.createElement("div");
  car.className = "flying";
  car.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px`;
  car.append(image.cloneNode(true));
  document.body.append(car);
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  car.animate(
    [
      { transform: "none" },
      { transform: `translate(${dx * 0.35}px, ${dy * 0.15 - 30}px) scale(.8) rotate(-10deg)`, offset: 0.35 },
      { transform: `translate(${dx}px, ${dy}px) scale(.08) rotate(-4deg)` }
    ],
    { duration: 850, easing: "cubic-bezier(.5, 0, .4, 1)" }
  ).onfinish = () => {
    car.remove();
    $("openCart").classList.remove("bump");
    void $("openCart").offsetWidth;
    $("openCart").classList.add("bump");
  };
}

// ---------- XEM HÌNH ẢNH ----------
let viewerCar = PRODUCTS[0];
let viewerColor = 0;
let viewerPhoto = 0;
let pictures = [];

function openViewer(car) {
  viewerCar = car;
  viewerColor = 0;
  viewerPhoto = 0;
  showViewer();
  if (!$("viewer").open) $("viewer").showModal();
}

function showViewer() {
  const car = viewerCar;
  const color = car.colors[viewerColor];
  pictures = [
    { name: color.name, html: `<span class="studio" style="--stage:${car.stage}">${carStage(car, color)}</span>`, small: `<span class="studio" style="--stage:${car.stage}">${carImg(car, color)}</span>` },
    ...car.photos.map((p) => ({ name: p.name, html: `<img src="${p.src}" alt="${car.name}, ${p.name.toLowerCase()}">`, small: `<img src="${p.src}" alt="">` }))
  ];
  $("thumbs").hidden = pictures.length < 2;
  $("viewerName").textContent = car.name;
  $("viewerDesc").textContent = car.desc;
  $("viewerMaker").textContent = car.maker;
  $("viewerLength").textContent = car.length;
  $("viewerColor").textContent = color.name;
  $("viewerPrice").textContent = formatPrice(car.price);
  $("colors").innerHTML = car.colors
    .map((c, i) => `<button type="button" data-color="${i}" style="--c:${c.hex}" aria-label="${c.name}" aria-pressed="${i === viewerColor}"></button>`)
    .join("");
  $("thumbs").innerHTML = pictures
    .map((p, i) => `<button type="button" data-photo="${i}">${p.small}${p.name}</button>`)
    .join("");
  showPhoto(viewerPhoto);
}

function showPhoto(index) {
  viewerPhoto = (index + pictures.length) % pictures.length;
  $("photo").classList.remove("zoomed");
  $("photo").innerHTML = pictures[viewerPhoto].html;
  document.querySelectorAll("#thumbs button").forEach((b, i) => b.setAttribute("aria-pressed", i === viewerPhoto));
}

function moveCar(step) {
  const next = PRODUCTS.indexOf(viewerCar) + step;
  openViewer(PRODUCTS[(next + PRODUCTS.length) % PRODUCTS.length]);
}

$("thumbs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-photo]");
  if (button) showPhoto(Number(button.dataset.photo));
});
$("colors").addEventListener("click", (event) => {
  const button = event.target.closest("[data-color]");
  if (!button) return;
  viewerColor = Number(button.dataset.color);
  viewerPhoto = 0;
  showViewer();
  $("colors").children[viewerColor].focus();
});
$("photo").addEventListener("click", () => $("photo").classList.toggle("zoomed"));
$("photo").addEventListener("pointermove", (event) => {
  const box = $("photo").getBoundingClientRect();
  $("photo").style.setProperty("--zx", ((event.clientX - box.left) / box.width) * 100 + "%");
  $("photo").style.setProperty("--zy", ((event.clientY - box.top) / box.height) * 100 + "%");
});
$("viewer").addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") showPhoto(viewerPhoto + 1);
  if (event.key === "ArrowLeft") showPhoto(viewerPhoto - 1);
});
$("viewerAdd").addEventListener("click", (event) => addToCart(event.currentTarget, `${viewerCar.id}-${viewerColor}`));
$("prevCar").addEventListener("click", () => moveCar(-1));
$("nextCar").addEventListener("click", () => moveCar(1));
$("closeViewer").addEventListener("click", () => $("viewer").close());
$("viewer").addEventListener("click", (event) => event.target === $("viewer") && $("viewer").close());

// ---------- GIỎ HÀNG ----------
// Giỏ có dạng { "mã xe-số thứ tự màu": số lượng }, lưu trong trình duyệt nên tải lại trang vẫn còn.
const CART_KEY = "gio-hang-sieu-xe-2";
let cart = loadCart();

function parseKey(key) {
  const [id, colorIndex] = key.split("-");
  const car = findCar(id);
  return { car, color: car && car.colors[colorIndex] };
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY)) || {};
    return Object.fromEntries(Object.entries(saved).filter(([key, n]) => n > 0 && parseKey(key).color));
  } catch {
    return {};
  }
}

function addToCart(button, key) {
  changeQuantity(key, 1);
  button.textContent = "Đã thêm";
  clearTimeout(button.timer);
  button.timer = setTimeout(() => (button.textContent = "Thêm vào giỏ"), 1200);
}

function changeQuantity(key, amount) {
  cart[key] = (cart[key] || 0) + amount;
  if (cart[key] <= 0) delete cart[key];
  $("message").hidden = true;
  updateCart();
}

function updateCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    // Trình duyệt chặn lưu trữ: giỏ vẫn dùng được cho tới khi tải lại trang
  }
  const items = Object.entries(cart).map(([key, quantity]) => ({ key, quantity, ...parseKey(key) }));
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + i.quantity * i.car.price, 0);

  $("cartCount").textContent = count;
  $("total").textContent = formatPrice(total);
  $("orderForm").hidden = count === 0;
  $("cartItems").innerHTML = items.length
    ? items
        .map(
          ({ key, quantity, car, color }) => `<div class="cart-item">
            ${carImg(car, color)}
            <div>
              <div class="cart-line"><strong>${car.name}</strong><span>${formatPrice(car.price * quantity)}</span></div>
              <p class="cart-color">Màu ${color.name.toLowerCase()}</p>
              <div class="quantity">
                <button type="button" data-key="${key}" data-change="-1" aria-label="Bớt một ${car.name}">−</button>
                <span>${quantity}</span>
                <button type="button" data-key="${key}" data-change="1" aria-label="Thêm một ${car.name}">+</button>
              </div>
            </div>
          </div>`
        )
        .join("")
    : `<p class="empty">Giỏ hàng đang trống.</p>`;
}

$("cartItems").addEventListener("click", (event) => {
  const button = event.target.closest("[data-change]");
  if (!button) return;
  const { key, change } = button.dataset;
  changeQuantity(key, Number(change));
  // Danh sách vừa được vẽ lại nên đưa con trỏ bàn phím về đúng nút cũ
  const same = document.querySelector(`#cartItems [data-key="${key}"][data-change="${change}"]`);
  (same || $("closeCart")).focus();
});
$("openCart").addEventListener("click", () => {
  $("message").hidden = true;
  $("cart").showModal();
});
$("closeCart").addEventListener("click", () => $("cart").close());
$("cart").addEventListener("click", (event) => {
  // Bấm ra vùng tối bên ngoài thì đóng giỏ
  if (event.target === $("cart") && event.clientX < $("cart").getBoundingClientRect().left) $("cart").close();
});

// ---------- ĐẶT HÀNG ----------
// Đây là bản chạy thử: muốn nhận đơn thật thì gửi "form" và "cart" tới máy chủ của bạn tại đây.
$("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.target);
  cart = {};
  updateCart();
  event.target.reset();
  $("message").textContent = `Cảm ơn ${form.get("name")}! Đặt hàng thử thành công (đơn chưa được gửi đi).`;
  $("message").hidden = false;
  $("closeCart").focus();
});

// ---------- KHỞI ĐỘNG ----------
showFilters();
showProducts();
updateCart();
chooseHero(heroCar);
