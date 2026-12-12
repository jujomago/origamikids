import WhatsAppIcon from './WhatsAppIcon'
import { trackWhatsApp } from '../lib/analytics'
import { WA_GENERAL_LINK } from '../lib/whatsapp'

export default function WhatsAppFloat() {
  return (
    <a
      href={WA_GENERAL_LINK}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsApp('float', 'general')}
      aria-label="Inscríbete al taller por WhatsApp"
      className="group fixed bottom-4 right-4 z-50 inline-flex h-14 w-14 items-center justify-center gap-2.5 rounded-full bg-leaf-deep p-0 text-white shadow-[0_18px_35px_-12px_rgba(27,110,71,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#175f3d] focus-visible:outline-offset-4 sm:bottom-6 sm:right-6 sm:h-auto sm:w-auto sm:px-5 sm:py-4"
    >
      <span
        className="absolute inset-0 -z-10 rounded-full bg-leaf animate-pulse-ring"
        aria-hidden="true"
      />
      <span className="relative grid h-7 w-7 place-items-center">
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </span>
      <span className="hidden text-sm font-extrabold sm:inline">Inscríbete</span>
    </a>
  )
}
