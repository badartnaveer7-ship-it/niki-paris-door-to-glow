import { describe, expect, it } from 'vitest';
import { services, whatsappUrl } from '../lib/booking';
describe('NIKI booking', () => {
  it('uses the supplied service prices', () => { expect(services.map(s => s.price)).toEqual([25, 20, 40, 15]); });
  it('sends the selected salon, service and preferred date/time in French to the temporary number', () => {
    const url = new URL(whatsappUrl('La Louvière', 'Formule VIP Coupe + Barbe', '2026-12-15', '10:30'));
    expect(url.origin + url.pathname).toBe('https://wa.me/32400000000');
    expect(url.searchParams.get('text')).toBe('Bonjour NIKI BARBER SHOP ! Je souhaite réserver au salon de La Louvière pour Formule VIP Coupe + Barbe, le 2026-12-15 à 10:30. Pouvez-vous me confirmer la disponibilité ? Merci !');
  });
});
