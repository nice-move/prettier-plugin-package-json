import test from 'ava';
import { format } from 'prettier';

import * as plugin from '../dist/index.mjs';

async function formatter(t, code) {
  const output = await format(code, {
    plugins: [plugin],
    parser: 'package-json',
  });

  t.snapshot(output);
}

const original = `{
  "name": "prettier-plugin-package-json ",

    "author": "abc<abc@example.com>(http://example.com)",

  "main": "./index.js",
  "typings":"","keywords":["o","c"],
  "preferGlobal": false,
  "license": "unlicensed ",  "workspaces":["ff/*","ff/*","a/*"],
  "files":["l","l","a"],"version"          :"   ",
"resolutions":{
  "b":"","a":""
},"engines":{"node":"d || ^7||   ^4 ||   < 5","npm":"  4|| >  8"}
,"repository":"https://github.com/nice-move/prettier-plugin-package-json.git"}
`;

test('Usage', formatter, original);

test('Empty', formatter, '{}');

test('preserves condition order in exports and imports', async (t) => {
  const conditions = {
    types: './index.d.ts',
    import: './index.mjs',
    require: './index.cjs',
    default: './fallback.js',
  };
  const pkg = {
    exports: { '.': conditions },
    imports: { '#internal': [{ node: conditions, default: './other.js' }] },
    resolutions: { b: '2', a: '1' },
  };
  const output = await format(JSON.stringify(pkg), {
    parser: 'package-json',
    plugins: [plugin],
  });
  const result = JSON.parse(output);

  t.deepEqual(Object.keys(result.exports['.']), Object.keys(conditions));
  t.deepEqual(Object.keys(result.imports['#internal'][0]), ['node', 'default']);
  t.deepEqual(
    Object.keys(result.imports['#internal'][0].node),
    Object.keys(conditions),
  );
  t.deepEqual(Object.keys(result.resolutions), ['a', 'b']);
});

test('keeps scripts with double quotes valid JSON on repeated runs', async (t) => {
  const scripts = { lint: 'eslint "src/**/*.js"' };
  const options = { parser: 'package-json', plugins: [plugin] };
  const output = await format(JSON.stringify({ scripts }), options);

  t.deepEqual(JSON.parse(output).scripts, scripts);
  t.is(await format(output, options), output);
});
