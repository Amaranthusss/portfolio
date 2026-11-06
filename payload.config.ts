import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { buildConfig } from 'payload';
import sharp from 'sharp';

import type { SharpDependency } from 'payload';

import { ExperienceSteps } from '@/collections/ExperienceSteps';
import { EducationSteps } from '@/collections/EducationSteps';
import { Certifications } from '@/collections/Certifications';
import { Publications } from '@/collections/Publications';
import { Profiles } from '@/collections/Profiles';
import { Projects } from '@/collections/Projects';
import { Persons } from '@/collections/Persons';
import { Skills } from '@/collections/Skills';
import { Media } from '@/collections/Media';
import { Users } from '@/collections/Users';
import { Links } from '@/collections/Links';

import { PortfolioDocumentation } from '@/globals/PortfolioDocumentation';
import { CoreTechnologies } from '@/globals/CoreTechnologies';
import { CodeStyle } from '@/globals/CodeStyle';
import { AboutMe } from '@/globals/AboutMe';

import { defaultLocale, localesAsString } from '@/i18n/locale';

const databaseUrl: URL | undefined = process.env.DATABASE_URL
  ? new URL(process.env.DATABASE_URL)
  : undefined;

if (
  databaseUrl != null &&
  ['prefer', 'require', 'verify-ca'].includes(
    databaseUrl.searchParams.get('sslmode')?.toLowerCase() ?? ''
  )
) {
  databaseUrl.searchParams.set('sslmode', 'verify-full');
}

export default buildConfig({
  admin: { user: Users.slug },
  editor: lexicalEditor(),
  collections: [
    Users,
    Media,
    Skills,
    Projects,
    ExperienceSteps,
    EducationSteps,
    Certifications,
    Publications,
    Persons,
    Profiles,
    Links,
  ],
  globals: [AboutMe, PortfolioDocumentation, CoreTechnologies, CodeStyle],
  localization: { locales: localesAsString, defaultLocale, fallback: true },
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({ pool: { connectionString: databaseUrl?.toString() } }),
  sharp: sharp as SharpDependency,
  plugins: [
    vercelBlobStorage({
      enabled: true,
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
});
