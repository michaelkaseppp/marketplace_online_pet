import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FiEye,
  FiEyeOff,
  FiMail,
  FiLock,
  FiShield,
  FiCheckCircle,
  FiArrowRight,
  FiArrowLeft,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import toast from "react-hot-toast";

const LOGIN_VIDEOS = [
  {
    src: "/videos/slide1.mp4",
    badge: "Momen Hangat",
    title: "Teman Setia di Setiap Aktivitas",
    desc: "Lanjutkan pencarian sahabat berbulu impian Anda bersama komunitas terpercaya.",
  },
  {
    src: "/videos/slide2.mp4",
    badge: "Gaya Hidup Aktif",
    title: "Sehat & Ceria Setiap Hari",
    desc: "Pantau status pesanan dan riwayat adopsi hewan peliharaan langsung dari akun Anda.",
  },
  {
    src: "/videos/slide3.mp4",
    badge: "Seller Terverifikasi",
    title: "Kualitas & Kesehatan Terjamin",
    desc: "Setiap penjual telah melalui verifikasi admin demi keamanan transaksi.",
  },
  {
    src: "/videos/slide4.mp4",
    badge: "Kebutuhan Lengkap",
    title: "Pakan & Perlengkapan Terbaik",
    desc: "Belanja kebutuhan nutrisi dan aksesori hewan dengan harga yang transparan.",
  },
  {
    src: "/videos/slide5.mp4",
    badge: "Dashboard Terpadu",
    title: "Kelola Toko & Pesanan Mudah",
    desc: "Akses cepat ke katalog, keranjang belanja, hingga dashboard penjualan.",
  },
];

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0);
  const slideVideoRef = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSelectSlide = (idx) => {
    setSlideProgress(0);
    setActiveSlide(idx);
  };

  const handlePrevSlide = () => {
    setSlideProgress(0);
    setActiveSlide((prev) => (prev - 1 + LOGIN_VIDEOS.length) % LOGIN_VIDEOS.length);
  };

  const handleNextSlide = () => {
    setSlideProgress(0);
    setActiveSlide((prev) => (prev + 1) % LOGIN_VIDEOS.length);
  };

  useEffect(() => {
    if (slideVideoRef.current) {
      slideVideoRef.current.currentTime = 0;
      slideVideoRef.current.play().catch(() => {});
    }
  }, [activeSlide]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Selamat datang, ${user.name}! 🐾`);
      if (user.role === "admin") navigate("/admin/dashboard");
      else if (user.role === "seller") navigate("/seller/dashboard");
      else navigate("/");
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Login gagal";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const currentSlide = LOGIN_VIDEOS[activeSlide];

  return (
    <div className="min-h-screen bg-[#F2F7F4] flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-[#E5ECE7] shadow-[0_24px_60px_-18px_rgba(6,78,59,0.16)] overflow-hidden grid lg:grid-cols-12">
        {/* Brand & Video Panel */}
        <div className="lg:col-span-5 bg-[#0B1E17] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden min-h-[470px]">
          {/* Background Video (Diputar penuh sesuai durasi asli via onEnded) */}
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
            className="absolute inset-0 w-full h-full object-cover object-center opacity-50 pointer-events-none"
          />

          {/* Emerald Dark Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0A1C15]/80 via-[#0F241D]/50 to-[#07140F]/92 pointer-events-none"
          />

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

            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-white/10 backdrop-blur-xs px-3 py-1 rounded-full mb-4">
              <FiShield /> Ekosistem Aman &amp; Terpercaya
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight mb-3 drop-shadow-xs">
              Selamat Datang Kembali di Petopia
            </h2>
            <p className="text-sm text-[#D1E3D9] leading-relaxed">
              Masuk untuk melanjutkan adopsi hewan peliharaan, melacak pesanan, atau mengelola toko Anda.
            </p>
          </div>

          <div className="relative z-10 mt-10">
            {/* Slide Info & Controls */}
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

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-1.5">
                  {LOGIN_VIDEOS.map((slide, idx) => (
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

            <div className="space-y-2.5 pt-4 border-t border-white/15 text-xs text-[#D5E6DD]">
              {[
                "Seller terverifikasi admin sebelum berjualan",
                "Ulasan dan rating transparan dari pembeli",
                "Pantau status pengiriman langsung dari akun",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <FiCheckCircle className="text-emerald-400 flex-shrink-0 text-sm" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form Panel */}
        <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-7">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18221D]">
                Masuk ke Akun
              </h1>
              <p className="text-sm text-[#607569] mt-1.5">
                Masukkan email dan password yang sudah terdaftar.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4B6155] mb-2">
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
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#FAFBF9] border border-[#DCE6DF] focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4B6155] mb-2">
                  Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7B8B82]" />
                  <input
                    type={showPw ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                    placeholder="Masukkan password"
                    required
                    className="w-full pl-11 pr-12 py-3.5 rounded-2xl bg-[#FAFBF9] border border-[#DCE6DF] focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none text-sm transition-all"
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

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold py-3.5 rounded-2xl transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 text-sm"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />{" "}
                    Memproses...
                  </>
                ) : (
                  <>
                    Masuk Sekarang <FiArrowRight />
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-sm text-[#607569] mt-7">
              Belum punya akun?{" "}
              <Link to="/register" className="text-emerald-700 font-bold hover:underline">
                Daftar gratis
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}