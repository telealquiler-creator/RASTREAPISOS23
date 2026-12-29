import test from 'node:test';
import assert from 'node:assert/strict';
import { PROPERTY_LISTINGS } from '../data/listings';
import {
  clusterMapPoints,
  computeFocusedInitialBounds,
  getTopLocalitiesForMap,
  resolveListingCoords,
  resolveListingsForMap,
} from './listingMap';

test('resolveListingCoords places València neighborhoods distinctly and Galicia/Madrid in their real regions', () => {
  const benimaclet = resolveListingCoords({
    id: 'a',
    reference: 1,
    neighborhood: 'Benimaclet',
    city: 'València',
    province: 'Valencia',
  });
  const russafa = resolveListingCoords({
    id: 'b',
    reference: 2,
    neighborhood: 'Russafa',
    city: 'València',
    province: 'Valencia',
  });
  assert.ok(benimaclet.lat > russafa.lat, 'Benimaclet should be north of Russafa');
  assert.equal(benimaclet.precision, 'neighborhood');

  const vigo = resolveListingCoords({
    id: 'c',
    reference: 3,
    neighborhood: 'Vigo Centro urbano',
    city: 'Vigo',
    province: 'Valencia',
  });
  assert.ok(vigo.lat > 42 && vigo.lat < 42.5, 'Vigo should sit in Galicia lat');
  assert.ok(vigo.lng < -8 && vigo.lng > -9, 'Vigo should sit in Galicia lng');

  const madrid = resolveListingCoords({
    id: 'd',
    reference: 4,
    neighborhood: 'Parque',
    city: 'Collado Villalba',
    province: 'Madrid',
  });
  assert.ok(madrid.lat > 40.4 && madrid.lat < 40.9, 'Collado Villalba should sit near Madrid');
});

test('all catalog listings resolve to valid finite coordinates', () => {
  for (const listing of PROPERTY_LISTINGS) {
    const c = resolveListingCoords(listing);
    assert.ok(Number.isFinite(c.lat) && c.lat > 35 && c.lat < 44, `Invalid lat for ${listing.id}: ${c.lat}`);
    assert.ok(Number.isFinite(c.lng) && c.lng > -10 && c.lng < 5, `Invalid lng for ${listing.id}: ${c.lng}`);
  }
});

test('clusterMapPoints strictly preserves total count and splits clusters when zooming deeper', () => {
  const points = resolveListingsForMap(PROPERTY_LISTINGS, {
    roomAveragePrice: 440,
    rentalAveragePrice: 1138,
    saleAveragePrice: null,
  });

  for (const zoom of [8, 10, 12, 14, 15, 16, 17]) {
    const nodes = clusterMapPoints(points, zoom);
    const totalCount = nodes.reduce((sum, n) => sum + (n.kind === 'cluster' ? n.count : 1), 0);
    assert.equal(totalCount, points.length, `Zoom ${zoom} must preserve exact listing count`);
  }

  const regionalNodes = clusterMapPoints(points, 9);
  const streetNodes = clusterMapPoints(points, 15);
  const fullPins = clusterMapPoints(points, 17);

  assert.ok(
    streetNodes.length > regionalNodes.length,
    'Zooming in should split regional clusters into smaller neighborhood groups'
  );
  assert.equal(fullPins.length, points.length, 'Zoom 17 should expose every single listing pin');
  assert.ok(fullPins.every((n) => n.kind === 'pin'));

  const focusedBounds = computeFocusedInitialBounds(points);
  assert.ok(focusedBounds !== null);
  assert.ok(focusedBounds.south > 38 && focusedBounds.north < 41, 'Initial focus bounds should center on Valencia');

  const topLocalities = getTopLocalitiesForMap(points, 5);
  assert.equal(topLocalities[0].city, 'València');
  assert.ok(topLocalities[0].count > 400);
});
