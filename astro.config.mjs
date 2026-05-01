// @ts-check
import {defineConfig, fontProviders} from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Manrope',
      cssVariable: '--font-primary',
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/Manrope-ExtraLight.woff2'],
            weight: 200,
            style: 'normal',
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})

