---
name: code-review
description: Reviews code for quality, maintainability, and adherence to best practices. Use when evaluating code changes, identifying issues, or providing feedback on code implementation.
---

When reviewing code, always include:

1. **Check for adherence to coding standards**: Ensure the code follows the project's style guide and best practices
2. **Look for potential bugs or issues**: Identify any logical errors, edge cases, or performance concerns
3. **Evaluate code structure and organization**: Assess the overall design and maintainability of the code
4. **Consider readability and documentation**: Ensure the code is easy to understand and well-documented
5. **Always run `npm run lint && npm run build`**: Make sure the code passes linting and builds successfully without errors when there are staged changes. This helps catch syntax errors, type issues, and other problems early in the review process.
6. **List down file names and line numbers**: When providing feedback, specify the exact location of the issue in the code for clarity and ease of reference.