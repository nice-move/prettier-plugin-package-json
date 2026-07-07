import { parsers as temp } from 'prettier/parser-babel';

import { normalize } from './normalize.mjs';

export const name = 'prettier-plugin-package-json';

export const parsers = {
  'package-json': {
    ...temp['json-stringify'],
    preprocess: normalize,
  },
};
