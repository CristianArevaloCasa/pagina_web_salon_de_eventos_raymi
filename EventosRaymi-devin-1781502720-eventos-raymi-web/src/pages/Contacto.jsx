import { useState } from 'react'
import IconBadge from '../components/IconBadge'
import FormSuccess from '../components/FormSuccess'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { CONTACT } from '../data'
import { whatsappUrl, EXTERNAL_LINK_PROPS } from '../lib/links'

const info = [
  { icon: 'pin', title: 'Dirección', value: CONTACT.address },
  { icon: 'phone', title: 'Teléfono', value: CONTACT.phone },
  { icon: 'mail', title: 'Correo', value: CONTACT.email },
  { icon: 'clock', title: 'Horario', value: CONTACT.hours },
]

export default function Contacto() {
  const [sent, setSent] = useState(false)

  return (
    <section className="grid min-h-screen lg:grid-cols-2">
      {/* Left info */}
      <div className="bg-navy-900 px-6 pb-16 pt-16 text-white sm:px-10 lg:px-16">
        <h1 className="font-serif text-4xl font-bold sm:text-5xl">Estamos aquí para ti</h1>
        <p className="mt-4 max-w-md text-white/60">
          Visítanos, escríbenos o llámanos. Estamos disponibles todos los días para ayudarte a
          planificar tu evento soñado.
        </p>

        <ul className="mt-10 space-y-6">
          {info.map((i) => (
            <li key={i.title} className="flex gap-4">
              <IconBadge name={i.icon} className="h-10 w-10 shrink-0 rounded-lg" iconClassName="h-5 w-5" />
              <div>
                <p className="text-sm font-semibold text-gold">{i.title}</p>
                <p className="text-sm text-white/70">{i.value}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 overflow-hidden rounded-xl border border-gold/30">
          <iframe
            title="Ubicación RAYMI"
            src="https://www.google.com/maps?q=San+Jer%C3%B3nimo+Andahuaylas+Apur%C3%ADmac+Per%C3%BA&output=embed"
            className="h-56 w-full"
            loading="lazy"
          />
        </div>
      </div>

      {/* Right form */}
      <div className="bg-white px-6 pb-16 pt-16 sm:px-10 lg:px-16">
        <h2 className="font-serif text-3xl font-bold text-navy">Envíanos un mensaje</h2>
        <p className="mt-2 text-sm text-navy-700/70">Te respondemos en menos de 24 horas</p>

        {sent ? (
          <FormSuccess
            title="¡Mensaje enviado!"
            message="Gracias por escribirnos. Te contactaremos pronto."
          />
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
            className="mt-8 space-y-5"
          >
            <div>
              <label className="field-label">Nombre completo</label>
              <input className="field-input" placeholder="Tu nombre y apellido" required />
            </div>
            <div>
              <label className="field-label">Correo electrónico</label>
              <input type="email" className="field-input" placeholder="tu@correo.com" required />
            </div>
            <div>
              <label className="field-label">Asunto</label>
              <select className="field-input">
                <option>Consulta sobre paquetes</option>
                <option>Disponibilidad de fechas</option>
                <option>Solicitar cotización</option>
                <option>Otro</option>
              </select>
            </div>
            <div>
              <label className="field-label">Mensaje adicional</label>
              <textarea rows="5" className="field-input" placeholder="Cuéntanos más sobre tu evento ...." required />
            </div>
            <button type="submit" className="btn-navy w-full">Enviar Mensaje</button>
          </form>
        )}

        <a
          href={whatsappUrl()}
          {...EXTERNAL_LINK_PROPS}
          className="mt-6 flex items-center justify-between rounded-xl border border-gray-200 bg-cream px-5 py-4"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white">
              <WhatsAppIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-navy">Chat por WhatsApp</p>
              <p className="text-xs text-navy-700/60">Respuesta más rápida</p>
            </div>
          </div>
          <span className="rounded-md bg-[#25D366] px-4 py-2 text-sm font-semibold text-white">
            Abrir chat
          </span>
        </a>
      </div>
    </section>
  )
}
