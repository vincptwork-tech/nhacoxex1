// DANH SÁCH XE – sửa tên, giá, mô tả ở đây.
// Giá là giá Shopee tham khảo trong bảng "50 mô hình ô tô bán chạy", hãy đổi thành giá bán của bạn.
// Ảnh lấy từ các link 1688 trong bảng, nằm trong thư mục anh/xe.
//
// price  : giá tiền (đồng), không viết dấu chấm
// stage  : màu nền phía sau xe (nên dùng màu sáng)
// lights : vị trí đèn pha trên ảnh, tính theo % từ trái và từ trên xuống
// colors : các màu khách được chọn, mỗi màu có một ảnh đã tách nền. Màu đầu tiên là mặc định
// photos : ảnh chi tiết hiện thêm khi bấm vào xe

const LAMBO = "Lamborghini";
const SIEUXE = "Siêu xe khác";
const THETHAO = "Xe thể thao";

const PRODUCTS = [
  {
    id: 1, name: "Lamborghini Aventador SVJ 63", type: LAMBO, maker: "Chezhi / Jianyuan", price: 349000, length: "20,5 cm",
    desc: "Có đèn và âm thanh, cửa cắt kéo, tháo được mui.", stage: "#b9cff8", lights: [[5, 61], [38, 78]],
    colors: [
      { name: "Xanh lá", hex: "#4f9a3c", photo: "anh/xe/svj-xanh-la.webp" },
      { name: "Xám", hex: "#8e999f", photo: "anh/xe/svj-xam.webp" }
    ],
    photos: [{ name: "Đèn sáng", src: "anh/xe/svj-den-sang.jpg" }, { name: "Mở cửa", src: "anh/xe/svj-mo-cua.jpg" }]
  },
  {
    id: 2, name: "Bugatti Chiron", type: SIEUXE, maker: "Chezhi / Jianyuan", price: 325000, length: "20,5 cm",
    desc: "Có đèn và âm thanh, mở được cửa, có giảm xóc.", stage: "#ffc7b0", lights: [[25, 74]],
    colors: [
      { name: "Xanh dương", hex: "#1e8fe8", photo: "anh/xe/chiron-xanh.webp" },
      { name: "Đen", hex: "#26282b", photo: "anh/xe/chiron-den.webp" },
      { name: "Đỏ", hex: "#a5121c", photo: "anh/xe/chiron-do.webp" },
      { name: "Vàng", hex: "#f7cf0a", photo: "anh/xe/chiron-vang.webp" }
    ],
    photos: [{ name: "Trên đường", src: "anh/xe/chiron-tren-duong.jpg" }, { name: "Mâm xe", src: "anh/xe/chiron-mam.jpg" }]
  },
  {
    id: 3, name: "Lykan HyperSport", type: SIEUXE, maker: "Chezhi", price: 383000, length: "20,5 cm",
    desc: "Mở được cửa, ca-pô và cốp. Có đèn, âm thanh, chạy đà.", stage: "#a9c4f5", lights: [[24, 71]],
    colors: [
      { name: "Đen", hex: "#26282b", photo: "anh/xe/lykan-den.webp" },
      { name: "Trắng", hex: "#f1f2f3", photo: "anh/xe/lykan-trang.webp" },
      { name: "Đỏ", hex: "#d8121f", photo: "anh/xe/lykan-do.webp" }
    ],
    photos: [{ name: "Mở hết cửa", src: "anh/xe/lykan-mo-het.jpg" }, { name: "Bên hông", src: "anh/xe/lykan-ngang.jpg" }]
  },
  {
    id: 4, name: "Lamborghini Revuelto", type: LAMBO, maker: "CCA", price: 430000, length: "20,5 cm",
    desc: "Có đèn và âm thanh, mở được cửa và nắp máy sau.", stage: "#c9daf9", lights: [[33, 62], [5, 65]],
    colors: [
      { name: "Cam", hex: "#f0651a", photo: "anh/xe/revuelto-cam.webp" },
      { name: "Xanh lá", hex: "#58b51c", photo: "anh/xe/revuelto-xanh-la.webp" },
      { name: "Bạc", hex: "#b4b6b8", photo: "anh/xe/revuelto-bac.webp" },
      { name: "Tím", hex: "#6f2fa3", photo: "anh/xe/revuelto-tim.webp" }
    ],
    photos: [{ name: "Đèn sáng", src: "anh/xe/revuelto-dau-xe.jpg" }, { name: "Mở cửa", src: "anh/xe/revuelto-mo-cua.jpg" }, { name: "Đuôi xe", src: "anh/xe/revuelto-duoi-xe.jpg" }]
  },
  {
    id: 5, name: "Yangwang U9", type: SIEUXE, maker: "Chezhi", price: 500000, length: "20,3 cm",
    desc: "Có đèn và âm thanh, mở được cửa, có giảm xóc.", stage: "#ffe6b8", lights: [[22, 75]],
    colors: [
      { name: "Tím nhạt", hex: "#a58fbd", photo: "anh/xe/u9-tim.webp" },
      { name: "Bạc", hex: "#b4b6b8", photo: "anh/xe/u9-bac.webp" },
      { name: "Đỏ", hex: "#b01327", photo: "anh/xe/u9-do.webp" }
    ],
    photos: [{ name: "Phía trước", src: "anh/xe/u9-truoc.jpg" }, { name: "Phía sau", src: "anh/xe/u9-sau.jpg" }, { name: "Đèn sáng", src: "anh/xe/u9-den-sang.jpg" }]
  },
  {
    id: 6, name: "Ferrari LaFerrari", type: SIEUXE, maker: "Bburago", price: 458000, length: "20 cm",
    desc: "Mô hình hãng Bburago, mở được nắp máy sau, bánh trước lái được.", stage: "#b9cff8", lights: [[56, 49], [7, 38]],
    colors: [
      { name: "Đỏ", hex: "#d00f14", photo: "anh/xe/laferrari-do.webp" },
      { name: "Trắng", hex: "#f1f2f3", photo: "anh/xe/laferrari-trang.webp" },
      { name: "Đen, mui trần", hex: "#1f2022", photo: "anh/xe/laferrari-den.webp" }
    ],
    photos: [{ name: "Góc trước", src: "anh/xe/laferrari-truoc.jpg" }, { name: "Mở nắp máy", src: "anh/xe/laferrari-mo-cop.jpg" }, { name: "Hộp đựng", src: "anh/xe/laferrari-hop.jpg" }]
  },
  {
    id: 7, name: "McLaren 720S", type: SIEUXE, maker: "Chezhi", price: 366000, length: "20,5 cm",
    desc: "Có đèn và âm thanh, mở được cửa, có giảm xóc.", stage: "#a9c4f5", lights: [[20, 76]],
    colors: [
      { name: "Cam", hex: "#f8591c", photo: "anh/xe/720s-cam.webp" },
      { name: "Vàng", hex: "#f9dc08", photo: "anh/xe/720s-vang.webp" },
      { name: "Trắng", hex: "#f1f2f3", photo: "anh/xe/720s-trang.webp" },
      { name: "Đen", hex: "#26282b", photo: "anh/xe/720s-den.webp" }
    ],
    photos: [{ name: "Mở cửa", src: "anh/xe/720s-mo-cua.jpg" }, { name: "Đèn sáng", src: "anh/xe/720s-den-sang.jpg" }, { name: "Mâm xe", src: "anh/xe/720s-mam.jpg" }]
  },
  {
    id: 8, name: "Porsche 911 GT3 RS", type: SIEUXE, maker: "Hàng Trung Quốc", price: 325000, length: "20 cm",
    desc: "Có đèn và âm thanh, mở được cửa, có giảm xóc.", stage: "#ffd6c4", lights: [[34, 63], [4, 50]],
    colors: [
      { name: "Bạc", hex: "#b4b6b8", photo: "anh/xe/gt3rs-bac.webp" },
      { name: "Xanh da trời", hex: "#6cc8ea", photo: "anh/xe/gt3rs-xanh.webp" },
      { name: "Đen", hex: "#26282b", photo: "anh/xe/gt3rs-den.webp" }
    ],
    photos: [{ name: "Góc trước", src: "anh/xe/gt3rs-truoc.jpg" }, { name: "Đèn sáng", src: "anh/xe/gt3rs-den-sang.jpg" }]
  },
  {
    id: 9, name: "Lamborghini Aventador SV", type: LAMBO, maker: "Bburago", price: 427000, length: "khoảng 19 cm",
    desc: "Mô hình hãng Bburago, sơn đẹp, mở được cửa.", stage: "#ffe0a8", lights: [[28, 67]],
    colors: [{ name: "Đỏ", hex: "#dd2320", photo: "anh/xe/sv-do.webp" }],
    photos: []
  },
  {
    id: 10, name: "Lamborghini Huracán Performante", type: LAMBO, maker: "Bburago", price: 428000, length: "khoảng 19 cm",
    desc: "Mô hình hãng Bburago, mâm vàng đồng, mở được cửa.", stage: "#c9daf9", lights: [[28, 68]],
    colors: [{ name: "Vàng cam", hex: "#f59a1b", photo: "anh/xe/huracan-vang-cam.webp" }],
    photos: []
  },
  {
    id: 11, name: "Nissan Skyline GT-R R34", type: THETHAO, maker: "Chezhi", price: 325000, length: "20,5 cm",
    desc: "Có đèn và âm thanh, có giảm xóc, bánh lái được.", stage: "#ffc7b0", lights: [[21, 71]],
    colors: [
      { name: "Bạc, tem xanh", hex: "#b9c3d4", photo: "anh/xe/r34-bac.webp" },
      { name: "Xanh dương", hex: "#1552b8", photo: "anh/xe/r34-xanh.webp" },
      { name: "Trắng", hex: "#f1f2f3", photo: "anh/xe/r34-trang.webp" },
      { name: "Tím, có tem", hex: "#3f2f78", photo: "anh/xe/r34-tim.webp" },
      { name: "Đen, có tem", hex: "#1f2022", photo: "anh/xe/r34-den.webp" }
    ],
    photos: [{ name: "Đèn sáng", src: "anh/xe/r34-den-sang.jpg" }, { name: "Khoang máy", src: "anh/xe/r34-dong-co.jpg" }, { name: "Mâm xe", src: "anh/xe/r34-mam.jpg" }]
  },
  {
    id: 12, name: "Ford Mustang Shelby GT500", type: THETHAO, maker: "Jianyuan", price: 446000, length: "20,8 cm",
    desc: "Có đèn và âm thanh, mâm vàng đồng, chạy đà.", stage: "#ffe6b8", lights: [[43, 46], [6, 38]],
    colors: [
      { name: "Xanh dương", hex: "#1746c4", photo: "anh/xe/gt500-xanh.webp" },
      { name: "Cam", hex: "#f28a16", photo: "anh/xe/gt500-cam.webp" },
      { name: "Đen", hex: "#26282b", photo: "anh/xe/gt500-den.webp" }
    ],
    photos: [{ name: "Đầu xe", src: "anh/xe/gt500-dau-xe.jpg" }, { name: "Đuôi xe", src: "anh/xe/gt500-duoi-xe.jpg" }, { name: "Ống xả", src: "anh/xe/gt500-ong-xa.jpg" }]
  }
];
