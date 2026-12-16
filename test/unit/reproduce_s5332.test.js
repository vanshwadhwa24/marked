import { marked } from '../../lib/marked.esm.js';
import { describe, it } from 'node:test';
import assert from 'node:assert';

describe('Vulnerability Reproduction: S5332 (Insecure http protocol)', () => {
  it('should use https for www. autolinks instead of http', () => {
    const markdown = 'www.example.com';
    const html = marked.parse(markdown);
    // Before fix, this would be: <p><a href="http://www.example.com">www.example.com</a></p>
    assert.ok(html.includes('href="https://www.example.com"'), `Expected https in output, but got: ${html}`);
  });
});
