// ============================================
// DATA PRODUK DEPANEL
// Sumber: Price List 10 Juni 2026 - PT. Mandiri Panel Nusantara
// ============================================

export const products = [
  {
    id: "depanel-dinding-50",
    category: "dinding",
    name: "DEPANEL Dinding 50",
    shortDesc: "Panel beton ringan ketebalan 50mm untuk kebutuhan dinding.",
    description:
      "DEPANEL Dinding 50 adalah panel beton ringan dengan ketebalan 50mm yang cocok untuk dinding partisi maupun dinding pembatas. Ringan, cepat dipasang, dan tidak memerlukan plester aci.",
    image: "/images/products/depanel-dinding.jpg",
    thickness: 50,
    weight: "40 kg/m²",
    applications: [
      "Dinding partisi",
      "Dinding pembatas ruangan",
      "Dinding rumah tinggal",
    ],
    sizes: [
      { code: "D50-2400", width: 600, length: 2400, area: 1.44, price: 300000 },
      { code: "D50-2700", width: 600, length: 2700, area: 1.62, price: 330000 },
      { code: "D50-3000", width: 600, length: 3000, area: 1.8, price: 360000 },
    ],
    installedPrice: "Rp 380.000/m²",
  },
  {
    id: "depanel-dinding-75",
    category: "dinding",
    name: "DEPANEL Dinding 75",
    shortDesc:
      "Panel beton ringan ketebalan 75mm untuk dinding eksterior maupun interior.",
    description:
      "DEPANEL Dinding 75 adalah panel beton ringan dengan ketebalan 75mm. Jauh lebih ringan dibandingkan pasangan bata merah, namun tetap kuat dan tahan api.",
    image: "/images/products/depanel-dinding.jpg",
    thickness: 75,
    weight: "52 kg/m²",
    applications: [
      "Dinding eksterior",
      "Dinding interior",
      "Dinding ruko & gudang",
    ],
    sizes: [
      { code: "D75-2400", width: 600, length: 2400, area: 1.44, price: 350000 },
      { code: "D75-2700", width: 600, length: 2700, area: 1.62, price: 390000 },
      { code: "D75-3000", width: 600, length: 3000, area: 1.8, price: 420000 },
    ],
    installedPrice: "Rp 425.000/m²",
  },
  {
    id: "depanel-dinding-100",
    category: "dinding",
    name: "DEPANEL Dinding 100",
    shortDesc:
      "Panel beton ringan ketebalan 100mm untuk dinding yang membutuhkan kekuatan ekstra.",
    description:
      "DEPANEL Dinding 100 adalah panel beton ringan dengan ketebalan 100mm, pilihan paling tebal untuk aplikasi dinding yang membutuhkan kekuatan dan kekedapan suara maksimal.",
    image: "/images/products/depanel-dinding.jpg",
    thickness: 100,
    weight: "62 kg/m²",
    applications: [
      "Dinding eksterior",
      "Dinding pabrik",
      "Dinding bangunan komersial",
    ],
    sizes: [
      {
        code: "D100-2400",
        width: 600,
        length: 2400,
        area: 1.44,
        price: 420000,
      },
      {
        code: "D100-2700",
        width: 600,
        length: 2700,
        area: 1.62,
        price: 465000,
      },
      { code: "D100-3000", width: 600, length: 3000, area: 1.8, price: 500000 },
    ],
    installedPrice: "Rp 470.000/m²",
  },
  {
    id: "depanel-lantai-50",
    category: "lantai",
    name: "DEPANEL Dak Lantai 50",
    shortDesc:
      "Panel beton ringan ketebalan 50mm untuk dak lantai bentang pendek.",
    description:
      "DEPANEL Dak Lantai 50 adalah solusi dak lantai ringan dengan ketebalan 50mm. Dilengkapi tulangan wire mesh d6 (150x200), pemasangan cepat dan langsung bisa dibebani.",
    image: "/images/products/depanel-lantai.jpg",
    thickness: 50,
    weight: "42 kg/m²",
    applications: [
      "Dak lantai mezzanine",
      "Dak atap",
      "Lantai ringan bentang pendek",
    ],
    sizes: [
      { code: "L50-2400", width: 600, length: 2400, area: 1.44, price: 415000 },
      { code: "L50-2700", width: 600, length: 2700, area: 1.62, price: 455000 },
      { code: "L50-3000", width: 600, length: 3000, area: 1.8, price: 490000 },
    ],
    installedPrice: "Hubungi kami untuk estimasi",
  },
  {
    id: "depanel-lantai-75",
    category: "lantai",
    name: "DEPANEL Dak Lantai 75",
    shortDesc: "Panel beton ringan ketebalan 75mm untuk dak lantai 2.",
    description:
      "DEPANEL Dak Lantai 75 adalah solusi dak lantai tingkat yang cepat dan praktis. Dilengkapi tulangan wire mesh d6 (150x200), lantai yang selesai dipasang bisa langsung dibebani.",
    image: "/images/products/depanel-lantai.jpg",
    thickness: 75,
    weight: "55 kg/m²",
    applications: ["Dak lantai 2 rumah", "Dak lantai ruko", "Mezzanine"],
    sizes: [
      { code: "L75-2400", width: 600, length: 2400, area: 1.44, price: 470000 },
      { code: "L75-2700", width: 600, length: 2700, area: 1.62, price: 525000 },
      { code: "L75-3000", width: 600, length: 3000, area: 1.8, price: 560000 },
    ],
    installedPrice: "Rp 510.000/m²",
  },
  {
    id: "depanel-lantai-100",
    category: "lantai",
    name: "DEPANEL Dak Lantai 100",
    shortDesc:
      "Panel beton ringan ketebalan 100mm untuk dak lantai dengan beban lebih besar.",
    description:
      "DEPANEL Dak Lantai 100 adalah pilihan untuk dak lantai yang membutuhkan kapasitas beban lebih besar. Dilengkapi tulangan wire mesh d6 (150x200), pemasangan cepat tanpa bekisting.",
    image: "/images/products/depanel-lantai.jpg",
    thickness: 100,
    weight: "70 kg/m²",
    applications: ["Dak lantai 2", "Dak lantai gudang", "Dak atap"],
    sizes: [
      {
        code: "L100-2400",
        width: 600,
        length: 2400,
        area: 1.44,
        price: 545000,
      },
      {
        code: "L100-2700",
        width: 600,
        length: 2700,
        area: 1.62,
        price: 600000,
      },
      { code: "L100-3000", width: 600, length: 3000, area: 1.8, price: 645000 },
    ],
    installedPrice: "Rp 575.000/m²",
  },
];

