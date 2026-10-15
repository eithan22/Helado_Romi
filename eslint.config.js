import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import jsxA11y from 'eslint-plugin-jsx-a11y'

/**
 * Configuracion de ESLint (formato "flat config", ESLint 9).
 *
 * Objetivo del SRS RNF-15: el proyecto debe pasar el lint SIN errores NI warnings.
 * Por eso casi todo esta en nivel 'error': un warning que nadie arregla deja de
 * tener valor.
 *
 * jsx-a11y esta incluido porque el propio SRS lo nombra como mecanismo de
 * verificacion de RNF-02 (alt descriptivo) y RNF-06 (aria-label en botones de
 * solo icono). Es una dependencia de desarrollo, por lo que no entra en conflicto
 * con RNF-12 (que limita solo las dependencias de ejecucion).
 */
export default [
  // Carpetas que el lint no debe recorrer
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**'],
  },

  // Reglas para todo el codigo fuente de la aplicacion
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: { version: '18.3' },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'jsx-a11y': jsxA11y,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.flat.recommended.rules,
      ...react.configs.flat['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,

      // React 18 con el JSX transform nuevo: no hace falta importar React
      'react/react-in-jsx-scope': 'off',

      // El proyecto es JavaScript sin TypeScript: validar props con prop-types
      // seria ruido en componentes que solo leen JSON local. Se asume el
      // contrato de datos documentado en el SRS seccion 3.
      'react/prop-types': 'off',

      // Hot reload de Vite: un archivo de componente debe exportar componentes
      'react-refresh/only-export-components': [
        'error',
        { allowConstantExport: true },
      ],

      // Variables sin usar son error, salvo argumentos precedidos por _
      'no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],

      // Higiene general
      'no-console': ['error', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'always'],
      'prefer-const': 'error',
      'no-var': 'error',
    },
  },

  // Archivos de configuracion: corren en Node, no en el navegador
  {
    files: ['*.config.js', 'eslint.config.js'],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
]
