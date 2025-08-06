"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const testCaseGenerator_1 = __importDefault(require("./generators/testCaseGenerator"));
const app = (0, express_1.default)();
const port = process.env.PORT || 3000;
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.json());
// Serve static files (login.html, etc.)
app.use(express_1.default.static(path_1.default.join(__dirname, 'public')));
// Login page route
app.get('/login', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, 'public', 'login.html'));
});
let failedAttempts = {};
// Add a route to reset failed attempts for demo/testing
app.post('/reset-failed-attempts', (req, res) => {
    failedAttempts = {};
    res.json({ success: true, message: 'Failed attempts reset.' });
});
// Handle login POST
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: 'Fields cannot be empty' });
    }
    if (!failedAttempts[username])
        failedAttempts[username] = 0;
    if (failedAttempts[username] >= 5) {
        return res.status(403).json({ error: 'Account locked. Too many failed attempts.' });
    }
    if (username === 'chandrika' && password === 'gundupalli') {
        failedAttempts[username] = 0;
        return res.json({ success: true, redirect: '/dashboard' });
    }
    failedAttempts[username]++;
    return res.status(401).json({ error: 'Incorrect username or password' });
});
// Dashboard route
app.get('/dashboard', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, 'public', 'dashboard.html'));
});
// Forgot password route
app.get('/forgot-password', (req, res) => {
    res.send('<h1>Forgot Password Page</h1>');
});
const testCaseGenerator = new testCaseGenerator_1.default();
app.post('/generate-test-case', (req, res) => {
    const specifications = req.body;
    const testCase = testCaseGenerator.generateTestCase(specifications);
    res.json(testCase);
});
app.post('/validate-test-case', (req, res) => {
    const testCase = req.body;
    const isValid = testCaseGenerator.validateTestCase(testCase);
    res.json({ valid: isValid });
});
// Serve test results (mocked for now)
app.get('/test-results', (req, res) => {
    // These should be dynamically generated or read from a file in a real scenario
    res.json([
        { name: 'Should display login page', status: 'PASS' },
        { name: 'Should show error for empty fields', status: 'PASS' },
        { name: 'Should display forgot password page', status: 'PASS' },
        { name: 'Should be responsive on mobile', status: 'PASS' },
        { name: 'Should show error if only one field is filled', status: 'PASS' }
    ]);
});
app.listen(port, () => {
    console.log(`Test Case Generator app listening at http://localhost:${port}`);
});
