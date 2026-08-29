import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#07111f', cyan: '#35d6c4' } } }, plugins: [] } satisfies Config;
