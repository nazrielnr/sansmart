import { useEffect, useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowRight01Icon,
  Call02Icon,
  Cancel01Icon,
  Home01Icon,
  Location01Icon,
  MinusSignIcon,
  Menu01Icon,
  Tick02Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import {
  DURATION_LABEL,
  EXTRA_PER_KM,
  MAX_DISTANCE_KM,
  PACKAGES,
  PHONE_DISPLAY,
  PROGRAMS,
  waLink,
  type Duration,
  type PackageSize,
} from "./data";

const rp = (k: number) => `Rp ${(k * 1000).toLocaleString("id-ID")}`;
const REGISTER_MSG = "Halo Sansan, saya ingin mendaftar les di SanSmart Learning.";

function useScrollState(ids: string[]) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);
  return { active, scrolled };
}

const NAV_IDS = ["harga", "hitung", "ketentuan"];

function Header() {
  const [open, setOpen] = useState(false);
  const { active, scrolled } = useScrollState(NAV_IDS);
  const links = [
    ["#harga", "Harga"],
    ["#hitung", "Hitung biaya"],
    ["#ketentuan", "Ketentuan"],
  ];
  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-in">
        <a href="#top" className="brand">
          <img src="/logo.jpg" alt="" width={44} height={44} />
          <span>SanSmart Learning</span>
        </a>
        <nav className={open ? "open" : ""} aria-label="Navigasi utama">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={active === href.slice(1) ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="btn btn-primary btn-sm" href={waLink(REGISTER_MSG)} target="_blank" rel="noopener noreferrer">
            Daftar
          </a>
        </nav>
        <button
          className="menu-btn"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={24} />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-in">
        <div>
          <p className="eyebrow">
            <HugeiconsIcon icon={Location01Icon} size={18} /> Les privat &amp; kelompok · Area Kudus
          </p>
          <h1>SanSmart Learning</h1>
          <p className="from">
            Mulai dari <strong>7K</strong>/pertemuan
          </p>
          <p className="free">Gratis biaya pendaftaran!</p>
          <div className="actions">
            <a className="btn btn-primary" href={waLink(REGISTER_MSG)} target="_blank" rel="noopener noreferrer">
              <HugeiconsIcon icon={WhatsappIcon} size={20} /> Daftar via WhatsApp
            </a>
            <a className="btn btn-outline" href="#harga">
              Lihat harga <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
            </a>
          </div>
        </div>
        <img className="hero-logo" src="/logo.jpg" alt="Logo SanSmart.Learning" width={360} height={360} />
      </div>
      <div className="container">
        <ul className="packs">
          {PACKAGES.map((n) => (
            <li key={n}>
              <span className="tick">
                <HugeiconsIcon icon={Tick02Icon} size={22} strokeWidth={2.2} />
              </span>
              <span>
                Paket 1 bulan
                <b>{n} kali pertemuan</b>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section className="section" id="harga">
      <div className="container">
        <h2>Price list</h2>
        <p className="section-sub">Les privat &amp; semi privat. Harga per pertemuan.</p>
        <div className="price-table" role="table" aria-label="Daftar harga">
          <div className="pt-head" role="row">
            <span role="columnheader">Program</span>
            <span role="columnheader">{DURATION_LABEL.long}</span>
            <span role="columnheader">{DURATION_LABEL.short}</span>
          </div>
          {PROGRAMS.map((p) => (
            <div key={p.id} className={`pt-row ${p.color}`} role="row">
              <span className="pt-name" role="cell">
                <HugeiconsIcon icon={p.icon} size={28} />
                {p.name}
              </span>
              <span className="pt-price" role="cell" data-label={DURATION_LABEL.long}>
                <b>{p.prices.long}K</b>
                <small>/pertemuan</small>
              </span>
              <span className="pt-price" role="cell" data-label={DURATION_LABEL.short}>
                <b>{p.prices.short}K</b>
                <small>/pertemuan</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Calculator() {
  const [programId, setProgramId] = useState(PROGRAMS[0].id);
  const [duration, setDuration] = useState<Duration>("long");
  const [pack, setPack] = useState<PackageSize>(4);
  const [km, setKm] = useState(5);

  const program = PROGRAMS.find((p) => p.id === programId)!;
  const calc = useMemo(() => {
    const perMeet = program.prices[duration];
    const extraKm = Math.max(0, km - MAX_DISTANCE_KM);
    const extraPerMeet = extraKm * EXTRA_PER_KM;
    return { perMeet, extraKm, extraPerMeet, total: (perMeet + extraPerMeet) * pack };
  }, [program, duration, pack, km]);

  const message = `Halo Sansan, saya ingin daftar les ${program.name} (${DURATION_LABEL[duration]}), paket ${pack} pertemuan/bulan, jarak rumah sekitar ${km} km. Estimasi ${rp(calc.total)}/bulan.`;

  return (
    <section className="section tint" id="hitung">
      <div className="container calc">
        <div>
          <h2>Hitung biaya</h2>
          <p className="section-sub">
            Perkiraan biaya per bulan. Jumlah pasti dikonfirmasi lewat WhatsApp.
          </p>
        </div>
        <div className="calc-panel">
          <div className="fields">
            <label>
              <span>Program</span>
              <select value={programId} onChange={(e) => setProgramId(e.target.value)}>
                {PROGRAMS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend>Durasi</legend>
              <div className="seg">
                {(["long", "short"] as Duration[]).map((d) => (
                  <button key={d} type="button" aria-pressed={duration === d} onClick={() => setDuration(d)}>
                    {DURATION_LABEL[d]}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Paket per bulan</legend>
              <div className="seg">
                {PACKAGES.map((n) => (
                  <button key={n} type="button" aria-pressed={pack === n} onClick={() => setPack(n)}>
                    {n} pertemuan
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Jarak rumah tentor ke rumah siswa</legend>
              <div className="stepper">
                <button type="button" aria-label="Kurangi 1 km" onClick={() => setKm((k) => Math.max(1, k - 1))}>
                  <HugeiconsIcon icon={MinusSignIcon} size={20} />
                </button>
                <output aria-live="polite">
                  <b>{km}</b> km
                </output>
                <button type="button" aria-label="Tambah 1 km" onClick={() => setKm((k) => Math.min(30, k + 1))}>
                  <HugeiconsIcon icon={Add01Icon} size={20} />
                </button>
              </div>
              <div className="seg">
                {[3, 5, 8, 12, 15].map((d) => (
                  <button key={d} type="button" aria-pressed={km === d} onClick={() => setKm(d)}>
                    {d} km
                  </button>
                ))}
              </div>
              <small className={calc.extraKm > 0 ? "hint warn" : "hint"}>
                {calc.extraKm > 0
                  ? `Melebihi ${MAX_DISTANCE_KM} km: tambahan ${rp(EXTRA_PER_KM * calc.extraKm)} per pertemuan.`
                  : `Dalam batas ${MAX_DISTANCE_KM} km, tanpa biaya tambahan.`}
              </small>
            </fieldset>
          </div>

          <div className="result" aria-live="polite">
            <span className="result-label">Estimasi per bulan</span>
            <strong>{rp(calc.total)}</strong>
            <dl>
              <div>
                <dt>
                  {pack} × {rp(calc.perMeet)}
                </dt>
                <dd>{rp(calc.perMeet * pack)}</dd>
              </div>
              {calc.extraKm > 0 && (
                <div>
                  <dt>
                    Jarak +{calc.extraKm} km × {pack}
                  </dt>
                  <dd>{rp(calc.extraPerMeet * pack)}</dd>
                </div>
              )}
              <div>
                <dt>Biaya pendaftaran</dt>
                <dd>Gratis</dd>
              </div>
            </dl>
            <a className="btn btn-primary" href={waLink(message)} target="_blank" rel="noopener noreferrer">
              <HugeiconsIcon icon={WhatsappIcon} size={20} /> Kirim ke WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Terms() {
  return (
    <section className="section" id="ketentuan">
      <div className="container">
        <h2>Ketentuan</h2>
        <ul className="terms">
          <li>
            <HugeiconsIcon icon={Home01Icon} size={26} />
            <p>
              Jarak maksimal rumah tentor ke rumah siswa <b>{MAX_DISTANCE_KM} km</b>. Lebih dari itu{" "}
              <b>+{EXTRA_PER_KM}K/km</b>.
            </p>
          </li>
          <li>
            <HugeiconsIcon icon={Add01Icon} size={26} />
            <p>
              Paket 1 bulan: <b>4, 8, atau 12</b> kali pertemuan.
            </p>
          </li>
          <li>
            <HugeiconsIcon icon={Tick02Icon} size={26} />
            <p>
              <b>Gratis</b> biaya pendaftaran.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="daftar">
      <div className="container contact-in">
        <div>
          <h2>Info pendaftaran</h2>
          <p className="phone">
            <HugeiconsIcon icon={Call02Icon} size={22} /> {PHONE_DISPLAY} · Sansan
          </p>
        </div>
        <a className="btn btn-lime btn-lg" href={waLink(REGISTER_MSG)} target="_blank" rel="noopener noreferrer">
          <HugeiconsIcon icon={WhatsappIcon} size={22} /> Daftar via WhatsApp
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <span>SanSmart Learning · Les privat &amp; kelompok area Kudus</span>
        <span>
          <HugeiconsIcon icon={Home01Icon} size={16} /> Perumahan Megawon Indah
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#harga">
        Langsung ke harga
      </a>
      <Header />
      <main>
        <Hero />
        <Prices />
        <Calculator />
        <Terms />
        <Contact />
      </main>
      <Footer />
      <div className="mobile-bar">
        <a className="btn btn-primary" href={waLink(REGISTER_MSG)} target="_blank" rel="noopener noreferrer">
          <HugeiconsIcon icon={WhatsappIcon} size={20} /> Daftar via WhatsApp
        </a>
      </div>
    </>
  );
}
