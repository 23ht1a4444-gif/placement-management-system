# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Key React Concepts Implemented

### 1. Difference between Class Components and Functional Components
* **Functional Components:** These are simple JavaScript functions that accept props as arguments and return JSX. They use React Hooks (like `useState` and `useEffect`) to manage state and lifecycle methods, making the code cleaner, shorter, and easier to read.
* **Class Components:** These are ES6 classes that extend `React.Component` and require a `render()` method to return JSX. They manage state using `this.state` and rely on traditional lifecycle methods (like `componentDidMount`), which usually makes the code more verbose.

### 2. Explanation of Props (Read-Only Nature)
* **Props (Properties):** In React, props are used to pass data from a parent component down to a child component. 
* **Read-Only Nature:** Props are strictly immutable (read-only). A child component can only consume the data it receives but cannot modify the props within itself. This ensures a predictable, one-way data flow throughout the application.

### 3. Role of main.jsx
* **Application Entry Point:** `main.jsx` acts as the root entry point for the entire React application built with Vite.
* **Rendering the App:** Its primary responsibility is to boot up the React application by mounting and rendering the root component (`App.jsx`) into the actual HTML DOM element (specifically, the `<div id="root"></div>` defined in the `index.html` file).