// Kategori produk (untuk filter di halaman Products)
export const productCategories = [
  { id: "semua", label: "Semua" },
  { id: "dinding", label: "Dinding" },
  { id: "lantai", label: "Dak Lantai" },
];

// DEPANEL Tanpa Kulit (Skinless) - tulangan wire mesh d4 (150x150)
export const skinlessPanels = [
  {
    kode: "Skinless 50",
    nama: "DEPANEL Tanpa Kulit 50",
    tebal: 50,
    lebar: 600,
    panjang: "2400–3000",
    berat: "34 kg/m²",
    harga: "Rp 250.000 – Rp 315.000",
  },
  {
    kode: "Skinless 75",
    nama: "DEPANEL Tanpa Kulit 75",
    tebal: 75,
    lebar: 600,
    panjang: "2400–3000",
    berat: "46 kg/m²",
    harga: "Rp 300.000 – Rp 375.000",
  },
  {
    kode: "Skinless 100",
    nama: "DEPANEL Tanpa Kulit 100",
    tebal: 100,
    lebar: 600,
    panjang: "2400–3000",
    berat: "56 kg/m²",
    harga: "Rp 365.000 – Rp 445.000",
  },
];

// PRODUK PENDUKUNG (sesuai tabel PENDUKUNG price list Juni 2026)
export const otherProducts = [
  {
    nama: "Pintu DEPANEL 820 x 2150 (standard, tanpa cat)",
    harga: "Rp 995.000",
    satuan: "per pcs",
  },
  {
    nama: "Kusen Alumunium Coated (Putih) Uk. 75mm",
    harga: "Rp 130.000",
    satuan: "per m'",
  },
  {
    nama: "Kusen Alumunium Coated (Putih) Uk. 50mm",
    harga: "Rp 110.000",
    satuan: "per m'",
  },
  {
    nama: "Kusen Alumunium (Gendong) Uk. 75mm",
    harga: "Rp 90.000",
    satuan: "per m'",
  },
  {
    nama: "Kusen pintu 75 x 820 x 2150",
    harga: "Rp 790.000",
    satuan: "per set",
  },
  {
    nama: "Kusen pintu 50 x 820 x 2150",
    harga: "Rp 690.000",
    satuan: "per set",
  },
  {
    nama: "Mortar (Mortindo M200)",
    harga: "Rp 90.000",
    satuan: "per zak 40 kg",
  },
  { nama: "Anchor", harga: "Rp 2.000", satuan: "per pcs" },
  { nama: "Staples", harga: "Rp 4.000", satuan: "per pcs" },
];
