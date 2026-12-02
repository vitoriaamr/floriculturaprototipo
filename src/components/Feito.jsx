import Petals from './Petals.jsx'
import Reveal from './Reveal.jsx'
import feitoAMao from '../assets/feito-a-mao.webp'

export default function Feito() {
  return (
    <section id="feito" className="feito">
      <Petals count={9} seed={5} />
      <div className="feito-grid">
        <Reveal
          as="img"
          className="feito-img reveal-zoom"
          src={feitoAMao}
          alt="Buquê artesanal de rosas e ranúnculos"
          width={840}
          height={1050}
          loading="lazy"
        />
        <Reveal className="reveal-right">
          <p className="eyebrow text-primary">Feito à mão</p>
          <h2>Sem pressa, com carinho</h2>
          <p className="lead">Trabalhamos com produtores locais e flores de estação. Cada arranjo é montado no dia da entrega, embrulhado em papel de seda e fita de cetim.</p>
          <div className="stats">
            <div><div className="stat-n">12</div><div className="eyebrow stat-l">anos</div></div>
            <div><div className="stat-n">40+</div><div className="eyebrow stat-l">variedades</div></div>
            <div><div className="stat-n">24h</div><div className="eyebrow stat-l">entrega</div></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
