import test from 'node:test';
import assert from 'node:assert/strict';
import { REGION_ARTICLES, SERVICES } from '../data/catalog';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  containsPriceText,
  filterArticlesByRegion,
  validateBookingForm,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_INTERNATIONAL_NUMBER,
} from './whatsapp';

test('WhatsApp URL targets the official number and encodes booking details', () => {
  assert.equal(WHATSAPP_DISPLAY_NUMBER, '081401610376');
  assert.equal(WHATSAPP_INTERNATIONAL_NUMBER, '6281401610376');

  const url = buildWhatsAppUrl({
    customerName: 'Budi',
    serviceName: 'Massage body to body',
    regionName: 'Jakarta Selatan',
    preferredTime: 'Malam (18.00 – 23.00)',
    locationNote: 'Area Kemang',
  });

  assert.ok(url.startsWith('https://wa.me/6281401610376?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Nama: Budi'));
  assert.ok(decoded.includes('Layanan: Massage body to body'));
  assert.ok(decoded.includes('Wilayah: Jakarta Selatan'));
  assert.ok(decoded.includes('Area Kemang'));
  assert.equal(containsPriceText(decoded), false);
});

test('All 4 requested massage services exist with zero prices', () => {
  const names = SERVICES.map((s) => s.name);
  assert.deepEqual(names, [
    'Body massage',
    'Body massage Scrub',
    'massage vitality',
    'Massage body to body',
  ]);

  for (const service of SERVICES) {
    const combined = [
      service.name,
      service.tagline,
      service.summary,
      service.description,
      service.suitableFor,
      ...service.benefits,
    ].join(' ');
    assert.equal(
      containsPriceText(combined),
      false,
      `Found price text in service: ${service.name}`
    );
  }
});

test('All 5 Jakarta regions have complete articles with zero prices', () => {
  const regions = REGION_ARTICLES.map((a) => a.regionName);
  assert.deepEqual(regions, [
    'Jakarta Pusat',
    'Jakarta Selatan',
    'Jakarta Timur',
    'Jakarta Utara',
    'Jakarta Barat',
  ]);

  for (const article of REGION_ARTICLES) {
    assert.ok(article.paragraphs.length >= 3);
    assert.ok(article.neighborhoods.length >= 4);
    const combined = [
      article.title,
      article.excerpt,
      article.serviceFocus,
      article.closingNote,
      ...article.paragraphs,
      ...article.highlights,
    ].join(' ');
    assert.equal(
      containsPriceText(combined),
      false,
      `Found price text in article: ${article.regionName}`
    );
  }
});

test('filterArticlesByRegion filters accurately by region and neighborhood search', () => {
  assert.equal(filterArticlesByRegion(REGION_ARTICLES, 'all').length, 5);
  assert.equal(
    filterArticlesByRegion(REGION_ARTICLES, 'jakarta-selatan').length,
    1
  );
  assert.equal(
    filterArticlesByRegion(REGION_ARTICLES, 'all', 'Kelapa Gading')[0]
      ?.regionName,
    'Jakarta Utara'
  );
  assert.equal(
    filterArticlesByRegion(REGION_ARTICLES, 'jakarta-barat', 'Kemang').length,
    0
  );
});

test('validateBookingForm catches missing or short names and accepts valid forms', () => {
  const empty = validateBookingForm({
    customerName: '   ',
    serviceName: 'Body massage',
    regionName: 'Jakarta Pusat',
    preferredTime: 'Secepatnya',
    locationNote: '',
  });
  assert.equal(empty.isValid, false);
  assert.ok(empty.errors.customerName);

  const short = validateBookingForm({
    customerName: 'A',
    serviceName: 'Body massage',
    regionName: 'Jakarta Pusat',
    preferredTime: 'Secepatnya',
    locationNote: '',
  });
  assert.equal(short.isValid, false);
  assert.ok(short.errors.customerName);

  const valid = validateBookingForm({
    customerName: 'Andi',
    serviceName: 'Body massage Scrub',
    regionName: 'Jakarta Timur',
    preferredTime: 'Sore (15.00 – 18.00)',
    locationNote: 'Rawamangun',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
  assert.equal(containsPriceText(buildWhatsAppMessage()), false);
});
