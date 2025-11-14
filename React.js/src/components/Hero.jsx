export default function Hero() {
  return (
    <section className="hero min-h-[60vh] bg-base-200 rounded-box">
      <div className="hero-content flex-col md:flex-row-reverse gap-8">
        {/* Gambar */}
        <img
          src="https://www.smkn1purwosari.sch.id/public/img/fav.png"
          alt="SMKN 1 Purwosari"
          className="max-w-sm rounded-lg shadow-2xl"
        />

        {/* Teks */}
        <div>
          <h1 className="text-5xl font-bold">Landing Page Sederhana</h1>
          <p className="py-6 text-lg opacity-80">SMKN 1 Purwosari</p>
          <a href="#contact" className="btn btn-primary">
            Coba Sekarang
          </a>
        </div>
      </div>
    </section>
  );
}
