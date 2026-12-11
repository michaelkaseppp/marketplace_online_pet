import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { petService, productService, categoryService } from "../../services/api";
import { PetCard, ProductCard, LoadingSpinner, FALLBACK_IMG, formatRupiah } from "../../components/common/UIComponents";
import {
  FiArrowRight,
  FiShield,
  FiTruck,
  FiStar,
  FiSearch,
  FiCheckCircle,
  FiHeart,
  FiBookOpen,
  FiAward,
  FiMessageSquare,
} from "react-icons/fi";
import { GiPawPrint } from "react-icons/gi";

const HERO_VIDEOS = [
  { src: "/videos/hero1.mp4", label: "Suasana Hangat di Rumah" },
  { src: "/videos/hero2.mp4", label: "Aktif & Sehat di Alam" },
  { src: "/videos/hero3.mp4", label: "Kasih Sayang Keluarga" },
  { src: "/videos/hero4.mp4", label: "Sahabat Kecil Menggemaskan" },
  { src: "/videos/hero5.mp4", label: "Ketenangan & Keindahan" },
];

const SPECIES_LIST = [
  { name: "Kucing", icon: "/animals/kepalakucing.png", desc: "Persia, Anggora, Domestik" },
  { name: "Anjing", icon: "/animals/kepalaanjing.png", desc: "Poodle, Golden, Pomeranian" },
  { name: "Burung", icon: "/animals/kepalaburung.png", desc: "Lovebird, Parkit, Kenari" },
  { name: "Ikan", icon: "/animals/kepalaikan.png", desc: "Cupang, Koi, Arwana" },
  { name: "Hamster", icon: "/animals/kepalahamster.png", desc: "Syrian, Campbell, Winter" },
  { name: "Kelinci", icon: "/animals/kepalakelinci.png", desc: "Holland Lop, Rex, Anggora" },
];

const CARE_GUIDES = [
  {
    tag: "Persiapan Awal",
    title: "Checklist Menyambut Hewan Baru di Rumah",
    desc: "Siapkan area nyaman, tempat makan higienis, dan masa adaptasi 3–7 hari pertama agar hewan tidak stres.",
    to: "/katalog-produk",
    cta: "Cari Perlengkapan",
  },
  {
    tag: "Nutrisi & Pakan",
    title: "Memilih Pakan Sesuai Usia & Jenis Hewan",
    desc: "Perhatikan kandungan protein, usia anakan atau dewasa, serta ketersediaan air bersih setiap hari.",
    to: "/katalog-produk",
    cta: "Lihat Pakan Pilihan",
  },
  {
    tag: "Adopsi Aman",
    title: "Tips Memilih Seller & Memeriksa Detail Listing",
    desc: "Baca deskripsi kondisi hewan, periksa usia dan jenis kelamin, serta cek ulasan pembeli sebelumnya.",
    to: "/katalog-hewan",
    cta: "Jelajahi Katalog",
  },
];

