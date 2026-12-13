export const WHATSAPP_NUMBER = '32400000000';
export const services = [
  { name: 'Coupe Signature & Styling', short: 'Coupe Signature', price: 25, detail: 'Une coupe sur mesure, une allure qui vous ressemble.', duration: '30 min', icon: 'scissors' },
  { name: 'Taille de Barbe Royale', short: 'Barbe Royale', price: 20, detail: 'Précision, serviette chaude et finitions impeccables.', duration: '25 min', icon: 'razor' },
  { name: 'Formule VIP Coupe + Barbe', short: 'L’Expérience VIP', price: 40, detail: 'Le rituel complet. L’excellence, sans compromis.', duration: '50 min', icon: 'crown' },
  { name: 'Soin Visage & Masque Noir', short: 'Soin Visage', price: 15, detail: 'Un instant de fraîcheur. Une peau revitalisée.', duration: '20 min', icon: 'sparkles' },
  { name: 'Préparation Scène & Événements (VIP Artist Touch-Up)', short: 'Préparation Scène & Événements', price: null, detail: 'VIP Artist Touch-Up · Retouches privées pour artistes et événements.', duration: 'Sur mesure', icon: 'crown' },
] as const;
export function whatsappUrl(salon: string, service: string, day: string, time: string) {
  const message = `Bonjour NIKI BARBER SHOP ! Je souhaite réserver au salon de ${salon} pour ${service}, le ${day} à ${time}. Pouvez-vous me confirmer la disponibilité ? Merci !`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function servicePrice(price: number | null) {
  return price === null ? 'Sur Devis' : `${price}€`;
}
