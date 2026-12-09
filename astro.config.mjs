import { defineConfig, envField } from 'astro/config';

const site = process.env.PUBLIC_SITE_URL;

export default defineConfig({
  ...(site ? { site } : {}),
  base: process.env.PUBLIC_BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  env: {
    schema: {
      PUBLIC_CONTACT_EMAIL: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_INQUIRY_ENDPOINT: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
});
