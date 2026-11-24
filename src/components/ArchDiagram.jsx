// 構成図を、データ(箱と矢印)から SVG で描く。箱は (c, r) の位置に置き、c は横(1.0 で箱1つ分より少し広い)、r は縦の段。
// 矢印は、横か縦にまっすぐ引く。段が違うときは、2つの箱のあいだの縦の線(みち)を通って折れる。
// 画面の読み上げには、SVG ではなく、矢印の一覧(視覚的には隠す文章)を使う。
const U = 120 // 横の1単位(px)
const ROW = 96 // 段の高さ(px)
const W = 112 // 箱の幅
const H = 52 // 箱の高さ
const ZW = 150 // 「領域」の箱の幅
const ZH = 84 // 「領域」の箱の高さ
const M = 14 // 余白

const size = (n) => (n.kind === 'zone' ? [ZW, ZH] : [W, H])

// 箱の左上の座標は、中心から求める(領域の箱は、大きいので、中心をそろえる)
function box(n) {
  const [w, h] = size(n)
  const cx = M + ZW / 2 + n.c * U
  const cy = M + ZH / 2 + n.r * ROW
  return { cx, cy, w, h, left: cx - w / 2, right: cx + w / 2, top: cy - h / 2, bottom: cy + h / 2 }
}

function route(a, b, crowded) {
  const A = box(a), B = box(b)
  if (Math.abs(A.cy - B.cy) < 1) {
    const dir = B.cx > A.cx ? 1 : -1
    const x1 = dir > 0 ? A.right : A.left, x2 = dir > 0 ? B.left : B.right
    // 同じ箱から折れて出る線(縦線)が中ほどを通るときは、番号を目的の箱の近くにずらす
    return { pts: [[x1, A.cy], [x2, B.cy]], label: [x1 + (x2 - x1) * (crowded ? 0.8 : 0.5), A.cy - 7] }
  }
  if (Math.abs(A.cx - B.cx) < 1) {
    const dir = B.cy > A.cy ? 1 : -1
    const y1 = dir > 0 ? A.bottom : A.top, y2 = dir > 0 ? B.top : B.bottom
    return { pts: [[A.cx, y1], [B.cx, y2]], label: [A.cx + 8, (y1 + y2) / 2], anchor: 'start' }
  }
  const dir = B.cx > A.cx ? 1 : -1
  const x1 = dir > 0 ? A.right : A.left, x2 = dir > 0 ? B.left : B.right
  const mx = (x1 + x2) / 2
  return { pts: [[x1, A.cy], [mx, A.cy], [mx, B.cy], [x2, B.cy]], label: [mx + (dir > 0 ? 5 : -5), (A.cy + B.cy) / 2 + 4], anchor: dir > 0 ? 'start' : 'end' }
}

export default function ArchDiagram({ spec, onGo }) {
  const byId = Object.fromEntries(spec.nodes.map((n) => [n.id, n]))
  const boxes = spec.nodes.map(box)
  const width = Math.max(...boxes.map((b) => b.right)) + M
  const height = Math.max(...boxes.map((b) => b.bottom)) + M
  const sameRow = (e) => byId[e.from].r === byId[e.to].r
  const crowded = (e) => spec.edges.some((o) => o !== e && !sameRow(o) && (o.from === e.from || o.to === e.to))
  const edges = spec.edges.map((e) => ({ ...e, ...route(byId[e.from], byId[e.to], sameRow(e) && crowded(e)) }))
  const text = (n) => [].concat(n.label).join(' ')

  return (
    <div className="arch-diagram">
      <p className="arch-hint" aria-hidden="true">図は、横にスクロールできます →</p>
      <div className="arch-scroll">
        <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} aria-hidden="true">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="context-stroke" />
            </marker>
          </defs>
          {edges.map((e, i) => (
            <g key={i} className={e.kind === 'auth' ? 'edge auth' : 'edge'}>
              <polyline points={e.pts.map((p) => p.join(',')).join(' ')} markerEnd="url(#arr)" />
              {e.text && (
                <text x={e.label[0]} y={e.label[1]} textAnchor={e.anchor ?? 'middle'}>
                  {[].concat(e.text).map((t, k) => <tspan key={k} x={e.label[0]} dy={k === 0 ? 0 : 14}>{t}</tspan>)}
                </text>
              )}
            </g>
          ))}
          {spec.nodes.map((n, i) => {
            const b = boxes[i]
            const lines = [].concat(n.label)
            const clickable = n.go && onGo
            const props = clickable
              ? { role: 'button', tabIndex: 0, onClick: () => onGo(n.go), onKeyDown: (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onGo(n.go) } } }
              : {}
            return (
              <g key={n.id} className={`node ${n.kind ?? ''}${clickable ? ' go' : ''}`} {...props} aria-hidden={clickable ? undefined : 'true'}>
                {clickable && <title>{`${lines.join(' ')}の図を見る`}</title>}
                <rect x={b.left} y={b.top} width={b.w} height={b.h} />
                {lines.map((l, k) => (
                  <text key={k} x={b.cx} y={b.cy + (k - (lines.length - 1) / 2) * 17 + 5} textAnchor="middle" className={k > 0 && n.kind !== 'zone' ? 'sub' : undefined}>{l}</text>
                ))}
              </g>
            )
          })}
        </svg>
      </div>
      <ol className="sr-only" aria-label="図の説明">
        {spec.edges.map((e, i) => (
          <li key={i}>{text(byId[e.from])} から {text(byId[e.to])} へ{e.text ? `(${[].concat(e.text).join('')})` : ''}</li>
        ))}
      </ol>
    </div>
  )
}
