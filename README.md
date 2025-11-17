# FizzBuzz Fibonacci Combo Application

A React-based web application that combines the FizzBuzz application with the Fibonacci sequence. This application generates a Fibonacci sequence and applies FizzBuzz substitution rules to each number in the sequence.

## What It Does

The application accepts user inputs to customize both the FizzBuzz rules and Fibonacci sequence generation:

- **FizzBuzz Configuration**: Set custom divisors and replacement phrases (defaults: divisor1=3, divisor2=5, phrase1="fizz", phrase2="buzz")
- **Fibonacci Configuration**: Define the sequence parameters using the formula F(x) = F(x-y) + F(x-z) (defaults: x=6, y=1, z=2)

The output displays the Fibonacci sequence up to F(x), with numbers replaced by FizzBuzz phrases based on divisibility rules.

**Example**: Using all defaults with x=6, the output would be: `1, 1, fizz, buzz, 8`

## Building and Running

### Prerequisites

- Node.js (v18 or higher recommended) required for development and debugging but not for production or executing.
- npm

### Installation

```bash
npm install
```

### Development Mode

```bash
npm run dev
```

This starts the development server with hot module replacement (HMR). Open your browser to the URL displayed in the terminal (typically `http://localhost:5173`).

### Production Build

Not ready for production.  Currently not handling 0 and negative numbers to give a pop up in the fibonacci sequence generator.

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

This locally previews the production build.

### Linting

```bash
npm run lint
```

This runs ESLint with type-aware rules to check code quality.

## Class Structure

The application uses three main TypeScript classes that work together:

### Core Classes

1. **FizzBuzz** (`FizzBuzz.ts`)
   - Evaluates numbers based on configurable divisibility rules
   - Returns appropriate phrases ("fizz", "buzz", "fizzbuzz") or empty string
   - Supports custom divisors and phrases

2. **FibonacciSequence** (`FibonacciSequence.ts`)
   - Generates generalized Fibonacci sequences
   - Uses the formula: F(x) = F(x-y) + F(x-z)
   - Supports custom sequence parameters (x, y, z)

3. **FizzBuzzFibonacci** (`FizzBuzzFibonacci.ts`)
   - Combines both FizzBuzz and FibonacciSequence classes
   - Generates a Fibonacci sequence and applies FizzBuzz substitutions
   - Returns an array of numbers and phrases

### Architecture Diagram

![FizzBuzz Fibonacci Class Structure](fizzbuzz_fibonacci_combo_class.png)

The `FizzBuzzFibonacci` class uses composition to integrate both `FizzBuzz` and `FibonacciSequence`, creating instances of each and coordinating their behavior to produce the combined output.

## Technology Stack

- **React** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and development server
- **ESLint** - Code linting with type-aware rules
- **CSS** - Styling

## Project Structure

```
src/
├── App.tsx                  # Main React component with UI
├── App.css                  # Application styles
├── FizzBuzz.ts             # FizzBuzz logic class
├── FibonacciSequence.ts    # Fibonacci sequence generator
├── FizzBuzzFibonacci.ts    # Combined class
├── main.tsx                # Application entry point
└── index.css               # Global styles
```

## Application Diagrams
Install the official Mermaid chart extension to view the .mmd diagrams.
A png image of the class diagram is also included.
