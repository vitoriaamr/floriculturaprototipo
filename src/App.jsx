import Hero from './components/Hero.jsx'
import Essence from './components/Essence.jsx'
import Colecao from './components/Colecao.jsx'
import Marquee from './components/Marquee.jsx'
import Feito from './components/Feito.jsx'
import Visite from './components/Visite.jsx'
import Footer from './components/Footer.jsx'
import ZapFab from './components/ZapFab.jsx'

export default function App() {
  return (
    <div className="wrap">
      <main>
        <Hero />
        <Essence />
        <Colecao />
        <Marquee />
        <Feito />
        <Visite />
      </main>
      <Footer />
      <ZapFab />
    </div>
  )
}
