import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FiEye,
  FiEyeOff,
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiShoppingBag,
  FiInfo,
  FiCheckCircle,
  FiArrowRight,
  FiArrowLeft,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import toast from "react-hot-toast";

const VIDEO_SLIDES = [
  {
    src: "/videos/slide1.mp4",
    badge: "Momen Hangat",
    title: "Teman Setia di Setiap Aktivitas",
    desc: "Hadirkan suasana rumah yang lebih hangat bersama sahabat berbulu pilihan Anda.",
  },
  {
    src: "/videos/slide2.mp4",
    badge: "Gaya Hidup Aktif",
    title: "Sehat & Ceria Setiap Hari",
    desc: "Temukan hewan peliharaan sehat dari seller terverifikasi di seluruh Indonesia.",
  },
  {
    src: "/videos/slide3.mp4",
    badge: "Interaksi Nyata",
    title: "Kualitas & Kesehatan Terjamin",
    desc: "Setiap listing dilengkapi detail usia, ras, dan kondisi hewan secara transparan.",
  },
  {
    src: "/videos/slide4.mp4",
    badge: "Perawatan Lengkap",
    title: "Pakan & Perlengkapan Terbaik",
    desc: "Penuhi kebutuhan nutrisi harian hingga aksesori nyaman dalam satu platform.",
  },
  {
    src: "/videos/slide5.mp4",
    badge: "Komunitas Terpercaya",
    title: "Kebersamaan Keluarga & Sahabat",
    desc: "Transaksi aman dengan pantauan pengiriman real-time hingga sampai di rumah.",
  },
];

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    role: "buyer",
  });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0);
  const slideVideoRef = useRef(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSelectSlide = (idx) => {
    setSlideProgress(0);
    setActiveSlide(idx);
  };

  const handlePrevSlide = () => {
    setSlideProgress(0);
    setActiveSlide((prev) => (prev - 1 + VIDEO_SLIDES.length) % VIDEO_SLIDES.length);
  };

  // Berpindah ke slide berikutnya TEPAT saat durasi video selesai diputar
  const handleNextSlide = () => {
    setSlideProgress(0);
    setActiveSlide((prev) => (prev + 1) % VIDEO_SLIDES.length);
  };

  useEffect(() => {
    if (slideVideoRef.current) {
      slideVideoRef.current.currentTime = 0;
      slideVideoRef.current.play().catch(() => {});
    }
  }, [activeSlide]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      toast.error("Password tidak cocok!");
      return;
    }
    if (form.password.length < 6) {
      toast.error("Password minimal 6 karakter!");
      return;
    }
    setLoading(true);
    try {
      const result = await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: form.role,
      });
      if (result.pending) {
        toast.success(
          "Registrasi berhasil! Akun seller Anda menunggu persetujuan admin. Silakan login setelah disetujui. 🎉"
        );
        navigate("/login");
      } else {
        toast.success(`Akun berhasil dibuat! Selamat datang, ${result.name}! 🎉`);
        if (form.role === "seller") navigate("/seller/dashboard");
        else navigate("/");
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Registrasi gagal";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const currentSlide = VIDEO_SLIDES[activeSlide];

  const inputCls =
    "w-full pl-11 pr-4 py-3 rounded-2xl bg-[#FAFBF9] border border-[#DCE6DF] focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none text-sm transition-all";

  return (
    <div className="min-h-screen bg-[#F2F7F4] flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-[#E5ECE7] shadow-[0_24px_60px_-18px_rgba(6,78,59,0.16)] overflow-hidden grid lg:grid-cols-12">
        {/* Left Full-Bleed Transparent Video Panel */}
        <div className="lg:col-span-5 bg-[#0B1E17] text-white p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden min-h-[480px]">
          {/* Full Background Video (Diputar penuh sesuai durasi asli via onEnded) */}
          <video
            ref={slideVideoRef}
            key={currentSlide.src}
            src={currentSlide.src}
            autoPlay
            muted
            playsInline
            onEnded={handleNextSlide}
            onError={handleNextSlide}
            onTimeUpdate={(e) => {
              const { currentTime, duration } = e.currentTarget;
              if (duration > 0) setSlideProgress((currentTime / duration) * 100);
            }}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-40 pointer-events-none"
          />

          {/* Emerald Dark Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0A1C15]/85 via-[#0F241D]/55 to-[#07140F]/95 pointer-events-none"
          />

          {/* Header Logo + Back Link */}
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3 mb-7">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/15 flex items-center justify-center p-1">
                  <img src="/LOGO.png" alt="Petopia Logo" className="h-8 w-8 object-contain" />
                </div>
                <span className="font-display text-xl font-extrabold text-white">Petopia</span>
              </Link>

              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full transition-colors"
              >
                <FiArrowLeft /> Beranda
              </Link>
            </div>

            <h2 className="font-display text-2xl sm:text-[28px] font-extrabold leading-tight mb-2.5 drop-shadow-xs">
              Bergabung dengan Komunitas Pecinta Hewan
            </h2>
            <p className="text-xs sm:text-sm text-[#D1E3D9] leading-relaxed">
              Buat akun sebagai pembeli untuk menemukan hewan impian, atau daftar sebagai penjual untuk memasarkan toko Anda.
            </p>
          </div>

          {/* Bottom Content: Slide Caption + Controls + Trust Points */}
          <div className="relative z-10 mt-12">
            {/* Floating Slide Info */}
            <div className="mb-5">
              <span className="inline-block bg-emerald-500/90 text-[#07140F] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2">
                {currentSlide.badge}
              </span>
              <p className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                {currentSlide.title}
              </p>
              <p className="text-xs text-[#CBE0D5] mt-1 leading-relaxed">
                {currentSlide.desc}
              </p>

              {/* Controls & Duration Progress Dots */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-1.5">
                  {VIDEO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => handleSelectSlide(idx)}
                      aria-label={`Pilih slide ${idx + 1}`}
                      className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                        idx === activeSlide
                          ? "w-8 bg-white/25"
                          : "w-1.5 bg-white/35 hover:bg-white/70"
                      }`}
                    >
                      {idx === activeSlide && (
                        <span
                          style={{ width: `${slideProgress}%` }}
                          className="absolute inset-y-0 left-0 bg-emerald-400 rounded-full transition-[width] duration-150"
                        />
                      )}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Slide sebelumnya"
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <FiChevronLeft className="text-sm" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Slide berikutnya"
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <FiChevronRight className="text-sm" />
                  </button>
                </div>
              </div>
            </div>

            {/* Trust Points */}
            <div className="space-y-2.5 pt-4 border-t border-white/15 text-xs text-[#D5E6DD]">
              {[
                "Pendaftaran gratis tanpa biaya langganan",
                "Alamat pengiriman tersimpan otomatis",
                "Dashboard lengkap khusus seller terverifikasi",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <FiCheckCircle className="text-emerald-400 flex-shrink-0 text-sm" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 p-7 sm:p-10 flex items-center">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-6">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18221D]">
                Buat Akun Petopia
              </h1>
              <p className="text-sm text-[#607569] mt-1">
                Pilih peran akun dan lengkapi data diri Anda.
              </p>
            </div>

            {/* Role selector */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { value: "buyer", label: "Pembeli", icon: "🛒", desc: "Adopsi hewan & beli produk" },
                { value: "seller", label: "Penjual", icon: "🏪", desc: "Kelola toko & listing" },
              ].map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, role: r.value }))}
                  className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                    form.role === r.value
                      ? "border-emerald-600 bg-[#EEF6F0] shadow-xs"
                      : "border-[#E5ECE7] hover:border-emerald-300 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{r.icon}</span>
                    <p className="font-display font-bold text-sm text-[#18221D]">{r.label}</p>
                  </div>
                  <p className="text-xs text-[#607569] mt-1">{r.desc}</p>
                </button>
              ))}
            </div>

            {form.role === "seller" && (
              <div className="mb-5 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-2xl px-4 py-3 flex items-start gap-2.5">
                <FiInfo className="text-amber-600 text-base flex-shrink-0 mt-0.5" />
                <span>
                  Akun penjual perlu disetujui admin terlebih dahulu sebelum bisa login dan mulai berjualan.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4B6155] mb-1.5">
                  {form.role === "seller" ? "Nama Toko" : "Nama Lengkap"}
                </label>
                <div className="relative">
                  {form.role === "seller" ? (
                    <FiShoppingBag className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8B82]" />
                  ) : (
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8B82]" />
                  )}
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder={form.role === "seller" ? "Toko Hewan Sejahtera" : "Budi Santoso"}
                    required
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4B6155] mb-1.5">
                    Email
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8B82]" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="nama@email.com"
                      required
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4B6155] mb-1.5">
                    No. HP
                  </label>
                  <div className="relative">
                    <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8B82]" />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="08xxxxxxxxxx"
                      required
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4B6155] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8B82]" />
                  <input
                    type={showPw ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                    placeholder="Minimal 6 karakter"
                    required
                    className={`${inputCls} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    aria-label="Tampilkan password"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7B8B82] hover:text-[#18221D]"
                  >
                    {showPw ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4B6155] mb-1.5">
                  Konfirmasi Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8B82]" />
                  <input
                    type={showPw ? "text" : "password"}
                    value={form.confirm}
                    onChange={(e) => setForm((p) => ({ ...p, confirm: e.target.value }))}
                    placeholder="Ulangi password"
                    required
                    className={inputCls}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold py-3.5 rounded-2xl transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 text-sm mt-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />{" "}
                    Mendaftar...
                  </>
                ) : (
                  <>
                    Daftar Sekarang <FiArrowRight />
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-sm text-[#607569] mt-6">
              Sudah punya akun?{" "}
              <Link to="/login" className="text-emerald-700 font-bold hover:underline">
                Masuk di sini
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}