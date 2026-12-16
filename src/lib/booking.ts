export const salons = [
  { name: 'Charleroi', address: 'Grand Rue 208, 6000 Charleroi', phone: '+32 478 11 82 41', whatsapp: '32478118241' },
  { name: 'La Louvière', address: 'Rue Albert 1er 9, 7100 La Louvière', phone: '+32 487 51 23 40', whatsapp: '32487512340' },
] as const;

export const socials = [
  { name: 'Instagram', handle: '@niki_barber_shop', url: 'https://www.instagram.com/niki_barber_shop/' },
  { name: 'Facebook', handle: 'NIKI Barber Shop', url: 'https://www.facebook.com/nikibarbershop/' },
] as const;

export function salonNumber(salon: string) {
  return (salons.find(item => item.name === salon) ?? salons[0]).whatsapp;
}

export function quickWhatsappUrl(salon: string, language: Language = 'fr') {
  const message = language === 'en'
    ? `Hello NIKI Barber Shop ${salon}, I would like to book an appointment.`
    : `Bonjour NIKI Barber Shop ${salon}, je souhaite réserver un rendez-vous.`;
  return `https://wa.me/${salonNumber(salon)}?text=${encodeURIComponent(message)}`;
}
export type Language = 'fr' | 'en';

export const services = [
  {
    name: 'Coupe Signature & Styling',
    short: 'Coupe Signature',
    price: 25,
    detail: 'Une coupe sur mesure, une allure qui vous ressemble.',
    duration: '30 min',
    icon: 'scissors',
    en: { name: 'Signature Haircut & Styling', short: 'Signature Haircut', detail: 'A tailored cut and a look that feels unmistakably yours.', duration: '30 min' },
  },
  {
    name: 'Taille de Barbe Royale',
    short: 'Barbe Royale',
    price: 20,
    detail: 'Précision, serviette chaude et finitions impeccables.',
    duration: '25 min',
    icon: 'razor',
    en: { name: 'Royal Beard Sculpt', short: 'Royal Beard Sculpt', detail: 'Expert precision, a hot towel and immaculate finishing.', duration: '25 min' },
  },
  {
    name: 'Formule VIP Coupe + Barbe',
    short: 'L’Expérience VIP',
    price: 40,
    detail: 'Le rituel complet. L’excellence, sans compromis.',
    duration: '50 min',
    icon: 'crown',
    en: { name: 'The VIP Experience', short: 'The VIP Experience', detail: 'The complete ritual. Uncompromising excellence.', duration: '50 min' },
  },
  {
    name: 'Soin Visage & Masque Noir',
    short: 'Soin Visage',
    price: 15,
    detail: 'Un instant de fraîcheur. Une peau revitalisée.',
    duration: '20 min',
    icon: 'sparkles',
    en: { name: 'Facial Care & Black Mask', short: 'Facial Care', detail: 'A moment of freshness. Revitalised skin.', duration: '20 min' },
  },
  {
    name: 'Préparation Scène & Événements (VIP Artist Touch-Up)',
    short: 'Préparation Scène & Événements',
    price: null,
    detail: 'VIP Artist Touch-Up · Retouches privées pour artistes et événements.',
    duration: 'Sur mesure',
    icon: 'crown',
    en: { name: 'Stage & Event Prep (VIP Artist Touch-Up)', short: 'Stage & Event Prep', detail: 'VIP Artist Touch-Up · Private touch-ups for artists and events.', duration: 'Tailored to you' },
  },
] as const;

export type Service = (typeof services)[number];

export function localizedService(service: Service, language: Language) {
  return language === 'en' ? service.en : service;
}

export function whatsappUrl(salon: string, service: string, day: string, time: string, language: Language = 'fr') {
  const selected = services.find(item => item.name === service || item.en.name === service);
  const serviceName = selected ? localizedService(selected, language).name : service;
  const message = language === 'en'
    ? `Hello NIKI BARBER SHOP! I would like to book an appointment at your ${salon} salon for ${serviceName}, on ${day} at ${time}. Could you please confirm availability? Thank you!`
    : `Bonjour NIKI BARBER SHOP ! Je souhaite réserver au salon de ${salon} pour ${serviceName}, le ${day} à ${time}. Pouvez-vous me confirmer la disponibilité ? Merci !`;
  return `https://wa.me/${salonNumber(salon)}?text=${encodeURIComponent(message)}`;
}

export function servicePrice(price: number | null, language: Language = 'fr') {
  if (price !== null) return `${price}€`;
  return language === 'en' ? 'Custom Quote' : 'Sur Devis';
}
