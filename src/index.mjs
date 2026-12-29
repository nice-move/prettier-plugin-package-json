import parserBabel from 'prettier/parser-babel';

import { normalize } from './normalize.mjs';

export const name = 'prettier-plugin-package-json';

export const parsers = {
  'package-json': {
    ...parserBabel.parsers['json-stringify'],
    preprocess(text, options) {
      // The ESTree printer uses the parser name to enforce JSON quoting.
      Object.assign(options, { parser: 'json-stringify' });

      return normalize(text);
    },
  },
};
