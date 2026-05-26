/*
  EDIT FILE INI UNTUK CUSTOMER BARU
  Tukar nama bisnes, gambar, produk, harga, WhatsApp, social media, warna tema dan ayat promo di sini.
*/

const SITE_DATA = {
  theme: {
    primary: "#e84393",
    secondary: "#fff0f6",
    accent: "#ffb703",
    dark: "#22223b",
    muted: "#6b7280",
    background: "#fff7fb"
  },

  business: {
    name: "Bouquet by Mira",
    shortLogo: "BBM",
    tagline: "Fresh flower & gift bouquet",
    heroTitle: "Bouquet Cantik Untuk Hari Istimewa",
    heroDescription: "Fresh flower, money bouquet dan gift box untuk birthday, anniversary, graduation dan surprise delivery.",
    whatsappNumber: "60123456789",
    whatsappMessage: "Hi, saya nak order bouquet. Boleh bagi detail?",
    heroImage: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1200&q=80",
    footer: "© Bouquet by Mira. Fresh bouquet & gift delivery."
  },

  promo: {
    badge: "🌷 Promo Hari Ini",
    small: "Limited Offer",
    title: "Free mini card untuk setiap order bouquet",
    text: "Sesuai untuk hadiah birthday, convocation, anniversary dan surprise orang tersayang."
  },

  products: [
    {
      name: "Fresh Flower Bouquet",
      price: "RM89",
      description: "Bouquet bunga fresh dengan wrapping premium. Sesuai untuk birthday, anniversary dan surprise gift.",
      image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=1000&q=80"
    },
    {
      name: "Money Bouquet",
      price: "RM120",
      description: "Bouquet duit custom ikut bajet customer. Sesuai untuk birthday, convocation dan hadiah special.",
      image: "https://images.unsplash.com/photo-1509719662289-99e8c7d93e62?auto=format&fit=crop&w=1000&q=80"
    },
    {
      name: "Chocolate Bouquet",
      price: "RM69",
      description: "Bouquet coklat cantik dan sweet untuk hadiah kawan, pasangan atau family.",
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1000&q=80"
    },
    {
      name: "Graduation Bouquet",
      price: "RM99",
      description: "Bouquet khas untuk convocation, siap wrapping kemas dan boleh tambah mini card.",
      image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1000&q=80"
    }
  ],

  info: [
    { title: "Waktu Operasi", text: "Isnin - Ahad, 10 pagi - 8 malam" },
    { title: "Delivery", text: "Area KL / Selangor. Caj ikut lokasi." },
    { title: "Custom Order", text: "Boleh request warna, bajet dan jenis bouquet." },
    { title: "Cara Order", text: "Tekan WhatsApp, pilih bouquet dan confirm tarikh delivery." }
  ],

  testimonials: [
    { name: "Aina", text: "Bouquet cantik sangat! Wrapping kemas dan delivery pun on time." },
    { name: "Farah", text: "Seller mudah deal, boleh custom ikut warna yang saya nak." },
    { name: "Syafiq", text: "Beli untuk graduation adik. Memang puas hati, nampak premium." }
  ],

  faq: [
    { question: "Boleh custom warna bouquet?", answer: "Boleh. Customer boleh pilih tema warna ikut stok bunga yang available." },
    { question: "Perlu order awal?", answer: "Digalakkan order 1-2 hari awal supaya seller boleh prepare dengan kemas." },
    { question: "Ada delivery?", answer: "Ada delivery untuk area tertentu. Caj delivery bergantung pada lokasi." }
  ],

  social: {
    tiktok: "https://tiktok.com/@bouquetbymira",
    instagram: "https://instagram.com/bouquetbymira",
    facebook: "https://facebook.com/bouquetbymira"
  }
};
