import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTopRankedIcebreakerPreviews } from './whatsappTemplates.ts';

test('buildTopRankedIcebreakerPreviews returns top 3 ranked messages personalized with user and owner names', () => {
  const previews = buildTopRankedIcebreakerPreviews({
    userDisplayName: 'Laura Gómez',
    ownerRawName: 'Carlos',
    neighborhood: 'Benimaclet',
    street: 'calle de Cuenca',
    city: 'València',
    price: 1350,
    limit: 3,
  });

  assert.equal(previews.length, 3);
  assert.equal(previews[0].rankLabel, 'TOP 1');
  assert.equal(previews[0].scoreLabel, '9,8/10');
  assert.match(previews[0].text, /Carlos/);
  assert.match(previews[0].text, /Laura/);
  assert.match(previews[0].text, /Benimaclet/);

  assert.equal(previews[1].rankLabel, 'TOP 2');
  assert.match(previews[1].text, /Carlos/);
  assert.match(previews[1].text, /Laura/);

  assert.equal(previews[2].rankLabel, 'TOP 3');
  assert.match(previews[2].text, /Carlos/);
  assert.match(previews[2].text, /Laura/);
});

test('buildTopRankedIcebreakerPreviews handles generic owner and missing user gracefully', () => {
  const previews = buildTopRankedIcebreakerPreviews({
    userDisplayName: '',
    ownerRawName: 'Particular',
    neighborhood: 'Ruzafa',
    city: 'València',
    price: 450,
    limit: 2,
  });

  assert.equal(previews.length, 2);
  assert.doesNotMatch(previews[0].text, /Particular/);
  assert.match(previews[0].text, /tu nombre/);
});
