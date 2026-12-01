import { lazy, Suspense, useEffect, useRef, useState } from 'react'

// Three.js は重いので、3D のスライドが必要になってから読み込む
const MomotaroScene = lazy(() => import('./MomotaroScene'))

// 作品の画像・動画を、1枚ずつ切り替えて見せる。自動では切り替えず、矢印・点・左右キー・スワイプで送る。
// 動画は音なしでくり返し、表示中のスライドで、画面に入っているときだけ再生する。一時停止ボタンで止められる
// (動きを減らす設定のときは、最初から止めておき、再生ボタンで動かす)。
export default function MediaSlides({ slides, label }) {
  const [index, setIndex] = useState(0)
  const [stopped, setStopped] = useState(matchMedia('(prefers-reduced-motion: reduce)').matches) // 一時停止ボタンで止めたか
  const box = useRef(null)
  const videos = useRef([])
  const visible = useRef(false)
  const touch = useRef(null)
  const go = (i) => setIndex((i + slides.length) % slides.length)

  const sync = () => {
    videos.current.forEach((v, i) => {
      if (!v) return
      if (i === index && visible.current && !stopped) v.play().catch(() => {})
      else v.pause()
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; sync() }, { threshold: 0.4 })
    observer.observe(box.current)
    return () => observer.disconnect()
  })
  useEffect(sync)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1) }
  }
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touch.current === null) return
    const dx = e.changedTouches[0].clientX - touch.current
    touch.current = null
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
  }

  return (
    <div
      className="media slides"
      ref={box}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((s, i) => (
        <div
          key={s.src}
          className={`slide${i === index ? ' is-on' : ''}${s.bg ? ` bg-${s.bg}` : ''}${s.inset ? ' inset' : ''}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} / ${slides.length}`}
          aria-hidden={i === index ? undefined : 'true'}
        >
          {s.kind === 'scene' ? (
            <Suspense fallback={<div className="media scene" role="img" aria-label={s.alt} />}>
              <MomotaroScene label={s.alt} />
            </Suspense>
          ) : s.kind === 'video' ? (
            <video
              ref={(el) => { videos.current[i] = el }}
              src={s.src}
              poster={s.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-label={s.alt}
              className={s.contain ? 'contain' : undefined}
            />
          ) : (
            <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" className={s.contain || s.inset ? 'contain' : undefined} />
          )}
          {s.caption && <p className="caption">{s.caption}</p>}
          {s.kind === 'video' && i === index && (
            <button type="button" className="slide-play" onClick={() => setStopped(!stopped)} aria-label={stopped ? '動画を再生' : '動画を一時停止'}>
              {stopped ? '▶ 再生' : 'Ⅱ 停止'}
            </button>
          )}
        </div>
      ))}
      {slides.length > 1 && (
        <>
          <button type="button" className="slide-btn prev" aria-label="前のスライド" onClick={() => go(index - 1)}><Chevron dir={-1} /></button>
          <button type="button" className="slide-btn next" aria-label="次のスライド" onClick={() => go(index + 1)}><Chevron dir={1} /></button>
          <div className="slide-dots">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                className={i === index ? 'is-on' : undefined}
                aria-label={`${i + 1}枚目を表示`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{`${index + 1} / ${slides.length}`}</p>
        </>
      )}
    </div>
  )
}

// 矢印は、文字だと上下の位置がフォントでずれるので、図形で描いてボタンの真ん中に置く
function Chevron({ dir }) {
  return (
    <svg viewBox="0 0 12 20" width="10" height="16" aria-hidden="true">
      <path d={dir > 0 ? 'M2 2 L10 10 L2 18' : 'M10 2 L2 10 L10 18'} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
    </svg>
  )
}
