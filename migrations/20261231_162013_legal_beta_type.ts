import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_legal_documents_type" ADD VALUE IF NOT EXISTS 'beta';
  ALTER TYPE "public"."enum__legal_documents_v_version_type" ADD VALUE IF NOT EXISTS 'beta';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "legal_documents" ALTER COLUMN "type" SET DATA TYPE text;
  DROP TYPE "public"."enum_legal_documents_type";
  CREATE TYPE "public"."enum_legal_documents_type" AS ENUM('terms', 'privacy');
  ALTER TABLE "legal_documents" ALTER COLUMN "type" SET DATA TYPE "public"."enum_legal_documents_type" USING "type"::"public"."enum_legal_documents_type";
  ALTER TABLE "_legal_documents_v" ALTER COLUMN "version_type" SET DATA TYPE text;
  DROP TYPE "public"."enum__legal_documents_v_version_type";
  CREATE TYPE "public"."enum__legal_documents_v_version_type" AS ENUM('terms', 'privacy');
  ALTER TABLE "_legal_documents_v" ALTER COLUMN "version_type" SET DATA TYPE "public"."enum__legal_documents_v_version_type" USING "version_type"::"public"."enum__legal_documents_v_version_type";`)
}
