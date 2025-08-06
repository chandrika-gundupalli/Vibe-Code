# Test Case Generator

This project is designed to automate the generation of test cases based on specified criteria. It provides a structured approach to creating, validating, and formatting test cases, making it easier for developers to ensure their code is thoroughly tested.

## Project Structure

- **src/app.ts**: Entry point of the application. Initializes the application and sets up configurations for generating test cases.
- **src/generators/testCaseGenerator.ts**: Contains the `TestCaseGenerator` class with methods to generate and validate test cases.
- **src/utils/helpers.ts**: Utility functions for formatting test cases and logging errors.
- **src/types/index.ts**: Defines interfaces for `TestCase` and `GeneratorOptions`.

## Features

- **Generate Test Cases**: Create new test cases based on provided specifications.
- **Validate Test Cases**: Check the validity of existing test cases.
- **Format Test Cases**: Convert test cases into a readable string format.
- **Error Logging**: Log errors to the console or a file for easier debugging.

## Installation

To install the necessary dependencies, run:

```
npm install
```

## Usage

To run the application, use the following command:

```
npm start
```

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.