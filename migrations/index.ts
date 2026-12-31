import * as migration_20261231_093027_initial from './20261231_093027_initial';
import * as migration_20261231_105356_comments from './20261231_105356_comments';
import * as migration_20261231_152217_legal_and_site_settings from './20261231_152217_legal_and_site_settings';

export const migrations = [
  {
    up: migration_20261231_093027_initial.up,
    down: migration_20261231_093027_initial.down,
    name: '20261231_093027_initial',
  },
  {
    up: migration_20261231_105356_comments.up,
    down: migration_20261231_105356_comments.down,
    name: '20261231_105356_comments',
  },
  {
    up: migration_20261231_152217_legal_and_site_settings.up,
    down: migration_20261231_152217_legal_and_site_settings.down,
    name: '20261231_152217_legal_and_site_settings'
  },
];
