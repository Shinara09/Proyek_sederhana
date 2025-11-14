// src/pages/About.jsx
export default function About() {
  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content flex-col md:flex-row gap-8 md:gap-12">
          <div className="avatar">
            <div className="w-36 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <img
                src="src/WhatsApp Image 2025-09-26 at 10.51.38.jpeg"
                alt="Shinara Fajar Amelia"
              />
            </div>
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Shinara Fajar Amelia
            </h1>
            <p className="mt-2 opacity-80">
              Siswi SMKN 1 Purwosari — Rekayasa Perangkat Lunak
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="#contact" className="btn btn-primary">
                Hubungi Saya
              </a>
              <a href="#projects" className="btn btn-outline">
                Lihat Proyek
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTAINER */}
      <div className="container mx-auto px-4 py-8 space-y-12">
        {/* BIO */}
        <section id="bio" className="card bg-base-200">
          <div className="card-body">
            <h2 className="card-title">Tentang Saya</h2>
            <p className="opacity-90">
              Halo, saya <span className="font-medium">Shinara Fajar Amelia</span>,
              siswi SMKN 1 Purwosari jurusan RPL. Saat ini saya masih dalam tahap
              belajar mengenai <span className="font-medium">Database</span>,{" "}
              <span className="font-medium">Laravel</span>, dan{" "}
              <span className="font-medium">ReactJS</span>. Saya tertarik untuk
              terus mengembangkan keterampilan dalam pemrograman web dan
              membangun proyek sederhana sebagai latihan.
            </p>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="card bg-base-200">
          <div className="card-body">
            <h3 className="card-title">Skills Dasar</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "HTML & CSS",
                "JavaScript Dasar",
                "ReactJS (Pemula)",
                "Laravel (Pemula)",
                "Database (MySQL)",
              ].map((s) => (
                <span key={s} className="badge badge-outline">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="grid md:grid-cols-2 gap-4">
          {[
            {
              title: "Aplikasi Toko Sederhana",
              desc: "Belajar CRUD sederhana menggunakan Laravel dan MySQL.",
              tag: ["Laravel", "MySQL", "CRUD"],
            },
            {
              title: "Website Portofolio",
              desc: "Website pribadi untuk menampilkan profil dan karya.",
              tag: ["ReactJS", "Tailwind", "DaisyUI"],
            },
          ].map((p, i) => (
            <article key={i} className="card bg-base-200">
              <div className="card-body">
                <h4 className="card-title">{p.title}</h4>
                <p className="opacity-85">{p.desc}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {p.tag.map((t) => (
                    <span key={t} className="badge badge-outline">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* CONTACT */}
        <section id="contact" className="card bg-base-200">
          <div className="card-body">
            <h3 className="card-title">Kontak</h3>
            <p className="opacity-80">
              Jika ingin mengenal lebih jauh atau ingin berbagi pengalaman,
              silakan hubungi saya melalui:
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="mailto:shinarafajaramelia49@gmail.com"
                className="btn btn-primary"
              >
                Email
              </a>
              <a
                href="https://wa.me/6285649942895"
                target="_blank"
                className="btn btn-outline"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
