import { useId, useRef, useState } from 'react'
import ArchDiagram from './ArchDiagram'
import InlineText from './InlineText'

// 構成図を、階層ごとに切り替えて見せる。最初は「全体」だけを見せ、領域の箱(または上のタブ)で、領域ごとの図に切り替える。
export default function ArchTabs({ arch }) {
  const uid = useId()
  const [current, setCurrent] = useState(arch.tabs[0].id)
  const refs = useRef({})
  const index = arch.tabs.findIndex((t) => t.id === current)
  const tab = arch.tabs[index]

  const onKeyDown = (e) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (move === undefined) return
    e.preventDefault()
    const next = arch.tabs[(index + move + arch.tabs.length) % arch.tabs.length]
    setCurrent(next.id)
    refs.current[next.id]?.focus()
  }

  return (
    <div className="arch">
      <p className="arch-title">構成図</p>
      <div className="arch-tabs" role="tablist" aria-label="構成図の切り替え" onKeyDown={onKeyDown}>
        {arch.tabs.map((t) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[t.id] = el }}
            role="tab"
            id={`${uid}-tab-${t.id}`}
            aria-selected={t.id === current}
            aria-controls={`${uid}-panel`}
            tabIndex={t.id === current ? 0 : -1}
            className={t.id === current ? 'arch-tab is-on' : 'arch-tab'}
            onClick={() => setCurrent(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="arch-panel" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${tab.id}`}>
        {tab.lead && <p className="arch-lead"><InlineText text={tab.lead} /></p>}
        <ArchDiagram key={tab.id} spec={tab.diagram} onGo={setCurrent} />
        {tab.notes && <ul className="arch-notes">{tab.notes.map((n, i) => <li key={i}><InlineText text={n} /></li>)}</ul>}
      </div>
      {arch.caption && <p className="arch-caption">{arch.caption}</p>}
    </div>
  )
}
