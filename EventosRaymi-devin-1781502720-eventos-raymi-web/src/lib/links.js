import { CONTACT } from '../data'

export const whatsappUrl = (text) =>
  `https://wa.me/${CONTACT.phoneRaw}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const telUrl = () => `tel:${CONTACT.phoneRaw}`

export const mailtoUrl = () => `mailto:${CONTACT.email}`

export const EXTERNAL_LINK_PROPS = {
  target: '_blank',
  rel: 'noopener noreferrer',
}
