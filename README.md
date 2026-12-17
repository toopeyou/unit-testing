🧪 Unit Testing

A practical project for exploring and implementing unit testing in modern React and Next.js applications using Jest and React Testing Library.

The project provides a testing environment built with TypeScript, Jest, and Testing Library, with support for test execution, watch mode, and code coverage reporting.

🚀 Tech Stack
Technology	Purpose
Next.js 16	React framework
React 19	UI library
TypeScript	Static typing
Jest 30	Testing framework
React Testing Library	Component testing
jest-dom	DOM assertions
user-event	User interaction simulation
jsdom	Browser-like testing environment
ESLint	Code quality
⚙️ Getting Started
Prerequisites
Node.js
npm
Installation

Clone the repository:

bash
git clone https://github.com/toopeyou/unit-testing.git
cd unit-testing


Install dependencies:

bash
npm install


Start the development server:

bash
npm run dev


Open http://localhost:3000 in your browser.

🧪 Running Tests

Run all tests:

bash
npm test


Run tests in watch mode:

bash
npm run test:watch


Generate a test coverage report:

bash
npm run test:coverage


Run tests in CI mode:

bash
npm run test:ci

📜 Available Scripts
Command	Description
npm run dev	Start development server
npm run build	Build the application
npm start	Start production server
npm run lint	Run ESLint
npm test	Run all tests
npm run test:watch	Watch mode
npm run test:coverage	Generate coverage report
npm run test:ci	Run tests in CI mode
🎯 Testing Approach

This project uses Jest and React Testing Library to provide a foundation for testing React applications.

The testing environment supports:

Unit Testing — testing individual functions and isolated logic.
Component Testing — verifying React component rendering and behavior.
User Interaction Testing — simulating real user actions with user-event.
DOM Testing — checking rendered elements and their states with jest-dom.
Code Coverage — measuring how much of the code is covered by tests.
CI Testing — executing tests in continuous integration environments.
🛠️ Development Tools
Jest — test runner and assertion framework.
React Testing Library — testing components from the user's perspective.
jest-dom — additional DOM matchers.
user-event — realistic user interaction simulation.
jsdom — simulated browser environment.
ESLint — static code analysis.
📌 Project Goals

The main goal is to explore modern frontend testing practices and establish a reliable foundation for testing React and Next.js applications.

Areas of focus:

Writing maintainable and reliable tests.
Testing React components.
Verifying user interactions.
Testing application logic.
Working with mocks and asynchronous operations.
Understanding test coverage.
Following testing best practices.
📄 License

No license specified.
