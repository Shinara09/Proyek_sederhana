import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer flex flex-col md:flex-row items-center justify-between p-4 mt-12 bg-base-200 text-base-content rounded-box">
      {/* Kiri: Logo + Copyright */}
      <aside className="flex items-center gap-2">
        <span className="font-semibold text-lg">MyLanding</span>
        <p>© {new Date().getFullYear()}</p>
      </aside>

      {/* Kanan: Navigasi */}
      <nav className="flex gap-4 mt-2 md:mt-0">
        <Link className="link link-hover" to="/about">Tentang</Link>
        <a className="link link-hover" href="#contact">Kontak</a>
      </nav>
    </footer>
  );
}
