import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
    plugins: [tailwindcss()],
    build: {
        lib: {
            entry: 'src/bundle.ts',
            formats: ['es'],
            fileName: 'index',
            cssFileName: 'styles'
        },
        rolldownOptions: {
            external: ['react', 'react/jsx-runtime', 'clsx', 'tailwind-merge', 'react-icons/lu']
        }
    }
});
