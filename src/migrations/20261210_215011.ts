import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_links_icon" ADD VALUE 'phone';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'linkedin';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'mail';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'curriculum-vitae';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'react';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'next-js';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'drizzle-orm';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'payload-cms';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'postgresql';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'vercel';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'resend';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'gsap';
  ALTER TYPE "public"."enum_links_icon" ADD VALUE 'more';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'phone';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'linkedin';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'mail';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'curriculum-vitae';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'react';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'next-js';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'drizzle-orm';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'payload-cms';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'postgresql';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'vercel';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'resend';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'gsap';
  ALTER TYPE "public"."enum_core_technologies_groups_icon" ADD VALUE 'more';
  ALTER TABLE "publications_rels" ADD COLUMN "links_id" integer;
  ALTER TABLE "publications_rels" ADD CONSTRAINT "publications_rels_links_fk" FOREIGN KEY ("links_id") REFERENCES "public"."links"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "publications_rels_links_id_idx" ON "publications_rels" USING btree ("links_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "publications_rels" DROP CONSTRAINT "publications_rels_links_fk";
  
  ALTER TABLE "links" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_links_icon";
  CREATE TYPE "public"."enum_links_icon" AS ENUM('accessibility', 'certification', 'education', 'feather', 'handshake', 'home', 'project', 'publication', 'settings', 'tech-stack', 'search', 'close', 'lock', 'unlock', 'hamburger', 'build', 'link', 'read', 'mechatronics', 'it', 'github', 'bulb', 'hobby', 'work-station', 'software-programming', 'plc-programming', 'oszkurlat', 'frontend', 'backend');
  ALTER TABLE "links" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_links_icon" USING "icon"::"public"."enum_links_icon";
  ALTER TABLE "core_technologies_groups" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_core_technologies_groups_icon";
  CREATE TYPE "public"."enum_core_technologies_groups_icon" AS ENUM('accessibility', 'certification', 'education', 'feather', 'handshake', 'home', 'project', 'publication', 'settings', 'tech-stack', 'search', 'close', 'lock', 'unlock', 'hamburger', 'build', 'link', 'read', 'mechatronics', 'it', 'github', 'bulb', 'hobby', 'work-station', 'software-programming', 'plc-programming', 'oszkurlat', 'frontend', 'backend');
  ALTER TABLE "core_technologies_groups" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_core_technologies_groups_icon" USING "icon"::"public"."enum_core_technologies_groups_icon";
  DROP INDEX "publications_rels_links_id_idx";
  ALTER TABLE "publications_rels" DROP COLUMN "links_id";`)
}
