# Architectural Specification: Unidirectional Dependency Flow for React/TypeScript Projects

## Core Principles and Objectives

The primary objective is to enforce a **rigorous, unidirectional dependency flow** across the entire codebase. This structure is designed to maximize **encapsulation**, promote **loose coupling**, and ensure **flexibility** for future scaling and refactoring.

- **Logic Centralization:** All state management and business logic must be centralized within the **`hook`** layer.
- **Unidirectional Flow:** Dependencies must strictly flow **downward** or **sideways** (within the same layer) and are **never permitted to flow upward** in the established hierarchy.
- **No Circular Dependencies:** Circular imports are strictly forbidden at all levels (e.g., component A cannot import component B if component B imports A).

## Architectural Layers and Responsibilities

The project must be organized into distinct directories corresponding to the architectural layers, defined by the following hierarchy.

| Layer (Directory) | Primary Responsibility                                                                                                                                                                                   |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`app`**         | Application entry point, routing, and global setup (e.g., `<App />`, `index.tsx`).                                                                                                                       |
| **`provider`**    | Global state/context provision, modals/overlays setup, and managing cross-cutting concerns (e.g., AuthenticationProvider, ThemeProvider).                                                                |
| **`screen`**      | Full-page views, overlays, or top-level containers (e.g., `HomeScreen`, `SettingsScreen`, `ToastNotification`,`FilePicker`).                                                                             |
| **`component`**   | Reusable UI elements, from atomic elements to complex groupings.                                                                                                                                         |
| **`hook`**        | Custom React Hooks. The exclusive location for all business logic, data fetching, and composition logic.                                                                                                 |
| **`service`**     | Abstract API/Network clients, external SDK configuration, and wrappers for system-level concerns (e.g., Analytics, Local Storage, API Client). Can be implemented as plain TS functions, or React hooks. |
| **`context`**     | React Context definitions. They act solely as data containers, state registers, or abstract API interfaces.                                                                                              |
| **`util`**        | Pure TypeScript/JavaScript utility functions. Must contain zero React logic.                                                                                                                             |
| **`type`**        | All shared TypeScript types, interfaces, and enums.                                                                                                                                                      |

## Detailed Dependency Rules

### The Strict Hierarchy (Downward Flow)

The dependency flow must strictly adhere to the following hierarchy, where a layer is permitted to import code from any layer _below_ it, or from another file _within_ the same layer (sideways), provided no circular dependency is created.

$$\text{App} \to \textbf{Provider} \to \text{Screen} \to \text{Component} \to \text{Hook} \to \textbf{Service} \to \text{Context} \to \text{Util} \to \text{Type}$$

### Component, Hook, and Screen Rules

- **Components** may depend on **Hooks**.
- **Hooks** **cannot** depend on **Components**.
- **Screens** may depend on **Components** and **Hooks**.
- **Components** **cannot** depend on **Screens**.
- **Hooks** may depend on **Services**.

### Layer Locality and Sharing Rule

To reduce unnecessary boilerplate and file count:

- If a **Hook**, **Type**, or **Util** is **only used within a single module** (e.g., only inside a specific Screen or Component, and is not exported), it may be defined **inline** or **alongside** in the module's own subdir (e.g., in a local `.ts` or `.css`).
- If the item is **exported and shared by two or more modules**, it **must** be moved to its dedicated architectural layer (`hook`, `type`, `util`, etc.).

### Context and Logic Implementation

- **Contexts** must not contain business logic implementations.
- If a Context exposes an asynchronous function or state modifier, the implementation of that function **must reside within the `hook` or `service` layer**. Contexts serve as "pointers" or "interfaces" to the logic implemented elsewhere.

## Modals and Overlays

A **Modal** or **Overlay** is a self-contained view, implemented as a component in **`screen`** and registered for invocation at the **`provider`** level using a **`context`**.

- Define a type for an invoker function (in the `type` layer) to take arguments for the modal and return a result.
- Define a Context (in the `context` layer) to register the async invoker function.
- Implement the modal or overlay component (in the `screen` layer) with parameters for the invoker arguments and a callback to return the result or signal dismissal.
- Hook up the component, the invoker function, and context in the `provider` layer. The main `app` component will then render the primary `<ModalProvider />` from this layer.

This allows for highly encapsulated, asynchronous modal workflows that abstract their presentation logic from the calling component/screen.
