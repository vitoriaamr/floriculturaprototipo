import Petals from './Petals.jsx'
import Reveal from './Reveal.jsx'

export default function Essence() {
  return (
    <section className="essence">
      <Petals count={10} seed={3} />
      <Reveal className="essence-inner">
        <p className="eyebrow">Nossa essência</p>
        <h2>“Cada flor carrega um gesto. Nós apenas cuidamos para que ele chegue inteiro.”</h2>
      </Reveal>
    </section>
  )
}
