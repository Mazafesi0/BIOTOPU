# React + TypeScript + Vite

## Contador global del ticket

El número del ticket se asigna una vez por carga mediante una función SQL de
Supabase. El contador compartido empieza en `0`, por lo que la primera carga
recibe `Nº 000001`. La función incrementa el valor de forma atómica, incluso si
se producen varias cargas a la vez.

1. Crea un proyecto en Supabase. Abre el archivo
   `supabase/migrations/20261207181500_global_ticket_counter.sql`, copia todo su
   contenido SQL y pégalo en el SQL Editor de Supabase; ejecuta ese contenido.
   No pegues la ruta del archivo como consulta SQL.
2. Copia `.env.example` a `.env.local` y completa `VITE_SUPABASE_URL` y
   `VITE_SUPABASE_PUBLISHABLE_KEY` con los datos del proyecto. Usa la URL base
   del proyecto (sin `/rest/v1`) y una clave `sb_publishable_...`.
3. Configura esas mismas variables en **Vercel → Project Settings → Environment
   Variables** y vuelve a desplegar la web. Al migrar a Cloudflare, configura
   las mismas variables en el entorno de compilación de Cloudflare Pages.

La clave publishable está diseñada para usarse en el navegador. Nunca configures
una clave `secret` o `service_role` en variables `VITE_`.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
