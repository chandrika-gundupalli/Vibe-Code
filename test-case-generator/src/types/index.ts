export interface TestCase {
    id: string;
    description: string;
    steps: string[];
    expectedResult: string;
}

export interface GeneratorOptions {
    includeEdgeCases: boolean;
    maxSteps: number;
    priority: 'low' | 'medium' | 'high';
}