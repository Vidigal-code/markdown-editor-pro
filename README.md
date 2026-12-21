# Markdown Editor

## Description
Markdown Editor is a React-based project for editing Markdown text, with support for emojis, styling via Styled Components, and secure rendering using Rehype and Remark.

## Project Structure
- **Framework:** React + Vite
- **Language:** TypeScript
- **Styling:** Styled Components
- **Markdown Rendering:** React Markdown + Remark GFM + Rehype
- **Routing Management:** React Router DOM

## Usage Instructions
### Installation
```sh
npm install
```

### Development Environment
```sh
npm run dev
```

### Project Build
```sh
npm run build
```

### Code Linting
```sh
npm run lint
```

### Tests
```sh
npm run test
```

### Preview Build
```sh
npm run preview
```

## Source Layout
| Path | Responsibility |
|------|----------------|
| `src/api` | Remote requests |
| `src/assets/lang` | Translations |
| `src/assets/layouts` | Theme registry (`config.json`) and templates |
| `src/components` | UI components and their styles |
| `src/hooks` | State and persistence |
| `src/services` | PDF and HTML export |
| `src/utils` | Pure helpers |

## Themes
Theme families come in dark and light versions (`default` is light only). To add one:

1. Create `src/assets/layouts/templates/<name>-dark.json` and `<name>-light.json`.
2. Register both in the `layouts` list of `src/assets/layouts/config.json`, using `<name>-1-dark` and `<name>-1-light` as `supportsLightAndDarkModesReference`.

`npm run test` checks that every template is registered, paired and readable (WCAG AA). Pushing to `main` runs lint, tests and build, and publishes to GitHub Pages only if all of them pass.

`config.json` also defines `hideThemeSelector`, `langDefault` and `themeDefault`.

## Example

[Click Here to view the GitHub Repository](https://vidigal-code.github.io/markdown-editor-pro)


![GIF Exemplo / Example GIF](https://github.com/Vidigal-code/markdown-editor-pro/blob/main/src/assets/example.gif?raw=true)



## Notes
This project uses **Vite** for development and build, **ESLint** for code validation, and **TypeScript** for safe typing. Markdown is securely rendered using **Rehype** and **Remark**.

