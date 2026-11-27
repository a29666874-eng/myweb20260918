import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  CASE_STATUSES,
  CASE_TYPES,
  DOC_TEMPLATES,
  type CaseStatus,
  type CaseType,
  type DocItem,
  type LandCase,
} from './types'
import { loadCases, saveCases, uid } from './storage'

type View =
  | { name: 'list' }
  | { name: 'detail'; id: string }
  | { name: 'form'; id?: string }

type StatusFilter = '全部' | CaseStatus

const STATUS_FILTERS: StatusFilter[] = ['全部', ...CASE_STATUSES]

function statusClass(status: CaseStatus): string {
  if (status === '已完成') return 'done'
  if (status === '補件中') return 'warn'
  return ''
}

function docProgress(docs: DocItem[]): { done: number; total: number; pct: number } {
  const total = docs.length
  const done = docs.filter((d) => d.done).length
  return { done, total, pct: total === 0 ? 0 : Math.round((done / total) * 100) }
}

function makeDocs(type: CaseType): DocItem[] {
  return DOC_TEMPLATES[type].map((name) => ({ id: uid(), name, done: false }))
}

function sampleCases(): LandCase[] {
  const now = new Date().toISOString()
  return [
    {
      id: uid(),
      title: '王小明｜仁愛段買賣',
      caseNumber: '示例-1140312',
      type: '買賣過戶',
      office: '中正地政事務所',
      status: '準備中',
      notes: '這是示範案件，可自由刪除或修改。記得先核對印鑑證明有效期限。',
      docs: makeDocs('買賣過戶').map((d, i) => ({ ...d, done: i < 2 })),
      createdAt: now,
      updatedAt: now,
    },
  ]
}

