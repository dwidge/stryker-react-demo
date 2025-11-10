# Documentation Guidelines

## Core Principles

- **Focus on "What" and "Why":** Describe the purpose, features, and responsibilities of a module. Avoid deep dives into "How" it's implemented, as that belongs in the code itself.
- **Reflect Architecture:** Ensure the documentation aligns with the architectural layers and dependency rules outlined in [ARCHITECTURE](/ARCHITECTURE.md).
- **Maintain Up-to-Date:** Documentation should be updated whenever significant changes occur in the module's functionality or dependencies.

## Markdown Structure

All `.md` files should follow a consistent structure:

- **Title:** `# [Module Name]`
  - A clear, descriptive title for the module (e.g., `# Settings Screen`, `# useItem Hook`).
- **Description:** `## Description`
  - A concise paragraph explaining the module's primary purpose and role within the application.
- **Features:** `## Features`
  - A bulleted list detailing the key functionalities or responsibilities provided by this module.
- **Dependencies:** `## Dependencies`
  - A bulleted list of **direct internal dependencies**.
  - Always include the path to the dependency's `.md` file.
  - Use relative paths for dependencies within the same parent directory (e.g., `./UsageTracking.md`).
  - Use absolute paths from `src` for dependencies in other layers or distant directories (e.g., `/src/hook/GameCore.md`).
  - Do **not** list common external libraries (e.g., `react`, `preact`).
  - If a module has no dependencies, just leave a blank line under the `## Dependencies` header.
