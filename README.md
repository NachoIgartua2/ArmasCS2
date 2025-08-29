# ArmasCS2

Este proyecto es una aplicación de inventario de armas desarrollada con React, TypeScript, Redux Toolkit y Bootstrap.


## Instalación
1. Clona el repositorio:
  ```sh
  git clone https://github.com/NachoIgartua2/ArmasCS2.git
  cd ArmasCS2
  cd ArmasCS2 (otra vez, por la carpeta)
  ```
2. Instala las dependencias:
  ```sh
  npm install
  ```

## Uso
Para iniciar la aplicación en modo desarrollo:
```sh
npm run dev
```
La app estará disponible en http://localhost:5173 o el puerto que indique la terminal.

## Tecnologías principales
- React + Vite
- TypeScript
- Redux Toolkit
- Bootstrap 5

## Estructura principal
- `src/arma/ArmaInventario.tsx`: Componente principal del inventario
- `src/arma/armaSlice.ts`: Lógica de estado global (Redux)
- `src/app/store.ts`: Configuración del store

## Notas
- El estado del inventario se guarda temporalmente en localStorage.
- El diseño es responsivo y utiliza componentes de Bootstrap.

---

Para dudas o mejoras, edita este README o me decis a mi directamente.
# React + TypeScript + Vite



Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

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

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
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
