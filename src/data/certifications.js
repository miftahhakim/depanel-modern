// ============================================
// DATA SERTIFIKASI & PENGUJIAN DEPANEL
// Sumber: depanel.co.id + dokumen uji resmi
// Lembaga uji: Sucofindo & Puskim Bandung
// ============================================

export const certifications = [
  {
    id: "kuat-tekan",
    icon: "bi-arrow-down-up",
    title: "Kuat Tekan",
    subtitle: "Compressive Strength",
    institution: "Sucofindo & Puskim Bandung",
  },
  {
    id: "kuat-lentur",
    icon: "bi-bezier2",
    title: "Kuat Lentur",
    subtitle: "Flexure Strength",
    institution: "Sucofindo & Puskim Bandung",
  },
  {
    id: "axial-load",
    icon: "bi-box",
    title: "Axial Load",
    subtitle: "Uji Beban Aksial",
    institution: "Puskim Bandung",
  },
  {
    id: "kedap-suara",
    icon: "bi-volume-mute",
    title: "Kekedapan Suara",
    subtitle: "Sound Insulation Test",
    institution: "Sucofindo & Puskim Bandung",
  },
  {
    id: "uji-kebakaran",
    icon: "bi-fire",
    title: "Uji Kebakaran",
    subtitle: "Fire Resistance Test",
    institution: "Sucofindo & Puskim Bandung",
  },
  {
    id: "rambatan-panas",
    icon: "bi-thermometer-half",
    title: "Uji Rambatan Panas",
    subtitle: "Heat Transmission Test",
    institution: "Puskim Bandung",
  },
  {
    id: "cabut-paku",
    icon: "bi-hammer",
    title: "Uji Cabut Paku & Dynabolt",
    subtitle: "Pull-out Test",
    institution: "Puskim Bandung",
  },
  {
    id: "kerapatan",
    icon: "bi-grid-3x3",
    title: "Uji Kerapatan",
    subtitle: "Density Test",
    institution: "PT Mandiri Panel Nusantara",
  },
  {
    id: "beban-lantai",
    icon: "bi-layers",
    title: "Uji Beban Lantai",
    subtitle: "Floor Load Test",
    institution: "PT Mandiri Panel Nusantara",
  },
];

export const testingInstitutions = [
  { name: "Sucofindo", description: "Laboratorium pengujian eksternal" },
  {
    name: "Puskim Bandung",
    description:
      "Pusat Penelitian dan Pengembangan Permukiman (Kementerian PUPR)",
  },
  { name: "PT Mandiri Panel Nusantara", description: "Pengujian internal" },
];

// ============================================
// HASIL UJI KETAHANAN API (dokumen resmi)
// Letakkan file PDF asli di: public/documents/
// ============================================
export const fireResistanceTests = [
  {
    id: "puskim-api",
    institution: "Puskim Bandung — Kementerian PUPR",
    reportNumber: "122/Lb.17/HU/2017",
    method: "SNI 1741-2008",
    testDate: "11 Juli 2017",
    sampleThickness: 100,
    sampleDimension: "1060 × 1050 × 100 mm",
    result: "TKA-1 (120/120)",
    summary:
      "Tingkat Ketahanan Api 120 menit untuk kriteria integritas dan insulasi.",
    documentPath: "/documents/puskim-fire-resistance-2017.pdf",
    details: [
      { label: "Durasi pengujian", value: "120 menit" },
      { label: "Temperatur tungku rata-rata akhir", value: "1043,6 °C" },
      {
        label: "Suhu rata-rata sisi belakang",
        value: "76 °C (batas 163,9 °C)",
      },
      {
        label: "Suhu maksimum sisi belakang",
        value: "80,3 °C (batas 203,9 °C)",
      },
      { label: "Retak tembus api / asap", value: "Tidak terjadi" },
    ],
  },
  {
    id: "sucofindo-api",
    institution: "Sucofindo Laboratorium",
    reportNumber: "CBT200062317-003",
    method: "ASTM E84-03",
    testDate: "22–31 Maret 2017",
    sampleThickness: 75,
    sampleDimension: "1000 × 1000 × 75 mm",
    result: "Tidak terbakar tembus ke sisi belakang",
    summary:
      "Selama 30 menit terpapar api, panel tidak terbakar tembus ke sisi belakang.",
    documentPath: "/documents/sucofindo-fire-resistance-2017.pdf",
    details: [
      { label: "Durasi pengujian", value: "30 menit" },
      { label: "Temperatur tungku (menit ke-30)", value: "934,5 °C" },
      { label: "Suhu sensor sisi belakang", value: "Maks. 35,6 °C" },
      { label: "Suhu di luar sampel", value: "Tidak melebihi 133 °C" },
      { label: "Hasil", value: "Sample does not burn up to the rear" },
    ],
  },
];
