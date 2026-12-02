import WhatsAppIcon from './WhatsAppIcon.jsx'
import { WHATSAPP_URL } from '../constants.js'

export default function Footer() {
  return (
    <footer>
      <div className="foot-grid">
        <div>
          <p className="foot-logo">Ateliê Pétala</p>
          <p className="foot-about">Floricultura artesanal desde 2014. Flores frescas, compostas à mão, todos os dias.</p>
        </div>
        <div className="foot-col">
          <p className="eyebrow">Visite</p>
          <p>Rua das Camélias, 128</p>
          <p>Jardins · São Paulo</p>
          <p className="mt3">Seg a Sáb · 8h às 19h</p>
        </div>
        <div className="foot-col">
          <p className="eyebrow">Contato</p>
          <a href={WHATSAPP_URL} rel="noopener noreferrer">
            <WhatsAppIcon /> (11) 99999-9999
          </a>
          <p className="mt3">@ateliepetala</p>
        </div>
      </div>
      <p className="copy">© 2026 Ateliê Pétala</p>
    </footer>
  )
}