export default function App() {
  const [cases, setCases] = useState<LandCase[]>([])
  const [ready, setReady] = useState(false)
  const [view, setView] = useState<View>({ name: 'list' })
  const [filter, setFilter] = useState<StatusFilter>('全部')

  useEffect(() => {
    const existing = loadCases()
    setCases(existing.length > 0 ? existing : sampleCases())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    saveCases(cases)
  }, [cases, ready])

  const filtered = useMemo(() => {
    const list =
      filter === '全部' ? cases : cases.filter((c) => c.status === filter)
    return [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  }, [cases, filter])

  const active = view.name !== 'list' && view.id
    ? cases.find((c) => c.id === view.id)
    : undefined

  function upsertCase(next: LandCase) {
    setCases((prev) => {
      const idx = prev.findIndex((c) => c.id === next.id)
      if (idx === -1) return [next, ...prev]
      const copy = [...prev]
      copy[idx] = next
      return copy
    })
  }

  function deleteCase(id: string) {
    setCases((prev) => prev.filter((c) => c.id !== id))
    setView({ name: 'list' })
  }

  function toggleDoc(caseId: string, docId: string) {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c
        return {
          ...c,
          updatedAt: new Date().toISOString(),
          docs: c.docs.map((d) =>
            d.id === docId ? { ...d, done: !d.done } : d,
          ),
        }
      }),
    )
  }

  if (!ready) return null

  if (view.name === 'form') {
    return (
      <div className="app-shell">
        <CaseForm
          initial={view.id ? cases.find((c) => c.id === view.id) : undefined}
          onCancel={() =>
            setView(view.id ? { name: 'detail', id: view.id } : { name: 'list' })
          }
          onSave={(saved) => {
            upsertCase(saved)
            setView({ name: 'detail', id: saved.id })
          }}
        />
      </div>
    )
  }

  if (view.name === 'detail' && active) {
    const progress = docProgress(active.docs)
    return (
      <div className="app-shell">
        <section className="panel">
          <div className="panel-header">
            <button type="button" className="back-btn" onClick={() => setView({ name: 'list' })}>
              返回
            </button>
            <div className="panel-actions">
              <button
                type="button"
                className="ghost-btn"
                onClick={() => setView({ name: 'form', id: active.id })}
              >
                編輯
              </button>
              <button
                type="button"
                className="danger-btn"
                onClick={() => {
                  if (confirm('確定刪除此案件？')) deleteCase(active.id)
                }}
              >
                刪除
              </button>
            </div>
          </div>

          <div className="detail-hero">
            <h1>{active.title}</h1>
            <p className="detail-sub">
              {active.type} · 文件 {progress.done}/{progress.total}
            </p>
          </div>

          <dl className="kv-grid">
            <div className="kv">
              <dt>狀態</dt>
              <dd>{active.status}</dd>
            </div>
            <div className="kv">
              <dt>案件編號</dt>
              <dd>{active.caseNumber || '尚未填寫'}</dd>
            </div>
            <div className="kv">
              <dt>事務所</dt>
              <dd>{active.office || '尚未填寫'}</dd>
            </div>
            <div className="kv">
              <dt>更新</dt>
              <dd>{formatDate(active.updatedAt)}</dd>
            </div>
          </dl>

          {active.notes ? <div className="notes-block">{active.notes}</div> : null}

          <p className="section-label">文件清單</p>
          <div className="doc-list">
            {active.docs.map((doc) => (
              <button
                key={doc.id}
                type="button"
                className={`doc-item${doc.done ? ' done' : ''}`}
                onClick={() => toggleDoc(active.id, doc.id)}
              >
                <span className="check" aria-hidden />
                <span className="doc-name">{doc.name}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <header className="brand-hero">
        <div className="brand-mark">
          <span aria-hidden />
          <div className="brand-name">地案簿</div>
        </div>
        <p className="brand-tagline">個人用地政案件追蹤與文件清單，先測流程再推廣。</p>
      </header>

      <p className="section-label">我的案件</p>
      <div className="filter-row" role="tablist" aria-label="依狀態篩選">
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={filter === s}
            className={`chip${filter === s ? ' active' : ''}`}
            onClick={() => setFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h2>還沒有案件</h2>
          <p>新增一筆，開始整理文件與進度。</p>
        </div>
      ) : (
        <div className="case-list">
          {filtered.map((item) => {
            const progress = docProgress(item.docs)
            return (
              <button
                key={item.id}
                type="button"
                className="case-row"
                onClick={() => setView({ name: 'detail', id: item.id })}
              >
                <div className="case-row-top">
                  <div>
                    <h2 className="case-title">{item.title}</h2>
                    <p className="case-meta">
                      {item.type}
                      {item.office ? ` · ${item.office}` : ''}
                    </p>
                  </div>
                  <span className={`status-dot ${statusClass(item.status)}`}>
                    {item.status}
                  </span>
                </div>
                <div className="progress-bar" aria-label={`文件完成 ${progress.pct}%`}>
                  <span style={{ width: `${progress.pct}%` }} />
                </div>
              </button>
            )
          })}
        </div>
      )}

      <button type="button" className="fab" onClick={() => setView({ name: 'form' })}>
        新增案件
      </button>
    </div>
  )
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('zh-TW', {
      timeZone: 'Asia/Taipei',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return iso.slice(0, 10)
  }
}

function CaseForm({
  initial,
  onCancel,
  onSave,
}: {
  initial?: LandCase
  onCancel: () => void
  onSave: (c: LandCase) => void
}) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [caseNumber, setCaseNumber] = useState(initial?.caseNumber ?? '')
  const [type, setType] = useState<CaseType>(initial?.type ?? '買賣過戶')
  const [office, setOffice] = useState(initial?.office ?? '')
  const [status, setStatus] = useState<CaseStatus>(initial?.status ?? '準備中')
  const [notes, setNotes] = useState(initial?.notes ?? '')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      alert('請填寫案件名稱')
      return
    }
    const now = new Date().toISOString()
    const typeChanged = initial && initial.type !== type
    onSave({
      id: initial?.id ?? uid(),
      title: trimmed,
      caseNumber: caseNumber.trim(),
      type,
      office: office.trim(),
      status,
      notes: notes.trim(),
      docs:
        initial && !typeChanged
          ? initial.docs
          : makeDocs(type),
      createdAt: initial?.createdAt ?? now,
      updatedAt: now,
    })
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <button type="button" className="back-btn" onClick={onCancel}>
          取消
        </button>
      </div>
      <div className="detail-hero">
        <h1>{initial ? '編輯案件' : '新增案件'}</h1>
        <p className="detail-sub">資料保存在此裝置瀏覽器，方便你先自己測試。</p>
      </div>

      <form className="form-stack" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">案件名稱</label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例如：林小姐｜繼承登記"
            autoFocus
          />
        </div>
        <div className="field">
          <label htmlFor="caseNumber">案件編號</label>
          <input
            id="caseNumber"
            value={caseNumber}
            onChange={(e) => setCaseNumber(e.target.value)}
            placeholder="地政所收件編號（可後補）"
          />
        </div>
        <div className="field">
          <label htmlFor="type">案件類型</label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value as CaseType)}
          >
            {CASE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="office">地政事務所</label>
          <input
            id="office"
            value={office}
            onChange={(e) => setOffice(e.target.value)}
            placeholder="例如：信義地政事務所"
          />
        </div>
        <div className="field">
          <label htmlFor="status">目前狀態</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as CaseStatus)}
          >
            {CASE_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="notes">備註</label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="補件期限、聯絡人、注意事項…"
          />
        </div>
        <div className="form-footer">
          <button type="button" className="ghost-btn" onClick={onCancel}>
            取消
          </button>
          <button type="submit" className="primary-btn">
            儲存
          </button>
        </div>
      </form>
    </section>
  )
}
