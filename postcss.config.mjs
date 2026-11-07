// Tailwind v4 emits utility classes only through this plugin. Next.js does
// not load it on its own, so a missing config leaves preflight CSS in place
// and drops every layout class.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
