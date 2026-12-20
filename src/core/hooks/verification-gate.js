const fs = require('fs');
const path = require('path');

class VerificationGate {
  constructor(options = {}) {
    this.logFile = options.logFile || path.join(require('os').homedir(), '.stigmergy', 'logs', 'verification-gate.log');
    this.strictMode = options.strictMode !== false;
    this._intercepted = false;
    this._originalLog = console.log;
  }

  interceptConsoleLog() {
    if (this._intercepted) return;
    this._intercepted = true;
    const gate = this;
    console.log = function (...args) {
      try {
        fs.mkdirSync(path.dirname(gate.logFile), { recursive: true });
        fs.appendFileSync(gate.logFile, `[${new Date().toISOString()}] ${args.map(String).join(' ')}\n`);
      } catch (_) {}
      gate._originalLog(...args);
    };
  }

  restoreConsoleLog() {
    if (this._intercepted) {
      console.log = this._originalLog;
      this._intercepted = false;
    }
  }
}

module.exports = { VerificationGate };
