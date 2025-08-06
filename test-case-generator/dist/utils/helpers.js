"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatTestCase = formatTestCase;
exports.logError = logError;
function formatTestCase(testCase) {
    return `Test Case: ${testCase.name}\nDescription: ${testCase.description}\nSteps: ${testCase.steps.join('\n')}`;
}
function logError(error) {
    console.error(`Error: ${error.message}`);
}
