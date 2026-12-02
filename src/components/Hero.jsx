import heroRoses from '../assets/hero-roses.webp'

export default function Hero() {
  return (
    <section className="hero">
      <img
        className="hero-roses"
        src={heroRoses}
        alt=""
        aria-hidden="true"
        width={1400}
        height={798}
        fetchPriority="high"
      />
      <div className="hero-fade" aria-hidden="true"></div>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-eyebrow eyebrow"><span></span> Floricultura desde 2014</div>
          <h1>Ateliê Pétala</h1>
          <p className="hero-sub">flores para dizer o que <br />as palavras não dizem.</p>
        </div>
      </div>
    </section>
  )
}
