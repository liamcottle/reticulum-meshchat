/**
 * Decide how the Electron main process should react when the backend child exits.
 *
 * @param {number|null|undefined} code - Child process exit code
 * @param {string} platform - Node process.platform
 * @returns {'ignore'|'quit'|'vc-redist'|'crash'}
 */
function resolveChildProcessExitAction(code, platform) {
    if (code == null) {
        return 'ignore';
    }

    if (code === 0) {
        return 'quit';
    }

    if (code === 3221225781 && platform === 'win32') {
        return 'vc-redist';
    }

    return 'crash';
}

module.exports = {
    resolveChildProcessExitAction,
};