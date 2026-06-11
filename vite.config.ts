import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { resolve } from 'node:path';

// `vite` / `vite build --mode demo`  -> demo site
// `vite build`                       -> library bundle in dist/
export default defineConfig(({ command, mode }) => {
  const isDemo = command === 'serve' || mode === 'demo';

  if (isDemo) {
    return {
      plugins: [react()],
      build: { outDir: 'dist-demo' },
    };
  }

  return {
    plugins: [
      react(),
      dts({ include: ['src'], rollupTypes: true, tsconfigPath: './tsconfig.json' }),
    ],
    build: {
      lib: {
        entry: resolve(__dirname, 'src/index.ts'),
        name: 'PinesUIReact',
        fileName: (format) => (format === 'es' ? 'pines-ui-react.js' : 'pines-ui-react.cjs'),
        formats: ['es', 'cjs'],
        cssFileName: 'pines-ui-react',
      },
      cssCodeSplit: false,
      rollupOptions: {
        external: ['react', 'react-dom', 'react/jsx-runtime'],
        output: {
          globals: { react: 'React', 'react-dom': 'ReactDOM' },
        },
      },
    },
  };
});