const COMMUNITY_REVIEWS = [
  {
    name: "Nadia Putri Ramadhani",
    role: "Adopter Kucing Persia · Malang",
    petTag: "Kucing",
    rating: 5,
    quote:
      "Awalnya ragu beli kucing lewat online, tapi di Petopia semua seller terverifikasi admin. Mochi sampai di rumah dalam kondisi bersih, lincah, dan sesuai foto katalog.",
    variant: "fade-up",
    extraSpace: "py-6",
  },
  {
    name: "Rizky Pratama Putra",
    role: "Pemilik Toy Poodle · Surabaya",
    petTag: "Anjing",
    rating: 5,
    quote:
      "Proses checkout transparan dan komunikasinya enak. Riwayat vaksinnya jelas dicantumkan di deskripsi.",
    variant: "slide-left",
    extraSpace: "py-5",
  },
  {
    name: "Aulia Rahmawati",
    role: "Seller Terverifikasi · Bandung",
    petTag: "Breeder Kucing",
    rating: 5,
    quote:
      "Sejak gabung jadi seller di Petopia, pengelolaan stok dan pesanan masuk jadi jauh lebih rapi dibanding cuma lewat grup chat. Pembeli juga lebih percaya karena ada lencana verifikasi.",
    variant: "zoom-in",
    extraSpace: "py-7",
  },
  {
    name: "Dimas Arya Saputra",
    role: "Pecinta Burung Kicau · Yogyakarta",
    petTag: "Burung",
    rating: 5,
    quote:
      "Lovebird Biola yang kupesan sehat dan aktif bunyi sejak hari pertama adaptasi. Pengirimannya terpantau rapi.",
    variant: "slide-right",
    extraSpace: "py-5",
  },
  {
    name: "Clarissa Wijaya",
    role: "Kolektor Ikan Hias · Jakarta",
    petTag: "Ikan",
    rating: 5,
    quote:
      "Filter kategori per spesies bikin gampang banget nyari Cupang Halfmoon tanpa harus scroll postingan acak. Packaging oksigennya aman sampai tujuan!",
    variant: "tilt-up",
    extraSpace: "py-6",
  },
  {
    name: "Fajar Nugroho",
    role: "Pemilik Kelinci Holland Lop · Semarang",
    petTag: "Kelinci",
    rating: 5,
    quote:
      "Panduan perawatan di beranda ngebantu banget buat pemula seperti aku sebelum memelihara kelinci pertama kali.",
    variant: "fade-up",
    extraSpace: "py-5",
  },
  {
    name: "Salsabila Khairunnisa",
    role: "Adopter Hamster Syrian · Bogor",
    petTag: "Hamster",
    rating: 5,
    quote:
      "Boba datang dengan kondisi sehat dan jinak banget! Suka sama tampilan web Petopia yang bersih dan gampang dipakai lewat HP.",
    variant: "slide-left",
    extraSpace: "py-6",
  },
  {
    name: "Hendra Gunawan",
    role: "Pemilik Pet Shop · Denpasar",
    petTag: "Seller Perlengkapan",
    rating: 5,
    quote:
      "Dashboard sellernya simpel dan langsung kelihatan status pesanan yang perlu diproses. Sangat membantu UMKM pet shop lokal.",
    variant: "zoom-in",
    extraSpace: "py-5",
  },
  {
    name: "Intan Permatasari",
    role: "Adopter British Shorthair · Malang",
    petTag: "Kucing",
    rating: 5,
    quote:
      "Detail umur, jenis kelamin, sampai ras tertulis lengkap. Nggak ada biaya tersembunyi pas checkout, semuanya jelas dari awal.",
    variant: "slide-right",
    extraSpace: "py-7",
  },
  {
    name: "Bagus Setiawan",
    role: "Pecinta Anjing Ras · Makassar",
    petTag: "Anjing",
    rating: 5,
    quote:
      "Platform yang benar-benar fokus ke kesejahteraan hewan dan keamanan transaksi antara breeder dan adopter.",
    variant: "tilt-up",
    extraSpace: "py-5",
  },
];

