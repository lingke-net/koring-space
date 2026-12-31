import * as migration_20261231_093027_initial from './20261231_093027_initial';

export const migrations = [
  {
    up: migration_20261231_093027_initial.up,
    down: migration_20261231_093027_initial.down,
    name: '20261231_093027_initial'
  },
];
