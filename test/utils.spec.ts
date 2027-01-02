import type { Linter } from 'eslint';
import { beforeEach, expect, test } from 'vitest';

import { getOptionsForFormatting } from 'prettier-eslint';
import type { PrettierOptions } from 'prettier-eslint';

const getPrettierOptionsFromESLintRulesTests: Array<{
  rules: Linter.RulesRecord;
  options: PrettierOptions;
  prettierOptions?: PrettierOptions;
  fallbackPrettierOptions?: PrettierOptions;
}> = [
  {
    rules: {
      'max-len': [2, 120, 2],
      indent: [2, 2, { SwitchCase: 1 }],
      quotes: [2, 'single', { avoidEscape: true, allowTemplateLiterals: true }],
      'comma-dangle': [
        2,
        {
          arrays: 'always-multiline',
          objects: 'always-multiline',
          imports: 'always-multiline',
          exports: 'always-multiline',
          functions: 'always-multiline',
        },
      ],
      'object-curly-spacing': [2, 'never'],
    },
    options: {
      printWidth: 120,
      tabWidth: 2,
      singleQuote: true,
      trailingComma: 'all',
      bracketSpacing: false,
    },
  },
  {
    rules: { 'object-curly-spacing': [2, 'always'] },
    options: { bracketSpacing: true },
  },
  {
    rules: { 'object-curly-spacing': [2, 'never'] },
    options: { bracketSpacing: false },
  },
  { rules: { 'max-len': 2 }, options: {} },
  {
    rules: { 'comma-dangle': [2, 'never'] },
    options: { trailingComma: 'none' },
  },
  {
    rules: { 'comma-dangle': [2, 'always'] },
    options: { trailingComma: 'es5' },
  },
  {
    rules: {
      'comma-dangle': [
        2,
        {
          arrays: 'always-multiline',
          objects: 'always-multiline',
          imports: 'always-multiline',
          exports: 'always-multiline',
          functions: 'always-multiline',
        },
      ],
    },
    options: { trailingComma: 'all' },
  },
  {
    rules: {
      'comma-dangle': [
        2,
        {
          arrays: 'always-multiline',
          objects: 'always-multiline',
          imports: 'always-multiline',
          exports: 'always-multiline',
          functions: 'never',
        },
      ],
    },
    options: { trailingComma: 'es5' },
  },
  {
    rules: {
      'comma-dangle': [
        2,
        {
          arrays: 'never',
          objects: 'never',
          imports: 'never',
          exports: 'never',
          functions: 'never',
        },
      ],
    },
    options: { trailingComma: 'none' },
  },
  {
    rules: { 'max-len': ['error', { code: 120 }] },
    options: { printWidth: 120 },
  },
  { rules: { quotes: [2, 'double'] }, options: { singleQuote: false } },
  { rules: { quotes: [2, 'backtick'] }, options: { singleQuote: false } },
  {
    rules: {
      'comma-dangle': [
        2,
        {
          imports: 'never',
          exports: 'never',
        },
      ],
    },
    options: { trailingComma: 'none' },
  },
  {
    rules: { 'comma-dangle': [2, 'always-multiline'] },
    options: { trailingComma: 'es5' },
  },
  {
    rules: {},
    options: { bracketSameLine: true },
    fallbackPrettierOptions: { bracketSameLine: true },
  },
  {
    rules: { 'react/jsx-closing-bracket-location': [2, 'after-props'] },
    options: { bracketSameLine: true },
  },
  {
    rules: { 'react/jsx-closing-bracket-location': [2, 'tag-aligned'] },
    options: { bracketSameLine: false },
  },
  {
    rules: {
      'react/jsx-closing-bracket-location': [
        2,
        {
          nonEmpty: 'after-props',
        },
      ],
    },
    options: { bracketSameLine: true },
  },
  {
    rules: {
      'react/jsx-closing-bracket-location': [2, { location: 'after-props' }],
    },
    options: { bracketSameLine: true },
  },
  {
    rules: {
      'react/jsx-closing-bracket-location': [
        2,
        { location: 'after-props', nonEmpty: 'tag-aligned' },
      ],
    },
    options: { bracketSameLine: false },
  },
  {
    rules: {
      'arrow-parens': [2, 'always'],
    },
    options: { arrowParens: 'always' },
  },
  {
    rules: {
      'arrow-parens': [2, 'as-needed'],
    },
    options: { arrowParens: 'avoid' },
  },
  {
    rules: {
      'prettier/prettier': [2, { singleQuote: false }],
      quotes: [2, 'single'],
    },
    options: {
      singleQuote: false,
    },
  },

  // If an ESLint rule is disabled fall back to prettier defaults.
  { rules: { 'max-len': [0, { code: 120 }] }, options: {} },
  { rules: { quotes: ['off', 'single'] }, options: {} },
  { rules: { quotes: ['off', 'backtick'] }, options: {} },
  { rules: { semi: 'off' }, options: {} },
  { rules: { semi: ['off', 'never'] }, options: {} },
  { rules: { semi: ['warn', 'always'] }, options: {} },
  { rules: { semi: ['warn', 'always'] }, options: { semi: true } },
  { rules: { semi: ['error', 'never'] }, options: { semi: false } },
  { rules: { semi: [2, 'never'] }, options: { semi: false } },
  { rules: { semi: [2, 'never'] }, options: { semi: false } },
  { rules: { indent: 'off' }, options: {} },
  { rules: { indent: ['off', 'tab'] }, options: {} },
  { rules: { indent: ['warn', 2] }, options: { tabWidth: 2 } },
  { rules: { indent: ['warn', 4] }, options: { tabWidth: 4 } },
  { rules: { indent: ['error', 'tab'] }, options: { useTabs: true } },
  { rules: { indent: [2, 'tab'] }, options: { useTabs: true } },
  { rules: { 'react/jsx-closing-bracket-location': [0] }, options: {} },
  { rules: { 'arrow-parens': [0] }, options: {} },
];

