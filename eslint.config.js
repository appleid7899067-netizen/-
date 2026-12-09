/** @type {import('eslint').Linter.Config[]} */
const nextConfig = require('eslint-config-next');

module.exports = [
  { ignores: ['.next/**', 'node_modules/**', 'out/**', 'next-env.d.ts'] },
  ...nextConfig,
];