function ScrollReveal({ children, variant = "fade-up", delay = 0, className = "" }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenStyles = {
    "fade-up": "opacity-0 translate-y-8",
    "slide-left": "opacity-0 -translate-x-8",
    "slide-right": "opacity-0 translate-x-8",
    "zoom-in": "opacity-0 scale-95 translate-y-4",
    "tilt-up": "opacity-0 translate-y-8 rotate-1",
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all duration-700 will-change-transform ${
        visible ? "opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0" : hiddenStyles[variant] || hiddenStyles["fade-up"]
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const [featuredPets, setFeaturedPets] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReview, setSelectedReview] = useState(null);

  const [activeHeroVideo, setActiveHeroVideo] = useState(() =>
    Math.floor(Math.random() * HERO_VIDEOS.length)
  );
  const [videoProgress, setVideoProgress] = useState(0);
  const heroVideoRef = useRef(null);

  const handleSelectHeroVideo = (index) => {
    setVideoProgress(0);
    setActiveHeroVideo(index);
  };

  const handleHeroVideoEnded = () => {
    setVideoProgress(0);
    setActiveHeroVideo((prev) => {
      if (HERO_VIDEOS.length <= 1) return 0;
      let next = Math.floor(Math.random() * HERO_VIDEOS.length);
      if (next === prev) next = (prev + 1) % HERO_VIDEOS.length;
      return next;
    });
  };

  useEffect(() => {
    if (heroVideoRef.current) {
      heroVideoRef.current.currentTime = 0;
      heroVideoRef.current.play().catch(() => {});
    }
  }, [activeHeroVideo]);

  useEffect(() => {
    const fetchHome = async () => {
      setLoading(true);
      try {
        const [petsRes, productsRes, catRes] = await Promise.all([
          petService.getAll({ limit: 4, sort: "newest" }),
          productService.getAll({ limit: 4, sort: "newest" }),
          categoryService.getAll(),
        ]);
        setFeaturedPets(petsRes.data || []);
        setFeaturedProducts(productsRes.data || []);
        setCategories(catRes.data || []);
      } catch (err) {
        console.error("Gagal memuat data beranda:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHome();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/katalog-hewan?search=${encodeURIComponent(search)}`);
  };

  return (
    <div className="bg-[#F4F9F6] text-[#18221D]">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative overflow-hidden bg-[#0A1E17] border-b border-emerald-950/20">
        <video
          ref={heroVideoRef}
          key={HERO_VIDEOS[activeHeroVideo].src}
          src={HERO_VIDEOS[activeHeroVideo].src}
          autoPlay
          muted
          playsInline
          onEnded={handleHeroVideoEnded}
          onError={handleHeroVideoEnded}
          onTimeUpdate={(e) => {
            const { currentTime, duration } = e.currentTarget;
            if (duration > 0) setVideoProgress((currentTime / duration) * 100);
          }}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-75 pointer-events-none"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071812]/85 via-[#0B231A]/55 to-[#071812]/40 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071812]/75 via-transparent to-[#071812]/35 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold text-emerald-200 shadow-xs mb-6">
                <GiPawPrint className="text-emerald-300 text-sm" />
                Marketplace Hewan Peliharaan Terpercaya
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.12] tracking-tight mb-5 drop-shadow-sm">
                Temukan Sahabat Terbaik untuk{" "}
                <span className="text-emerald-300">Keluarga Anda</span>
              </h1>

              <p className="text-[#E0EFE7] text-base sm:text-lg mb-8 leading-relaxed max-w-xl font-medium drop-shadow-2xs">
                Jelajahi hewan peliharaan sehat dan perlengkapan berkualitas dari seller terverifikasi di seluruh Indonesia dengan transaksi yang aman dan transparan.
              </p>

              <form
                onSubmit={handleSearch}
                className="flex flex-col sm:flex-row gap-2.5 max-w-xl bg-white/95 backdrop-blur-md p-2 rounded-2xl sm:rounded-full border border-white/40 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.35)]"
              >
                <div className="flex items-center flex-1 pl-3">
                  <FiSearch className="text-[#607569] text-lg flex-shrink-0 mr-2.5" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cari kucing persia, anjing poodle, atau ras..."
                    className="w-full py-2 text-sm text-[#18221D] placeholder:text-[#7B8B82] focus:outline-none bg-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-7 py-3 rounded-xl sm:rounded-full transition-colors shadow-sm flex-shrink-0"
                >
                  Cari Sekarang
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-1.5 mt-6">
                <span className="text-xs font-semibold text-emerald-100/90 mr-0.5">Populer:</span>
                {SPECIES_LIST.map((sp) => (
                  <Link
                    key={sp.name}
                    to={`/katalog-hewan?species=${sp.name}`}
                    className="inline-flex items-center gap-1.5 bg-white/95 hover:bg-emerald-500 text-[#1E3329] hover:text-[#071812] border border-white/40 hover:border-emerald-400 px-2.5 py-1 rounded-full text-xs font-semibold transition-all shadow-xs"
                  >
                    <span className="w-4 h-4 rounded-full bg-white overflow-hidden flex items-center justify-center flex-shrink-0">
                      <img
                        src={sp.icon}
                        alt={sp.name}
                        className="w-full h-full object-contain scale-110"
                      />
                    </span>
                    <span>{sp.name}</span>
                  </Link>
                ))}
              </div>

              <div className="inline-flex items-center gap-2.5 mt-6 bg-black/35 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5">
                <div className="flex items-center gap-1.5">
                  {HERO_VIDEOS.map((vid, idx) => (
                    <button
                      key={vid.src}
                      type="button"
                      onClick={() => handleSelectHeroVideo(idx)}
                      aria-label={`Putar video ${idx + 1}`}
                      className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                        idx === activeHeroVideo
                          ? "w-8 bg-white/30"
                          : "w-1.5 bg-white/45 hover:bg-white/80"
                      }`}
                    >
                      {idx === activeHeroVideo && (
                        <span
                          style={{ width: `${videoProgress}%` }}
                          className="absolute inset-y-0 left-0 bg-emerald-400 rounded-full transition-[width] duration-150"
                        />
                      )}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] font-medium text-emerald-100">
                  {HERO_VIDEOS[activeHeroVideo].label}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              {featuredPets.length > 0 ? (
                <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                  {featuredPets.slice(0, 4).map((pet, idx) => (
                    <Link
                      key={pet.pet_id}
                      to={`/hewan/${pet.pet_id}`}
                      className={`group relative rounded-2xl overflow-hidden aspect-square bg-white border border-white/40 shadow-[0_18px_36px_-10px_rgba(0,0,0,0.4)] hover:-translate-y-1 transition-all duration-300 ${
                        idx % 2 === 1 ? "sm:translate-y-4" : ""
                      }`}
                    >
                      <img
                        src={pet.image_url || FALLBACK_IMG}
                        alt={pet.pet_name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D16]/85 via-[#0B1D16]/15 to-transparent" />
                      <div className="absolute top-2.5 left-2.5">
                        <span className="bg-white/90 backdrop-blur-sm text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                          {pet.species}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3">
                        <p className="text-white text-xs sm:text-sm font-bold truncate">
                          {pet.pet_name}
                        </p>
                        <p className="text-emerald-300 text-xs font-semibold tabular-nums mt-0.5">
                          {formatRupiah(pet.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="bg-white/92 backdrop-blur-md rounded-3xl border border-white/50 p-6 sm:p-8 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.38)]">
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {SPECIES_LIST.slice(0, 4).map((sp) => (
                      <Link
                        key={sp.name}
                        to={`/katalog-hewan?species=${sp.name}`}
                        className="p-4 rounded-2xl bg-[#F2F7F4] hover:bg-[#E4F2E9] border border-[#DCE8E0] transition-colors text-center group"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-white border border-[#E5ECE7] shadow-2xs mx-auto mb-2 flex items-center justify-center overflow-hidden">
                          <img
                            src={sp.icon}
                            alt={sp.name}
                            className="w-10 h-10 object-contain scale-110 group-hover:scale-125 transition-transform duration-200"
                          />
                        </div>
                        <p className="text-sm font-bold text-[#18221D]">{sp.name}</p>
                        <p className="text-[11px] text-[#607569] mt-0.5">{sp.desc}</p>
                      </Link>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#E5ECE7]">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#4B6155]">
                      <FiCheckCircle className="text-emerald-600 text-base flex-shrink-0" />
                      Seller terverifikasi admin
                    </div>
                    <Link
                      to="/katalog-hewan"
                      className="text-xs font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
                    >
                      Lihat Katalog <FiArrowRight />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ZONA 1 DENGAN BACKGROUND IMAGE 1 (bghome1.jpg) ==================== */}
      <div className="relative overflow-hidden bg-[#F3F8F5]">
        <div
          aria-hidden="true"
          style={{ backgroundImage: "url('/bghome1.jpg')" }}
          className="absolute inset-0 bg-cover bg-center bg-scroll md:bg-fixed opacity-55 brightness-105 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#F5FAF7]/55 via-[#F7FBF8]/35 to-[#EEF6F0]/55 pointer-events-none"
        />

        {/* ==================== TRUST / KEUNGGULAN BAR ==================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="bg-white/90 backdrop-blur-md border border-white/90 rounded-3xl p-6 sm:p-7 shadow-[0_10px_28px_-12px_rgba(6,78,59,0.14)]">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    icon: FiShield,
                    title: "Seller Terverifikasi",
                    desc: "Setiap penjual diseleksi dan disetujui admin.",
                  },
                  {
                    icon: FiTruck,
                    title: "Pengiriman Terpantau",
                    desc: "Status pesanan diperbarui secara real-time.",
                  },
                  {
                    icon: FiStar,
                    title: "Ulasan Asli Pembeli",
                    desc: "Rating hanya dari transaksi yang selesai.",
                  },
                  {
                    icon: FiAward,
                    title: "Biaya Transparan",
                    desc: "Harga dan ongkos kirim jelas sejak checkout.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-[#E3F2E8] border border-emerald-900/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-emerald-700 text-lg" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-[#18221D]">{title}</p>
                      <p className="text-xs text-[#4B6155] mt-0.5 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ==================== KATEGORI HEWAN PELIHARAAN ==================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 relative z-10">
          <ScrollReveal variant="slide-left">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-1 [text-shadow:0_1px_8px_rgba(255,255,255,0.95)]">
                  Berdasarkan Spesies
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F221A] [text-shadow:0_1px_12px_rgba(255,255,255,0.95)]">
                  Kategori Hewan Peliharaan
                </h2>
              </div>
              <Link
                to="/katalog-hewan"
                className="text-sm font-semibold text-emerald-800 hover:text-emerald-950 bg-white/90 hover:bg-white backdrop-blur-md px-4 py-2 rounded-full border border-white inline-flex items-center gap-1.5 shadow-xs transition-colors"
              >
                Semua Hewan <FiArrowRight />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {SPECIES_LIST.map((sp, idx) => (
              <ScrollReveal key={sp.name} variant="zoom-in" delay={idx * 65}>
                <Link
                  to={`/katalog-hewan?species=${sp.name}`}
                  className="block group bg-white/92 backdrop-blur-md hover:bg-white border border-white/90 hover:border-emerald-400 rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 shadow-[0_8px_20px_-8px_rgba(6,78,59,0.14)] text-center"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#F4F8F5] border border-[#E5ECE7] shadow-2xs mx-auto flex items-center justify-center overflow-hidden mb-3">
                    <img
                      src={sp.icon}
                      alt={sp.name}
                      className="w-10 h-10 object-contain scale-110 group-hover:scale-125 transition-transform duration-200"
                    />
                  </div>
                  <p className="font-display text-sm font-bold text-[#18221D] group-hover:text-emerald-800">
                    {sp.name}
                  </p>
                  <p className="text-[11px] text-[#556B5F] mt-0.5 line-clamp-1">{sp.desc}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ==================== HEWAN PILIHAN ==================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          <ScrollReveal variant="slide-right">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-1 [text-shadow:0_1px_8px_rgba(255,255,255,0.95)]">
                  Rekomendasi Terbaru
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F221A] [text-shadow:0_1px_12px_rgba(255,255,255,0.95)]">
                  Hewan Pilihan Minggu Ini
                </h2>
              </div>
              <Link
                to="/katalog-hewan"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 bg-white/90 hover:bg-white backdrop-blur-md px-4 py-2 rounded-full border border-white shadow-xs transition-colors"
              >
                Lihat semua <FiArrowRight />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={100}>
            {loading ? (
              <LoadingSpinner />
            ) : featuredPets.length === 0 ? (
              <div className="bg-white/92 backdrop-blur-md rounded-3xl border border-white/90 p-12 text-center shadow-[0_10px_28px_-12px_rgba(6,78,59,0.14)]">
                <p className="text-4xl mb-3">🐾</p>
                <p className="font-display font-bold text-[#18221D] mb-1">Belum ada hewan yang terdaftar</p>
                <p className="text-sm text-[#556B5F]">Jadilah seller pertama yang menawarkan hewan peliharaan di Petopia.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {featuredPets.map((pet) => (
                  <PetCard
                    key={pet.pet_id}
                    pet={{ ...pet, rating: pet.avg_rating || 0, sold: pet.review_count || 0 }}
                  />
                ))}
              </div>
            )}
          </ScrollReveal>
        </section>
      </div>

      {/* ==================== ZONA 2 DENGAN BACKGROUND IMAGE 2 (bghome2.jpg) ==================== */}
      <div className="relative overflow-hidden bg-[#EEF6F0] border-t border-emerald-900/10">
        <div
          aria-hidden="true"
          style={{ backgroundImage: "url('/bghome2.jpg')" }}
          className="absolute inset-0 bg-cover bg-center bg-scroll md:bg-fixed opacity-55 brightness-105 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#EEF6F0]/55 via-[#F4F9F6]/35 to-[#EAF3EC]/60 pointer-events-none"
        />

        {/* ==================== KATEGORI PRODUK ==================== */}
        {categories.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-2 relative z-10">
            <ScrollReveal variant="zoom-in">
              <div className="bg-white/92 backdrop-blur-md rounded-3xl border border-white/90 p-6 sm:p-7 shadow-[0_10px_28px_-12px_rgba(6,78,59,0.14)]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#18221D]">
                    Kategori Perlengkapan &amp; Pakan
                  </h2>
                  <Link
                    to="/katalog-produk"
                    className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
                  >
                    Jelajahi Produk <FiArrowRight />
                  </Link>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
                  {categories.map((cat) => (
                    <Link
                      key={cat.category_id}
                      to={`/katalog-produk?category=${cat.category_id}`}
                      className="flex-shrink-0 inline-flex items-center gap-2.5 bg-[#F2F7F4] hover:bg-emerald-600 text-[#2E4237] hover:text-white border border-[#DCE8E0] hover:border-emerald-600 rounded-2xl px-4 py-3 transition-all group"
                    >
                      {cat.icon ? (
                        <span className="text-xl">{cat.icon}</span>
                      ) : (
                        <img src="/kardus.png" alt={cat.name} className="w-6 h-6 object-contain" />
                      )}
                      <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                        {cat.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </section>
        )}

        {/* ==================== PRODUK TERBARU ==================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          <ScrollReveal variant="slide-left">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1 [text-shadow:0_1px_8px_rgba(255,255,255,0.95)]">
                  Kebutuhan Harian
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F221A] [text-shadow:0_1px_12px_rgba(255,255,255,0.95)]">
                  Perlengkapan &amp; Pakan Terbaik
                </h2>
              </div>
              <Link
                to="/katalog-produk"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 bg-white/90 hover:bg-white backdrop-blur-md px-4 py-2 rounded-full border border-white shadow-xs transition-colors"
              >
                Lihat semua <FiArrowRight />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={90}>
            {loading ? (
              <LoadingSpinner />
            ) : featuredProducts.length === 0 ? (
              <div className="bg-white/92 backdrop-blur-md rounded-3xl border border-white/90 p-12 text-center shadow-[0_10px_28px_-12px_rgba(6,78,59,0.14)]">
                <img
                  src="/kardus.png"
                  alt="Belum ada produk"
                  className="w-16 h-16 object-contain mx-auto mb-3"
                />
                <p className="font-display font-bold text-[#18221D] mb-1">Belum ada produk yang dijual</p>
                <p className="text-sm text-[#556B5F]">Perlengkapan dan nutrisi hewan akan segera hadir.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {featuredProducts.map((p) => (
                  <ProductCard
                    key={p.product_id}
                    product={{ ...p, rating: p.avg_rating || 0, sold: p.review_count || 0 }}
                  />
                ))}
              </div>
            )}
          </ScrollReveal>
        </section>

        {/* ==================== 10 ULASAN KOMUNITAS (INTERACTIVE POP-OUT ON CLICK) ==================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-1.5 [text-shadow:0_1px_8px_rgba(255,255,255,0.95)]">
                  <FiMessageSquare /> Cerita Sahabat Petopia
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F221A] [text-shadow:0_1px_12px_rgba(255,255,255,0.95)]">
                  Ulasan Anggota &amp; Seller yang Bergabung
                </h2>
              </div>
              <p className="text-sm text-[#24392F] max-w-md font-semibold [text-shadow:0_1px_10px_rgba(255,255,255,0.95)]">
                Klik salah satu kartu ulasan untuk menyorot cerita pengalaman anggota dan seller Petopia.
              </p>
            </div>
          </ScrollReveal>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {COMMUNITY_REVIEWS.map((rev, idx) => {
              const isSelected = selectedReview === idx;
              const isDimmed = selectedReview !== null && !isSelected;

              return (
                <ScrollReveal
                  key={rev.name}
                  variant={rev.variant}
                  delay={(idx % 3) * 110}
                  className="break-inside-avoid"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedReview(isSelected ? null : idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedReview(isSelected ? null : idx);
                      }
                    }}
                    className={`cursor-pointer select-none rounded-3xl px-6 ${rev.extraSpace} transition-all duration-300 ease-out ${
                      idx === 1 ? "lg:mt-6" : idx === 2 ? "lg:mt-2" : ""
                    } ${
                      isSelected
                        ? "relative z-20 bg-white border-2 border-emerald-500 ring-4 ring-emerald-500/20 scale-[1.035] -translate-y-2 shadow-[0_24px_48px_-12px_rgba(6,78,59,0.28)]"
                        : isDimmed
                        ? "bg-white/80 backdrop-blur-sm border border-white/70 opacity-75 hover:opacity-100 hover:-translate-y-1 shadow-[0_6px_18px_-10px_rgba(6,78,59,0.10)]"
                        : "bg-white/94 backdrop-blur-md border border-white/90 hover:border-emerald-300 hover:-translate-y-1 shadow-[0_10px_28px_-12px_rgba(6,78,59,0.16)] hover:shadow-[0_16px_34px_-12px_rgba(6,78,59,0.22)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full transition-colors ${
                            isSelected
                              ? "bg-emerald-600 text-white"
                              : "bg-[#E3F2E8] text-emerald-800"
                          }`}
                        >
                          {rev.petTag}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                            <FiCheckCircle className="text-[11px]" /> Disorot
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <FiStar key={i} className="fill-amber-400" />
                        ))}
                      </div>
                    </div>

                    <p
                      className={`text-sm leading-relaxed mb-4 transition-colors ${
                        isSelected ? "text-[#11221B] font-medium" : "text-[#2E4237]"
                      }`}
                    >
                      “{rev.quote}”
                    </p>

                    <div className="flex items-center gap-3 pt-3.5 border-t border-[#EBF2ED]">
                      <div
                        className={`w-9 h-9 rounded-full font-display font-bold text-xs flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                          isSelected
                            ? "bg-gradient-to-br from-emerald-500 to-emerald-700 text-white scale-110 shadow-sm"
                            : "bg-gradient-to-br from-emerald-600 to-emerald-800 text-white"
                        }`}
                      >
                        {rev.name
                          .split(" ")
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-xs sm:text-sm font-bold text-[#18221D] truncate">
                          {rev.name}
                        </p>
                        <p className="text-[11px] text-[#556B5F] truncate">{rev.role}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* ==================== EDUKASI & PANDUAN PERAWATAN ==================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-white/90 p-6 sm:p-10 shadow-[0_12px_32px_-12px_rgba(6,78,59,0.14)]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
                    <FiBookOpen /> Edukasi Pecinta Hewan
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#11221B]">
                    Panduan Merawat Sahabat Kesayangan
                  </h2>
                </div>
                <p className="text-sm text-[#4B6155] max-w-md">
                  Bekal pengetahuan dasar sebelum memelihara agar hewan tumbuh sehat, aktif, dan bahagia.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {CARE_GUIDES.map((g, idx) => (
                  <ScrollReveal key={g.title} variant="zoom-in" delay={idx * 100}>
                    <div className="bg-[#F6FAF7]/95 rounded-2xl border border-[#DCE8E0] p-6 h-full flex flex-col shadow-[0_4px_14px_-4px_rgba(6,78,59,0.06)]">
                      <span className="inline-block self-start text-[11px] font-bold uppercase tracking-wider bg-[#E3F2E8] text-emerald-800 px-3 py-1 rounded-full mb-4">
                        {g.tag}
                      </span>
                      <h3 className="font-display font-bold text-base text-[#18221D] mb-2 leading-snug">
                        {g.title}
                      </h3>
                      <p className="text-sm text-[#556B5F] leading-relaxed flex-1 mb-5">
                        {g.desc}
                      </p>
                      <Link
                        to={g.to}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                      >
                        {g.cta} <FiArrowRight />
                      </Link>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ==================== SELLER CTA BANNER ==================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="relative overflow-hidden bg-[#0F241D] rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-emerald-500/20 blur-2xl pointer-events-none"
              />
              <div className="relative max-w-xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-white/10 px-3 py-1 rounded-full mb-4">
                  <FiHeart className="text-emerald-300" /> Untuk Peternak &amp; Pet Shop
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold mb-3 leading-tight">
                  Kembangkan Bisnis Hewan &amp; Perlengkapan Anda di Petopia
                </h3>
                <p className="text-[#B6CBC0] text-sm sm:text-base leading-relaxed">
                  Daftarkan toko Anda, kelola katalog hewan dan produk dengan mudah, serta pantau pesanan masuk dalam satu dashboard terpadu.
                </p>
              </div>
              <div className="relative flex flex-wrap gap-3 flex-shrink-0">
                <Link
                  to="/register"
                  className="bg-emerald-500 hover:bg-emerald-400 text-[#091712] font-bold px-7 py-3.5 rounded-full transition-colors text-sm shadow-lg"
                >
                  Daftar Jadi Seller
                </Link>
                <Link
                  to="/katalog-hewan"
                  className="bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold px-6 py-3.5 rounded-full transition-colors text-sm"
                >
                  Lihat Marketplace
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </div>
  );
}