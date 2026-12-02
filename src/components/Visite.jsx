import Reveal from './Reveal.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { WHATSAPP_URL } from '../constants.js'
import mini from '../assets/mini.webp'

export default function Visite() {
  return (
    <section id="visite" className="visite">
      <div className="visite-grid">
        <Reveal className="reveal-left">
          <p className="eyebrow text-primary">Visite-nos</p>
          <h2>Vamos criar algo lindo juntos?</h2>
          <div className="info">
            <p><span className="eyebrow">Endereço</span>Rua das Camélias, 128 — Jardins, São Paulo</p>
            <p><span className="eyebrow">Horário</span>Seg a Sáb, 8h às 19h</p>
            <p><span className="eyebrow">WhatsApp</span>(11) 99999-9999</p>
          </div>
          <div className="mt8">
            <a className="link big eyebrow" href={WHATSAPP_URL} rel="noopener noreferrer">
              <WhatsAppIcon /> Chamar no WhatsApp
            </a>
          </div>
        </Reveal>
        <Reveal className="map-box reveal-right">
          <iframe
            title="Mapa do Ateliê Pétala"
            loading="lazy"
            referrerPolicy="no-referrer"
            src="https://www.google.com/maps?q=Jardins,+S%C3%A3o+Paulo&output=embed"
          ></iframe>
          <img className="mini" src={mini} alt="" aria-hidden="true" width={256} height={256} loading="lazy" />
        </Reveal>
      </div>
    </section>
  )
}
