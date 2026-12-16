import { describe, expect, it } from 'vitest';
import { quickWhatsappUrl, localizedService, services, servicePrice, whatsappUrl } from '../lib/booking';

describe('NIKI booking', () => {
  it('uses the supplied service prices', () => {
    expect(services.filter(s => s.price !== null).map(s => s.price)).toEqual([25, 20, 40, 15]);
  });

  it('quotes artist preparation without a fixed euro price', () => {
    const artist = services.find(s => s.name === 'Préparation Scène & Événements (VIP Artist Touch-Up)');
    expect(artist).toBeDefined();
    expect(artist?.price).toBeNull();
    expect(servicePrice(artist!.price)).toBe('Sur Devis');
    expect(new URL(whatsappUrl('Charleroi', artist!.name, '2026-12-18', '18:00')).searchParams.get('text')).toContain('Préparation Scène & Événements (VIP Artist Touch-Up)');
  });

  it('sends the selected salon, service and preferred date/time in French to the selected branch', () => {
    const url = new URL(whatsappUrl('La Louvière', 'Formule VIP Coupe + Barbe', '2026-12-15', '10:30'));
    expect(url.origin + url.pathname).toBe('https://wa.me/32487512340');
    expect(url.searchParams.get('text')).toBe('Bonjour NIKI BARBER SHOP ! Je souhaite réserver au salon de La Louvière pour Formule VIP Coupe + Barbe, le 2026-12-15 à 10:30. Pouvez-vous me confirmer la disponibilité ? Merci !');
  });

  it('provides all five requested English service-card names and Custom Quote wording', () => {
    expect(services.map(service => localizedService(service, 'en').short)).toEqual([
      'Signature Haircut',
      'Royal Beard Sculpt',
      'The VIP Experience',
      'Facial Care',
      'Stage & Event Prep',
    ]);
    expect(servicePrice(null, 'en')).toBe('Custom Quote');
  });

  it('writes the WhatsApp message in English with the translated service', () => {
    const url = new URL(whatsappUrl('Charleroi', 'Formule VIP Coupe + Barbe', '2026-12-15', '10:30', 'en'));
    expect(url.origin + url.pathname).toBe('https://wa.me/32478118241');
    expect(url.searchParams.get('text')).toBe('Hello NIKI BARBER SHOP! I would like to book an appointment at your Charleroi salon for The VIP Experience, on 2026-12-15 at 10:30. Could you please confirm availability? Thank you!');
  });

  it('routes each salon to its own WhatsApp number', () => {
    expect(new URL(quickWhatsappUrl('Charleroi')).pathname).toBe('/32478118241');
    expect(new URL(quickWhatsappUrl('La Louvière', 'en')).pathname).toBe('/32487512340');
  });
});

for (const [salon, number] of [['Charleroi', '32478118241'], ['La Louvière', '32487512340']]) {
  it(`uses the supplied quick-booking message for ${salon}`, () => {
    const url = new URL(quickWhatsappUrl(salon!));
    expect(url.origin + url.pathname).toBe(`https://wa.me/${number}`);
    expect(url.searchParams.get('text')).toBe(`Bonjour NIKI Barber Shop ${salon}, je souhaite réserver un rendez-vous.`);
  });
}

it('translates the quick-booking message into English', () => {
  expect(new URL(quickWhatsappUrl('Charleroi', 'en')).searchParams.get('text')).toBe('Hello NIKI Barber Shop Charleroi, I would like to book an appointment.');
});

import { socials as officialSocials, quickWhatsappUrl as quickUrl } from '../lib/booking';

describe('official social and WhatsApp links', () => {
  it('uses the verified Instagram and Facebook pages', () => {
    expect(officialSocials.map(item => item.url)).toEqual([
      'https://www.instagram.com/niki_barber_shop/',
      'https://www.facebook.com/nikibarbershop/',
    ]);
  });
  it('routes footer WhatsApp quick-links to each salon number', () => {
    expect(quickUrl('Charleroi')).toContain('https://wa.me/32478118241?text=');
    expect(quickUrl('La Louvière')).toContain('https://wa.me/32487512340?text=');
  });
});
