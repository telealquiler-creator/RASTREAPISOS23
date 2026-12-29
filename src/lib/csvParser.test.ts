import test from 'node:test';
import assert from 'node:assert/strict';
import { detectOperation, parseRastreaPisosCsv } from './csvParser';

test('detectOperation classifies Venta accurately from explicit column, URL, and title without false positives', () => {
  assert.equal(detectOperation('Venta', 'Piso en Ruzafa', ''), 'Venta');
  assert.equal(detectOperation('comprar', 'Piso', ''), 'Venta');
  assert.equal(detectOperation('Alquiler', 'Piso en venta', 'https://www.idealista.com/venta-viviendas/1/'), 'Alquiler');
  assert.equal(
    detectOperation('', 'Piso', 'https://www.idealista.com/venta-viviendas/valencia/123/'),
    'Venta'
  );
  assert.equal(
    detectOperation('', 'Piso en venta', 'https://www.idealista.com/inmueble/123/'),
    'Venta'
  );
  assert.equal(
    detectOperation('', 'Habitación con ventana exterior', 'https://www.idealista.com/inmueble/123/'),
    'Alquiler'
  );
  assert.equal(
    detectOperation('', 'Piso luminoso', 'https://www.fotocasa.es/es/alquiler/vivienda/valencia/123/d'),
    'Alquiler'
  );
});

test('parseRastreaPisosCsv parses Venta listings with explicit OPERACIÓN column and uses en venta fallback description', () => {
  const csv = [
    'FECHA,CONTACTO,INMUEBLE,BARRIO / ZONA,PRECIO,CALLE Y ESPACIOS,DESCRIPCION,OPERACIÓN,GESTION,URL',
    '"29/12/2026","Carlos\n612345678","Piso\nIDEALISTA","RuzafaValència 46006","245.000 €\n2.450 €/m²","Calle Cádiz, 100 m² 3 hab. 2 baños\nAscensor Amueblado","Sin descripción","Venta","","https://www.idealista.com/inmueble/999001/"',
    '"29/12/2026","Lucía\n698765432","Piso\nIDEALISTA","BenimacletValència 46020","1.100 €\n15 €/m²","Calle Mistral, 75 m² 2 hab. 1 baño\nAscensor","Sin descripción","Alquiler","","https://www.idealista.com/inmueble/999002/"',
  ].join('\n');

  const listings = parseRastreaPisosCsv(csv);
  assert.equal(listings.length, 2);

  const sale = listings[0];
  assert.equal(sale.operation, 'Venta');
  assert.equal(sale.price, 245000);
  assert.equal(sale.type, 'Piso');
  assert.match(sale.description, /en venta/i);
  assert.doesNotMatch(sale.description, /en alquiler/i);

  const rental = listings[1];
  assert.equal(rental.operation, undefined);
  assert.equal(rental.price, 1100);
  assert.match(rental.description, /en alquiler/i);
});

test('parseRastreaPisosCsv detects Venta from INMUEBLE text even without an OPERACIÓN column', () => {
  const csv = [
    'FECHA,CONTACTO,INMUEBLE,BARRIO / ZONA,PRECIO,CALLE Y ESPACIOS,DESCRIPCION',
    '"29/12/2026","Ana\n655111222","Ático en venta\nFOTOCASA","El CarmenValència 46003","320.000 €","Calle Alta, 90 m² 2 hab. 2 baños\nTerraza","Ático reformado con terraza soleada"',
  ].join('\n');

  const listings = parseRastreaPisosCsv(csv);
  assert.equal(listings.length, 1);
  assert.equal(listings[0].operation, 'Venta');
  assert.equal(listings[0].type, 'Ático');
  assert.equal(listings[0].price, 320000);
});
