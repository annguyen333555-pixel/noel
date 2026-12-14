// Sửa lời nhắn và tên ảnh ở đây
const kyNiem = [
  { anh: "images/anh1.jpg", loi: "Lần đầu mình đi chơi" },
  { anh: "images/anh2.jpg", loi: "Hôm em cười tươi nhất" },
  { anh: "images/anh3.jpg", loi: "Chuyến đi đáng nhớ" },
];
const laThu = "Gửi em,\nCảm ơn em đã ở bên anh suốt thời gian qua.\nChúc em một mùa Noel ấm áp.\nYêu em!";

const $ = (id) => document.getElementById(id);
const daXem = new Set();

function tha(kyTu, soLuong = 1) {
  for (let i = 0; i < soLuong; i++) {
    const h = document.createElement("span");
    h.className = "hat";
    h.textContent = kyTu;
    h.style.left = Math.random() * 98 + "vw";
    h.style.fontSize = 10 + Math.random() * 18 + "px";
    h.style.animationDuration = 4 + Math.random() * 5 + "s";
    h.onanimationend = () => h.remove();
    document.body.appendChild(h);
  }
}
setInterval(() => tha("❄"), 250);

$("hop").onclick = () => {
  $("hop").classList.add("mo");
  $("nhac").play().catch(() => {}); // chưa có nhạc thì bỏ qua
  setTimeout(() => { $("man1").hidden = true; $("man2").hidden = false; }, 800);
};

$("anh").onload = () => { $("anh").hidden = false; $("choAnh").hidden = true; };
$("anh").onerror = () => { $("anh").hidden = true; $("choAnh").hidden = false; };

document.querySelectorAll(".chau").forEach((chau, i) => {
  chau.onclick = () => {
    $("anh").hidden = true;
    $("choAnh").hidden = false;
    $("anh").src = kyNiem[i].anh;
    $("loi").textContent = kyNiem[i].loi;
    $("khung").showModal();
    chau.classList.add("da");
    daXem.add(i);
    if (daXem.size === kyNiem.length) {
      $("sao").disabled = false;
      $("goiY").textContent = "Ngôi sao sáng rồi, chạm vào đi";
    }
  };
});

$("sao").onclick = () => {
  $("man2").hidden = true;
  $("man3").hidden = false;
  let i = 0;
  const go = setInterval(() => {
    $("thu").textContent = laThu.slice(0, ++i);
    if (i >= laThu.length) clearInterval(go);
  }, 50);
};

function chay() {
  const x = Math.random() * 160 - 80;
  const y = Math.random() * 120 - 60;
  $("khong").style.translate = x + "px " + y + "px";
}
$("khong").onpointerenter = chay;
$("khong").onclick = chay;

$("co").onclick = () => {
  document.querySelector("h2").textContent = "Hẹn em 19:00 tối 24/12 nha!";
  $("khong").hidden = true;
  tha("🎉", 40);
  tha("❤️", 40);
};
