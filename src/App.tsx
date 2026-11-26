import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import "./index.css";

const services = [
  {
    title: "不動產買賣過戶",
    body: "協助買賣雙方備齊文件、申報稅費與完成移轉登記，讓交易流程清楚可控。",
  },
  {
    title: "繼承與贈與登記",
    body: "處理遺產分割、贈與移轉與相關稅務申報，降低程序遺漏與往返奔波。",
  },
  {
    title: "抵押權設定與塗銷",
    body: "配合銀行與債權流程，辦理設定、變更與塗銷，縮短放款與結案時間。",
  },
  {
    title: "地政與產權諮詢",
    body: "釐清權狀內容、地籍現況與常見風險，協助您在簽約前先做好判斷。",
  },
];

const values = [
  {
    title: "程序透明",
    body: "每個步驟會先說明文件、時程與費用，減少臨時追加與資訊落差。",
  },
  {
    title: "細節控管",
    body: "從權狀核對、稅費試算到送件追蹤，以檢查清單降低漏件風險。",
  },
  {
    title: "在地回應",
    body: "熟悉地政機關實務節奏，能依案件情況提供清楚、可執行的下一步。",
  },
];

const steps = [
  {
    title: "初步諮詢",
    body: "說明案件背景與目標，我們會先判斷可行路徑與必要文件。",
  },
  {
    title: "文件準備",
    body: "協助整理權狀、身分證明、稅務與銀行相關資料，並安排送件順序。",
  },
  {
    title: "登記完成",
    body: "追蹤案件進度至領件結案，並說明後續注意事項。",
  },
];

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState("");

  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    setStatus(`感謝 ${name || "您"}，訊息已留下（示範）。我們會盡快回覆。`);
    form.reset();
  };

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        跳至主要內容
      </a>

      <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
        <div className="container nav-inner">
          <a className="brand" href="#top" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-name">洪地政士事務所</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "關閉" : "選單"}
          </button>

          <nav
            id="site-menu"
            className={`nav-links${menuOpen ? " is-open" : ""}`}
            aria-label="主要選單"
          >
            <a href="#services" onClick={closeMenu}>
              服務項目
            </a>
            <a href="#about" onClick={closeMenu}>
              事務所理念
            </a>
            <a href="#process" onClick={closeMenu}>
              辦理流程
            </a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              預約諮詢
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-media" aria-hidden="true">
            <img
              src={`${import.meta.env.BASE_URL}images/hero.jpg`}
              alt=""
              width={2400}
              height={1600}
              fetchPriority="high"
            />
          </div>
          <div className="hero-content">
            <p className="hero-brand">洪地政士事務所</p>
            <h1 className="hero-title">把每一筆土地與房屋手續，辦得清楚安心</h1>
            <p className="hero-lead">
              專責不動產過戶、繼承登記與抵押相關案件，陪您把複雜程序整理成可執行的下一步。
            </p>
            <div className="hero-actions">
              <a className="btn" href="#contact">
                立即諮詢
              </a>
              <a className="btn btn-ghost" href="#services">
                了解服務
              </a>
            </div>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="container">
            <p className="section-kicker">SERVICES</p>
            <h2 className="section-title">我們協助處理的地政事務</h2>
            <p className="section-lead">
              從買賣過戶到繼承贈與，依案件類型整理文件與時程，讓流程更穩定。
            </p>
            <div className="service-list">
              {services.map((service, index) => (
                <article
                  className="service-item"
                  key={service.title}
                  data-reveal
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <span className="service-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="container about-grid">
            <div className="about-copy">
              <p className="section-kicker">ABOUT</p>
              <h2 className="section-title">以清楚溝通，守護產權交接的每個環節</h2>
              <p className="section-lead">
                洪地政士事務所專注不動產登記實務。我們相信，好的地政服務不只是送件，而是讓當事人理解每一步在做什麼。
              </p>
              <div className="about-points">
                {values.map((value) => (
                  <article key={value.title}>
                    <h3>{value.title}</h3>
                    <p>{value.body}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="about-visual">
              <img
                src={`${import.meta.env.BASE_URL}images/office.jpg`}
                alt="明亮的現代辦公空間"
                width={1600}
                height={1201}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="section steps" id="process">
          <div className="container">
            <p className="section-kicker">PROCESS</p>
            <h2 className="section-title">三個步驟，開始辦理</h2>
            <p className="section-lead">
              先釐清需求，再備齊文件，最後完成登記與交接。
            </p>
            <div className="step-rail">
              {steps.map((step, index) => (
                <article
                  className="step"
                  key={step.title}
                  data-reveal
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <span className="step-number">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="container">
            <p className="section-kicker">CONTACT</p>
            <h2 className="section-title">預約諮詢</h2>
            <p className="section-lead">
              留下案件類型與方便聯繫的方式，我們會盡快與您確認細節。
            </p>

            <div className="contact-layout">
              <div>
                <dl className="contact-facts">
                  <div>
                    <dt>電話</dt>
                    <dd>02-1234-5678（範例）</dd>
                  </div>
                  <div>
                    <dt>LINE</dt>
                    <dd>@hongland（範例）</dd>
                  </div>
                  <div>
                    <dt>服務時間</dt>
                    <dd>週一至週五 09:00–18:00</dd>
                  </div>
                  <div>
                    <dt>地址</dt>
                    <dd>台北市（請替換為實際門市地址）</dd>
                  </div>
                </dl>
                <p className="contact-note">
                  目前頁面中的電話、LINE 與地址為示範資料，確認後即可替換成事務所真實資訊。
                </p>
              </div>

              <form className="contact-form" onSubmit={onSubmit}>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="name">姓名</label>
                    <input id="name" name="name" required placeholder="您的姓名" />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">電話</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="09xx-xxx-xxx"
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="topic">案件類型</label>
                  <select id="topic" name="topic" defaultValue="買賣過戶">
                    <option>買賣過戶</option>
                    <option>繼承登記</option>
                    <option>贈與登記</option>
                    <option>抵押權設定／塗銷</option>
                    <option>其他諮詢</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="message">案件說明</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="請簡述現況、預計時程或想確認的問題"
                  />
                </div>
                <button className="btn" type="submit">
                  送出諮詢
                </button>
                <p className="form-status" role="status" aria-live="polite">
                  {status}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            <strong>洪地政士事務所</strong>
          </p>
          <p>© {new Date().getFullYear()} Hong Land Administration Office</p>
        </div>
      </footer>
    </div>
  );
}
