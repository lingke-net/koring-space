import * as migration_20261231_093027_initial from './20261231_093027_initial';
import * as migration_20261231_105356_comments from './20261231_105356_comments';
import * as migration_20261231_152217_legal_and_site_settings from './20261231_152217_legal_and_site_settings';
import * as migration_20261231_155014_testing from './20261231_155014_testing';
import * as migration_20261231_162013_legal_beta_type from './20261231_162013_legal_beta_type';
import * as migration_20270101_120429_banner_mobile_text_mode from './20270101_120429_banner_mobile_text_mode';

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
    name: '20261231_152217_legal_and_site_settings',
  },
  {
    up: migration_20261231_155014_testing.up,
    down: migration_20261231_155014_testing.down,
    name: '20261231_155014_testing',
  },
  {
    up: migration_20261231_162013_legal_beta_type.up,
    down: migration_20261231_162013_legal_beta_type.down,
    name: '20261231_162013_legal_beta_type',
  },
  {
    up: migration_20270101_120429_banner_mobile_text_mode.up,
    down: migration_20270101_120429_banner_mobile_text_mode.down,
    name: '20270101_120429_banner_mobile_text_mode'
  },
];
