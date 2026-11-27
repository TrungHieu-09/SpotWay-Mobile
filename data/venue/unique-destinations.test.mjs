import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { uniqueDestinations } from './unique-destinations.ts';

test('keeps the linked store, independent POIs and stores on other floors', () => {
  const destinations = [
    { type: 'POI', id: 'p1', floorId: 'f1', name: 'POI 9' },
    { type: 'STORE', id: 's1', floorId: 'f1', name: 'POI 9' },
    { type: 'POI', id: 'p2', floorId: 'f2', name: 'POI 9' },
    { type: 'POI', id: 'p3', floorId: 'f1', name: 'POI 9' },
  ];
  const maps = { f1: { stores: [{ id: 's1', poiId: 'p1' }, { id: 'missing', poiId: 'p3' }] }, f2: { stores: [] } };
  assert.deepEqual(uniqueDestinations(destinations, maps).map((item) => item.id), ['s1', 'p2', 'p3']);
});
