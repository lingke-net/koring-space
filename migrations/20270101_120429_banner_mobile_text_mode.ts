import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_header_banner_mobile_text_mode" AS ENUM('scroll', 'wrap');
  ALTER TABLE "site_settings" ADD COLUMN "header_banner_mobile_text_mode" "enum_site_settings_header_banner_mobile_text_mode" DEFAULT 'scroll';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" DROP COLUMN "header_banner_mobile_text_mode";
  DROP TYPE "public"."enum_site_settings_header_banner_mobile_text_mode";`)
}
