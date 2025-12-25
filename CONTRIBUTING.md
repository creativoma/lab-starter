# Contributing to Lab Starter

Thanks for your interest in contributing to Lab Starter! This document provides guidelines for contributing to this project.

## Code of Conduct

Please be respectful and considerate of others. We're all here to learn and build cool things together.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- A clear and descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Screenshots if applicable
- Your environment (OS, browser, Node version)

### Suggesting Enhancements

Enhancement suggestions are welcome! Please provide:

- A clear and descriptive title
- Detailed description of the proposed feature
- Why this enhancement would be useful
- Examples of how it would work

### Pull Requests

1. Fork the repo and create your branch from `main`
2. Make your changes
3. Ensure your code follows the existing style
4. Test your changes thoroughly
5. Update documentation if needed
6. Create a pull request with a clear description

## Development Setup

```bash
# Clone your fork
git clone https://github.com/your-username/lab-starter.git
cd lab-starter

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run linter
pnpm lint
```

## Code Style Guidelines

- Use TypeScript for type safety
- Follow the existing code structure
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components small and focused
- Use Tailwind CSS for styling

## Commit Messages

- Use clear and descriptive commit messages
- Start with a verb (Add, Fix, Update, Remove, etc.)
- Keep the first line under 50 characters
- Add detailed description if needed

Examples:

```
Add animation controls to Tweakpane
Fix view transition fallback for Safari
Update README with new examples
```

## Project Structure

```
src/
├── App.tsx          # Main component - your playground
├── main.tsx         # Entry point
├── global.css       # Global styles and view transitions
└── vite-env.d.ts    # TypeScript declarations
```

## Adding New Features

When adding new features:

1. **Keep it simple** - This is a starter template, not a framework
2. **Document it** - Update README with usage examples
3. **Make it optional** - Don't force dependencies on users
4. **Test it** - Ensure it works in supported browsers

## Dependencies

Be mindful when adding new dependencies:

- Is it really necessary?
- Is it well-maintained?
- Does it significantly increase bundle size?
- Are there lighter alternatives?

## Questions?

Feel free to open an issue with your question. We're here to help!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Lab Starter!
