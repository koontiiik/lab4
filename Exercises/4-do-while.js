'use strict';

const sum = (...args) => {
  let result = 0;
  let i = 0;
  if (args.length === 0) return result;
  do {
    result += args[i];
    i++;
  } while (i < args.length);
  return result;
};

module.exports = { sum };
