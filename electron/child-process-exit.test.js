const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { resolveChildProcessExitAction } = require('./child-process-exit');

describe('resolveChildProcessExitAction', () => {
    it('ignores exits with no code (intentional kill)', () => {
        assert.equal(resolveChildProcessExitAction(null, 'linux'), 'ignore');
        assert.equal(resolveChildProcessExitAction(undefined, 'linux'), 'ignore');
    });

    it('treats exit code 0 as normal shutdown without crash dialog', () => {
        assert.equal(resolveChildProcessExitAction(0, 'linux'), 'quit');
        assert.equal(resolveChildProcessExitAction(0, 'win32'), 'quit');
        assert.equal(resolveChildProcessExitAction(0, 'darwin'), 'quit');
    });

    it('shows crash dialog for non-zero exit codes', () => {
        assert.equal(resolveChildProcessExitAction(1, 'linux'), 'crash');
        assert.equal(resolveChildProcessExitAction(137, 'linux'), 'crash');
    });

    it('shows Visual C++ redistributable message on Windows for code 3221225781', () => {
        assert.equal(resolveChildProcessExitAction(3221225781, 'win32'), 'vc-redist');
        assert.equal(resolveChildProcessExitAction(3221225781, 'linux'), 'crash');
    });
});