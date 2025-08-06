export function formatTestCase(testCase: any): string {
    return `Test Case: ${testCase.name}\nDescription: ${testCase.description}\nSteps: ${testCase.steps.join('\n')}`;
}

export function logError(error: Error): void {
    console.error(`Error: ${error.message}`);
}