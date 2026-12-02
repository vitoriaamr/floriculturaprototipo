import WhatsAppIcon from './WhatsAppIcon.jsx'
import { WHATSAPP_URL } from '../constants.js'

export default function ZapFab() {
  return (
    <a className="zap-fab" href={WHATSAPP_URL} aria-label="Falar no WhatsApp" rel="noopener noreferrer">
      <WhatsAppIcon />
    </a>
  )
}