beforeEach(() => {
  globalThis.__PRETTIER_ESLINT_TEST_STATE__ = {};
});

for (const [
  index,
  { rules, options, prettierOptions, fallbackPrettierOptions },
] of getPrettierOptionsFromESLintRulesTests.entries()) {
  test(`getPrettierOptionsFromESLintRulesTests ${index}`, () => {
    const { prettier } = getOptionsForFormatting(
      { rules },
      prettierOptions,
      fallbackPrettierOptions,
    );
    expect(prettier).toMatchObject(options);
  });
}

test('if prettierOptions are provided, those are preferred', () => {
  const { prettier } = getOptionsForFormatting(
    { rules: { quotes: [2, 'single'] } },
    {
      singleQuote: false,
    },
  );
  expect(prettier).toMatchObject({ singleQuote: false });
});

test('if fallbacks are provided, those are preferred over disabled eslint rules', () => {
  const { prettier } = getOptionsForFormatting(
    { rules: { quotes: [0] } },
    {},
    { singleQuote: true },
  );
  expect(prettier).toMatchObject({ singleQuote: true });
});

test('numeric indent rules take precedence over a useTabs fallback', () => {
  const { prettier } = getOptionsForFormatting(
    { rules: { indent: ['error', 4] } },
    {},
    { useTabs: true },
  );
  expect(prettier).toMatchObject({ tabWidth: 4, useTabs: false });
});

test('useTabs fallbacks still apply if indent is disabled', () => {
  const { prettier } = getOptionsForFormatting(
    { rules: { indent: ['off', 4] } },
    {},
    { useTabs: true },
  );
  expect(prettier.useTabs).toBe(true);
});

test('explicit useTabs options still override numeric indent rules', () => {
  const { prettier } = getOptionsForFormatting(
    { rules: { indent: ['error', 4] } },
    { useTabs: true },
  );
  expect(prettier.useTabs).toBe(true);
});

test('if comma-dangle is disabled or null, fall back to fallbackPrettierOptions or undefined', () => {
  const disabled = getOptionsForFormatting({
    rules: { 'comma-dangle': ['off'] },
  });
  expect(disabled.prettier.trailingComma).toBeUndefined();

  const disabledWithFallback = getOptionsForFormatting(
    { rules: { 'comma-dangle': ['off'] } },
    {},
    { trailingComma: 'all' },
  );
  expect(disabledWithFallback.prettier.trailingComma).toBe('all');

  const disabledWithValue = getOptionsForFormatting(
    { rules: { 'comma-dangle': [0, 'never'] } },
    {},
    { trailingComma: 'all' },
  );
  expect(disabledWithValue.prettier.trailingComma).toBe('all');

  const nullValue = getOptionsForFormatting(
    { rules: { 'comma-dangle': ['error', null] } },
    {},
    { trailingComma: 'es5' },
  );
  expect(nullValue.prettier.trailingComma).toBe('es5');
});

test('if fallbacks are provided, those are used if not found in eslint', () => {
  const { prettier } = getOptionsForFormatting({ rules: {} }, undefined, {
    singleQuote: false,
  });
  expect(prettier).toMatchObject({ singleQuote: false });
});

test('eslint max-len.tabWidth value should be used for tabWidth when tabs are used', () => {
  const { prettier } = getOptionsForFormatting({
    rules: {
      indent: ['error', 'tab'],
      'max-len': [2, { tabWidth: 4 }],
    },
  });

  expect(prettier).toMatchObject({
    tabWidth: 4,
    useTabs: true,
  });
});

for (const [maxLen, tabWidth] of [
  [['error', 120], undefined],
  [['error', 120, 4], 4],
  [['error', 100, { tabWidth: 2 }], 2],
  [['error', 100, 8, { tabWidth: 2 }], 8],
  [['off', 120, 4], undefined],
  ['error', undefined],
] satisfies Array<[Linter.RuleEntry, number | undefined]>) {
  test(`eslint max-len ${JSON.stringify(maxLen)} gives tabWidth ${tabWidth} when tabs are used`, () => {
    const { prettier } = getOptionsForFormatting({
      rules: { indent: ['error', 'tab'], 'max-len': maxLen },
    });

    expect(prettier.tabWidth).toBe(tabWidth);
  });
}

test('eslint config has only necessary properties', () => {
  const { eslint } = getOptionsForFormatting({
    languageOptions: { globals: { window: false } },
    rules: { 'no-with': 'error', quotes: [2, 'single'] },
  });
  expect(eslint).toMatchObject({
    fix: true,
    rules: { quotes: [2, 'single'] },
  });
});

test('Turn off unfixable rules', () => {
  const { eslint } = getOptionsForFormatting({
    rules: {
      'global-require': 'error',
      quotes: ['error', 'double'],
    },
  });

  expect(eslint).toMatchObject({
    rules: {
      'global-require': ['off'],
      quotes: ['error', 'double'],
    },
    fix: true,
  });
});
