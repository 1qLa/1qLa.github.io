import { works } from '../data/works'
import SectionTitle from './SectionTitle'
import WorkCard from './WorkCard'

// 作品は1列に並べる。画像や3Dのある作品は、広い画面で、画像と文章を左右に並べ、1つおきに左右を入れ替える。
export default function Works() {
  let withMedia = 0
  return (
    <section id="works">
      <SectionTitle>Works</SectionTitle>
      <div className="works-list">
        {works.map((w) => <WorkCard key={w.id} work={w} flip={w.media ? withMedia++ % 2 === 1 : false} />)}
      </div>
    </section>
  )
}
