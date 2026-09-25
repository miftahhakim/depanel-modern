// ============================================
// DATA PRODUK DEPANEL
// Sumber: Produk & Price List depanel.co.id
// ============================================

export const products = [
  {
    id: "depanel-dinding-50",
    category: "dinding",
    name: "DEPANEL Dinding 50",
    shortDesc: "Panel beton ringan ketebalan 50mm untuk kebutuhan dinding.",
    description:
      "DEPANEL Dinding 50 adalah panel beton ringan dengan ketebalan 50mm yang cocok untuk dinding partisi maupun dinding pembatas. Ringan, cepat dipasang, dan tidak memerlukan plester aci.",
    image: "/images/products/depanel-dinding.jpg", // TODO: ganti dengan foto asli
    thickness: 50,
    weight: "39 kg/m²",
    applications: [
      "Dinding partisi",
      "Dinding pembatas ruangan",
      "Dinding rumah tinggal",
    ],
    sizes: [
      { code: "D50-2400", width: 600, length: 2400, area: 1.44, price: 270000 },
      { code: "D50-2700", width: 600, length: 2700, area: 1.62, price: 295000 },
      { code: "D50-3000", width: 600, length: 3000, area: 1.8, price: 320000 },
    ],
    installedPrice: "Rp 280.000/m²",
  },
  {
    id: "depanel-dinding-75",
    category: "dinding",
    name: "DEPANEL Dinding 75",
    shortDesc:
      "Panel beton ringan ketebalan 75mm untuk dinding eksterior maupun interior.",
    description:
      "DEPANEL Dinding 75 adalah panel beton ringan dengan ketebalan 75mm. Dengan berat sekitar 54 kg/m², panel ini jauh lebih ringan dibandingkan pasangan bata merah (±250 kg/m²), namun tetap kuat dan tahan api.",
    image: "/images/products/depanel-dinding.jpg",
    thickness: 75,
    weight: "52 kg/m²",
    applications: [
      "Dinding eksterior",
      "Dinding interior",
      "Dinding ruko & gudang",
    ],
    sizes: [
      { code: "D75-2400", width: 600, length: 2400, area: 1.44, price: 320000 },
      { code: "D75-2700", width: 600, length: 2700, area: 1.62, price: 350000 },
      { code: "D75-3000", width: 600, length: 3000, area: 1.8, price: 380000 },
    ],
    installedPrice: "Rp 320.000/m²",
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
    weight: "64 kg/m²",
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
        price: 380000,
      },
      {
        code: "D100-2700",
        width: 600,
        length: 2700,
        area: 1.62,
        price: 415000,
      },
      { code: "D100-3000", width: 600, length: 3000, area: 1.8, price: 450000 },
    ],
    installedPrice: "Rp 360.000/m²",
  },
  {
    id: "depanel-lantai-75",
    category: "lantai",
    name: "DEPANEL Dak Lantai 75",
    shortDesc: "Panel beton ringan ketebalan 75mm untuk dak lantai 2.",
    description:
      "DEPANEL Dak Lantai 75 adalah solusi dak lantai tingkat yang cepat dan praktis. Lantai yang selesai dipasang bisa langsung dibebani tanpa menunggu berhari-hari seperti cor konvensional.",
    image: "/images/products/depanel-lantai.jpg",
    thickness: 75,
    weight: "57 kg/m²",
    applications: ["Dak lantai 2 rumah", "Dak lantai ruko", "Mezzanine"],
    sizes: [
      { code: "L75-2400", width: 600, length: 2400, area: 1.44, price: 410000 },
      { code: "L75-2700", width: 600, length: 2700, area: 1.62, price: 445000 },
      { code: "L75-3000", width: 600, length: 3000, area: 1.8, price: 480000 },
    ],
    installedPrice: "Rp 420.000/m²",
  },
  {
    id: "depanel-lantai-100",
    category: "lantai",
    name: "DEPANEL Dak Lantai 100",
    shortDesc:
      "Panel beton ringan ketebalan 100mm untuk dak lantai dengan beban lebih besar.",
    description:
      "DEPANEL Dak Lantai 100 adalah pilihan untuk dak lantai yang membutuhkan kapasitas beban lebih besar. Pemasangan cepat, tanpa bekisting, dan langsung bisa dibebani.",
    image: "/images/products/depanel-lantai.jpg",
    thickness: 100,
    weight: "69 kg/m²",
    applications: ["Dak lantai 2", "Dak lantai gudang", "Dak atap"],
    sizes: [
      {
        code: "L100-2400",
        width: 600,
        length: 2400,
        area: 1.44,
        price: 490000,
      },
      {
        code: "L100-2700",
        width: 600,
        length: 2700,
        area: 1.62,
        price: 530000,
      },
      { code: "L100-3000", width: 600, length: 3000, area: 1.8, price: 570000 },
    ],
    installedPrice: "Rp 480.000/m²",
  },
];

// Kategori produk (sesuai website existing: dinding & lantai)
export const productCategories = [
  { id: "semua", label: "Semua" },
  { id: "dinding", label: "Dinding" },
  { id: "lantai", label: "Dak Lantai" },
];
