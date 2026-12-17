import { describe, expect, it } from 'vitest';
import { toCsv } from './csv';

describe('toCsv', () => {
  it('quotes commas, quotes and newlines', () => {
    expect(toCsv(['a', 'b'], [['x,y', 'say "hi"'], ['l1\nl2', 3]])).toBe('a,b\r\n"x,y","say ""hi"""\r\n"l1\nl2",3');
  });
  it('neutralises spreadsheet formulas but keeps plain negative numbers', () => {
    expect(toCsv(['a'], [['=SUM(A1)'], ['-5'], ['@cmd']])).toBe("a\r\n'=SUM(A1)\r\n-5\r\n'@cmd");
  });
});
