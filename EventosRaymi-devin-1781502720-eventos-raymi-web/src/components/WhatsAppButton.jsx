import WhatsAppIcon from './WhatsAppIcon'
import { whatsappUrl, EXTERNAL_LINK_PROPS } from '../lib/links'

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      {...EXTERNAL_LINK_PROPS}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
      aria-label="Chatear por WhatsApp"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
