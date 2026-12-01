import borgarLint from '@borgar/eslint-config';
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import jsdoc from 'eslint-plugin-jsdoc';
import tseslint from 'typescript-eslint';

export default defineConfig([
  { ignores: [ 'dist/', 'docs/' ] },
  {
    files: [ '**/*.ts' ],
    plugins: { js },
    extends: [ 'js/recommended' ],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { projectService: { allowDefaultProject: [ 'tsup.config.ts' ] } },
    },
  },
  tseslint.configs.recommended,
  borgarLint.config.recommended,
  borgarLint.config.stylistic({
    commaDangle: true,
    singleBlocks: true,
    lineLength: 100,
  }),
  {
    rules: {
      'no-shadow': 'off',
      // type and interface members end with a comma, also on the last line
      '@stylistic/member-delimiter-style': [ 'error', {
        multiline: { delimiter: 'semi', requireLast: true },
        singleline: { delimiter: 'semi', requireLast: false },
      } ],
    },
  },
  {
    files: [ '**/*.js' ],
    extends: [ tseslint.configs.disableTypeChecked ],
  },
  {
    // Doc comments. These rules all pass on the current code.
    files: [ '**/*.ts' ],
    plugins: { jsdoc },
    settings: {
      jsdoc: {
        mode: 'typescript',
        tagNamePreference: {
          augments: 'extends',
          defaultValue: 'default',
        },
      },
    },
    rules: {
      'jsdoc/check-tag-names': [ 'error', {
        definedTags: [ 'group', 'min', 'max', 'pattern' ],
      } ],
      'jsdoc/multiline-blocks': [ 'error', {
        noFinalLineText: true,
        noSingleLineBlocks: true,
      } ],
      'jsdoc/empty-tags': 'error',
      'jsdoc/no-types': 'error',
      'jsdoc/valid-types': 'error',
      'jsdoc/check-alignment': 'error',
      'jsdoc/no-bad-blocks': 'error',
      'jsdoc/no-multi-asterisks': 'error',
      'jsdoc/no-blank-blocks': 'error',
      'jsdoc/no-blank-block-descriptions': 'error',
      'jsdoc/require-asterisk-prefix': 'error',
      'jsdoc/check-line-alignment': 'error',
      'jsdoc/require-jsdoc': [ 'error', {
        publicOnly: true,
        require: { FunctionDeclaration: false },
        contexts: [ 'TSTypeAliasDeclaration' ],
      } ],
    },
  },
]);
