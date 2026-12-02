const nomes = [
  'Rosas inglesas',
  'Orquídeas',
  'Ranúnculos',
  'Lisianthus',
  'Tulipas',
  'Ervilhas-de-cheiro',
  'Hortênsias',
  'Gérberas',
  'Lírios',
  'Astromélias',
  'Eucalipto',
  'Gipsófilas',
  'Copos-de-leite',
  'Anêmonas',
]

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].flatMap((rodada) =>
          nomes.map((nome) => (
            <span key={`${rodada}-${nome}`}>
              {nome}
              <i className="bloom"></i>
            </span>
          ))
        )}
      </div>
    </div>
  )
}
