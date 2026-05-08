import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    test: {
        environment: 'jsdom',  // ✅ this must be here
        globals: true,
        setupFiles: './src/setupTests.js',
    }
});