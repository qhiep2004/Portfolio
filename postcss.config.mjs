import path from 'path';
import { fileURLToPath } from 'url';

// On Windows, Turbopack and Tailwind v4 may need an explicit project root
if (!process.env.PWD) {
  process.env.PWD = process.cwd();
}

const config = {
  plugins: {
    "@tailwindcss/postcss": {
      base: process.cwd(),
    },
  },
};

export default config;
