import { useEffect, useState } from 'react'

const DOCS = [
  '身分證正反面影本',
  '印鑑證明',
  '土地／建物所有權狀',
  '買賣契約書',
  '稅單（土增稅／契稅）',
] as const

export default function App() {
  const [ready, setReady] = useState(false)
  const [checked, setChecked] = useState<boolean[]>(() =>
    DOCS.map((_, i) => i < 2),
  )

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const done = checked.filter(Boolean).length
  const pct = Math.round((done / DOCS.length) * 100)

  function toggle(index: number) {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)))
  }

  function scrollToDemo() {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className={`page${ready ? ' is-ready' : ''}`}>
      <section className="hero" aria-label="地案簿首頁">
        <div className="hero-media" aria-hidden>
          <img
            src={`${import.meta.env.BASE_URL}hero.jpg`}
            alt=""
            className="hero-photo"
          />
          <div className="hero-veil" />
        </div>

        <div className="hero-copy">
          <p className="brand">地案簿</p>
          <h1 className="headline">
            把每一次送件，
            <br />
            收成清楚的節奏。
          </h1>
          <p className="lede">
            為地政流程而做的個人手札——案件、文件、進度，一眼就懂。
          </p>
          <div className="cta-row">
            <button type="button" className="cta-primary" onClick={scrollToDemo}>
              體驗示範
            </button>
            <a className="cta-ghost" href="#story">
              了解設計
            </a>
          </div>
        </div>
      </section>

      <section className="story" id="story">
        <p className="eyebrow">簡單，卻認真對待每一筆</p>
        <h2 className="story-title">不堆功能。先把「文件齊了沒」說清楚。</h2>
        <p className="story-body">
          地政事務所的往返，常常卡在缺一份證明、少一枚印鑑。地案簿用最少的介面，
          幫你把準備工作收斂成一條可勾選的清單——先測給自己用，再決定怎麼推廣。
        </p>
      </section>

      <section className="demo" id="demo">
        <div className="demo-visual" aria-hidden>
          <img
            src={`${import.meta.env.BASE_URL}desk.jpg`}
            alt=""
            className="desk-photo"
          />
        </div>

        <div className="demo-panel">
          <div className="demo-head">
            <p className="demo-kicker">示範案件</p>
            <h3 className="demo-name">王小明｜仁愛段買賣過戶</h3>
            <p className="demo-meta">中正地政事務所 · 準備中</p>
          </div>

          <div className="meter" aria-label={`文件完成 ${pct}%`}>
            <div className="meter-track">
              <span style={{ width: `${pct}%` }} />
            </div>
            <p className="meter-label">
              已備妥 {done} / {DOCS.length}
            </p>
          </div>

          <ul className="doc-list">
            {DOCS.map((name, index) => {
              const on = checked[index]
              return (
                <li key={name}>
                  <button
                    type="button"
                    className={`doc-row${on ? ' is-on' : ''}`}
                    onClick={() => toggle(index)}
                    aria-pressed={on}
                  >
                    <span className="box" aria-hidden />
                    <span className="doc-label">{name}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          <p className="demo-note">點一下即可勾選。這頁只做體驗，資料不會上傳。</p>
        </div>
      </section>

      <footer className="foot">
        <p className="foot-brand">地案簿</p>
        <p className="foot-line">個人測試版 · 為下一次送件留一點餘裕</p>
      </footer>
    </div>
  )
}
