/* eslint strict: 0, global-require: 0 */

'use strict';

const test = require('tape');

test('all entry points parse', (t) => {
  t.doesNotThrow(() => require('..'), 'index does not throw');
  t.doesNotThrow(() => require('../base'), 'base does not throw');
  t.doesNotThrow(() => require('../legacy'), 'legacy does not throw');
  t.doesNotThrow(() => require('../whitespace'), 'whitespace does not throw');
  t.doesNotThrow(() => require('../hooks'), 'hooks does not throw');

  const whitespace = require('../whitespace');
  const noUndef = whitespace.rules['no-undef'];
  t.equal(Array.isArray(noUndef) ? noUndef[0] : noUndef, 'warn', 'non-whitespace errors are warnings');

  t.end();
});
