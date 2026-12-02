import Reveal from './Reveal.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { WHATSAPP_URL } from '../constants.js'
import orquideas from '../assets/orquideas.webp'
import buqueDoJardim from '../assets/buque-do-jardim.webp'
import buqueDeNoiva from '../assets/buque-de-noiva.webp'

const itens = [
  {
    num: '01',
    titulo: 'Orquídeas',
    texto: 'Phalaenopsis selecionadas, entregues em vasos de cerâmica artesanal. Sofisticação que dura semanas.',
    imagem: orquideas,
    alt: 'Orquídeas',
    largura: 800,
    altura: 800,
    lado: 'reveal-left',
    alternado: false,
  },
  {
    num: '02',
    titulo: 'Buquê do jardim',
    texto: 'Rosas inglesas, ranúnculos e ervilhas-de-cheiro envoltos em linho, com laço de cetim.',
    imagem: buqueDoJardim,
    alt: 'Buquê do jardim',
    largura: 800,
    altura: 1000,
    lado: 'reveal-right',
    alternado: true,
  },
  {
    num: '03',
    titulo: 'Buquê de noiva',
    texto: 'Rosas marfim e pêssego com lisianthus brancos e fita de seda. Para o dia mais especial.',
    imagem: buqueDeNoiva,
    alt: 'Buquê de noiva',
    largura: 800,
    altura: 1000,
    lado: 'reveal-left',
    alternado: false,
  },
]

export default function Colecao() {
  return (
    <section id="flores" className="colecao">
      <Reveal className="section-head">
        <p className="eyebrow text-primary">A coleção</p>
        <h2>Para cada momento</h2>
      </Reveal>
      <div className="colecao-list">
        {itens.map((item) => (
          <div key={item.num} className={item.alternado ? 'item alt' : 'item'}>
            <div className="item-inner">
              <Reveal
                as="img"
                className={`item-img ${item.lado}`}
                src={item.imagem}
                alt={item.alt}
                width={item.largura}
                height={item.altura}
                loading="lazy"
              />
              <Reveal className="item-text" style={{ transitionDelay: '.2s' }}>
                <span className="item-num">{item.num}</span>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
                <div className="mt6">
                  <a className="link eyebrow" href={WHATSAPP_URL} rel="noopener noreferrer">
                    <WhatsAppIcon /> Pedir este
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
