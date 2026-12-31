import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_testing_projects_form_fields_field_type" AS ENUM('text', 'textarea', 'select', 'radio', 'checkbox', 'email', 'number');
  CREATE TYPE "public"."enum_testing_projects_type" AS ENUM('signup', 'invite', 'public');
  CREATE TYPE "public"."enum_testing_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__testing_projects_v_version_form_fields_field_type" AS ENUM('text', 'textarea', 'select', 'radio', 'checkbox', 'email', 'number');
  CREATE TYPE "public"."enum__testing_projects_v_version_type" AS ENUM('signup', 'invite', 'public');
  CREATE TYPE "public"."enum__testing_projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_testing_applications_source" AS ENUM('signup', 'invite');
  CREATE TYPE "public"."enum_testing_applications_status" AS ENUM('pending', 'approved', 'rejected');
  CREATE TABLE "testing_projects_form_fields_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "testing_projects_form_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"label" varchar,
  	"field_type" "enum_testing_projects_form_fields_field_type" DEFAULT 'text',
  	"required" boolean DEFAULT false
  );
  
  CREATE TABLE "testing_projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"product" varchar,
  	"type" "enum_testing_projects_type" DEFAULT 'signup',
  	"starts_at" timestamp(3) with time zone,
  	"ends_at" timestamp(3) with time zone,
  	"header_image_id" integer,
  	"summary" varchar,
  	"content" jsonb,
  	"public_info" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_testing_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_testing_projects_v_version_form_fields_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_testing_projects_v_version_form_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"label" varchar,
  	"field_type" "enum__testing_projects_v_version_form_fields_field_type" DEFAULT 'text',
  	"required" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_testing_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_product" varchar,
  	"version_type" "enum__testing_projects_v_version_type" DEFAULT 'signup',
  	"version_starts_at" timestamp(3) with time zone,
  	"version_ends_at" timestamp(3) with time zone,
  	"version_header_image_id" integer,
  	"version_summary" varchar,
  	"version_content" jsonb,
  	"version_public_info" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__testing_projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "testing_applications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"project_id" integer NOT NULL,
  	"account_sub" varchar NOT NULL,
  	"nickname" varchar,
  	"email" varchar,
  	"form_data" jsonb,
  	"source" "enum_testing_applications_source" DEFAULT 'signup' NOT NULL,
  	"status" "enum_testing_applications_status" DEFAULT 'pending' NOT NULL,
  	"review_note" varchar,
  	"applied_at" timestamp(3) with time zone NOT NULL,
  	"dedupe_key" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testing_invites" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"project_id" integer NOT NULL,
  	"token" varchar,
  	"max_uses" numeric DEFAULT 1 NOT NULL,
  	"used_count" numeric DEFAULT 0 NOT NULL,
  	"expires_at" timestamp(3) with time zone,
  	"note" varchar,
  	"disabled" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "testing_projects_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "testing_applications_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "testing_invites_id" integer;
  ALTER TABLE "testing_projects_form_fields_options" ADD CONSTRAINT "testing_projects_form_fields_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."testing_projects_form_fields"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testing_projects_form_fields" ADD CONSTRAINT "testing_projects_form_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."testing_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testing_projects" ADD CONSTRAINT "testing_projects_header_image_id_media_id_fk" FOREIGN KEY ("header_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testing_projects_v_version_form_fields_options" ADD CONSTRAINT "_testing_projects_v_version_form_fields_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_testing_projects_v_version_form_fields"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_testing_projects_v_version_form_fields" ADD CONSTRAINT "_testing_projects_v_version_form_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_testing_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_testing_projects_v" ADD CONSTRAINT "_testing_projects_v_parent_id_testing_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."testing_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testing_projects_v" ADD CONSTRAINT "_testing_projects_v_version_header_image_id_media_id_fk" FOREIGN KEY ("version_header_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testing_applications" ADD CONSTRAINT "testing_applications_project_id_testing_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."testing_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testing_invites" ADD CONSTRAINT "testing_invites_project_id_testing_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."testing_projects"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "testing_projects_form_fields_options_order_idx" ON "testing_projects_form_fields_options" USING btree ("_order");
  CREATE INDEX "testing_projects_form_fields_options_parent_id_idx" ON "testing_projects_form_fields_options" USING btree ("_parent_id");
  CREATE INDEX "testing_projects_form_fields_order_idx" ON "testing_projects_form_fields" USING btree ("_order");
  CREATE INDEX "testing_projects_form_fields_parent_id_idx" ON "testing_projects_form_fields" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "testing_projects_slug_idx" ON "testing_projects" USING btree ("slug");
  CREATE INDEX "testing_projects_type_idx" ON "testing_projects" USING btree ("type");
  CREATE INDEX "testing_projects_header_image_idx" ON "testing_projects" USING btree ("header_image_id");
  CREATE INDEX "testing_projects_updated_at_idx" ON "testing_projects" USING btree ("updated_at");
  CREATE INDEX "testing_projects_created_at_idx" ON "testing_projects" USING btree ("created_at");
  CREATE INDEX "testing_projects__status_idx" ON "testing_projects" USING btree ("_status");
  CREATE INDEX "_testing_projects_v_version_form_fields_options_order_idx" ON "_testing_projects_v_version_form_fields_options" USING btree ("_order");
  CREATE INDEX "_testing_projects_v_version_form_fields_options_parent_id_idx" ON "_testing_projects_v_version_form_fields_options" USING btree ("_parent_id");
  CREATE INDEX "_testing_projects_v_version_form_fields_order_idx" ON "_testing_projects_v_version_form_fields" USING btree ("_order");
  CREATE INDEX "_testing_projects_v_version_form_fields_parent_id_idx" ON "_testing_projects_v_version_form_fields" USING btree ("_parent_id");
  CREATE INDEX "_testing_projects_v_parent_idx" ON "_testing_projects_v" USING btree ("parent_id");
  CREATE INDEX "_testing_projects_v_version_version_slug_idx" ON "_testing_projects_v" USING btree ("version_slug");
  CREATE INDEX "_testing_projects_v_version_version_type_idx" ON "_testing_projects_v" USING btree ("version_type");
  CREATE INDEX "_testing_projects_v_version_version_header_image_idx" ON "_testing_projects_v" USING btree ("version_header_image_id");
  CREATE INDEX "_testing_projects_v_version_version_updated_at_idx" ON "_testing_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_testing_projects_v_version_version_created_at_idx" ON "_testing_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_testing_projects_v_version_version__status_idx" ON "_testing_projects_v" USING btree ("version__status");
  CREATE INDEX "_testing_projects_v_created_at_idx" ON "_testing_projects_v" USING btree ("created_at");
  CREATE INDEX "_testing_projects_v_updated_at_idx" ON "_testing_projects_v" USING btree ("updated_at");
  CREATE INDEX "_testing_projects_v_latest_idx" ON "_testing_projects_v" USING btree ("latest");
  CREATE INDEX "testing_applications_project_idx" ON "testing_applications" USING btree ("project_id");
  CREATE INDEX "testing_applications_account_sub_idx" ON "testing_applications" USING btree ("account_sub");
  CREATE INDEX "testing_applications_source_idx" ON "testing_applications" USING btree ("source");
  CREATE INDEX "testing_applications_status_idx" ON "testing_applications" USING btree ("status");
  CREATE UNIQUE INDEX "testing_applications_dedupe_key_idx" ON "testing_applications" USING btree ("dedupe_key");
  CREATE INDEX "testing_applications_updated_at_idx" ON "testing_applications" USING btree ("updated_at");
  CREATE INDEX "testing_applications_created_at_idx" ON "testing_applications" USING btree ("created_at");
  CREATE INDEX "testing_invites_project_idx" ON "testing_invites" USING btree ("project_id");
  CREATE UNIQUE INDEX "testing_invites_token_idx" ON "testing_invites" USING btree ("token");
  CREATE INDEX "testing_invites_updated_at_idx" ON "testing_invites" USING btree ("updated_at");
  CREATE INDEX "testing_invites_created_at_idx" ON "testing_invites" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testing_projects_fk" FOREIGN KEY ("testing_projects_id") REFERENCES "public"."testing_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testing_applications_fk" FOREIGN KEY ("testing_applications_id") REFERENCES "public"."testing_applications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testing_invites_fk" FOREIGN KEY ("testing_invites_id") REFERENCES "public"."testing_invites"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_testing_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("testing_projects_id");
  CREATE INDEX "payload_locked_documents_rels_testing_applications_id_idx" ON "payload_locked_documents_rels" USING btree ("testing_applications_id");
  CREATE INDEX "payload_locked_documents_rels_testing_invites_id_idx" ON "payload_locked_documents_rels" USING btree ("testing_invites_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "testing_projects_form_fields_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "testing_projects_form_fields" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "testing_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_testing_projects_v_version_form_fields_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_testing_projects_v_version_form_fields" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_testing_projects_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "testing_applications" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "testing_invites" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "testing_projects_form_fields_options" CASCADE;
  DROP TABLE "testing_projects_form_fields" CASCADE;
  DROP TABLE "testing_projects" CASCADE;
  DROP TABLE "_testing_projects_v_version_form_fields_options" CASCADE;
  DROP TABLE "_testing_projects_v_version_form_fields" CASCADE;
  DROP TABLE "_testing_projects_v" CASCADE;
  DROP TABLE "testing_applications" CASCADE;
  DROP TABLE "testing_invites" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_testing_projects_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_testing_applications_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_testing_invites_fk";
  
  DROP INDEX "payload_locked_documents_rels_testing_projects_id_idx";
  DROP INDEX "payload_locked_documents_rels_testing_applications_id_idx";
  DROP INDEX "payload_locked_documents_rels_testing_invites_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "testing_projects_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "testing_applications_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "testing_invites_id";
  DROP TYPE "public"."enum_testing_projects_form_fields_field_type";
  DROP TYPE "public"."enum_testing_projects_type";
  DROP TYPE "public"."enum_testing_projects_status";
  DROP TYPE "public"."enum__testing_projects_v_version_form_fields_field_type";
  DROP TYPE "public"."enum__testing_projects_v_version_type";
  DROP TYPE "public"."enum__testing_projects_v_version_status";
  DROP TYPE "public"."enum_testing_applications_source";
  DROP TYPE "public"."enum_testing_applications_status";`)
}
