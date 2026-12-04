# Periodic Table of the Elements

An interactive, modern, and responsive periodic table web application.

![Periodic Table](https://img.shields.io/badge/Elements-118-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- Classic 18-column periodic table layout
- Color-coded by element category (alkali metals, transition metals, lanthanides, actinides, etc.)
- Hover effects for better interaction
- Click any element to open a detailed information modal including:
  - Atomic number & mass
  - Group and period
  - Electron configuration
  - State at standard temperature and pressure
  - Short description
- Fully responsive design (works on desktop, tablet, and mobile)
- Clean dark theme

## Live Demo

Just open `index.html` in any modern browser, or serve the folder with any static file server.

```bash
# Example using Python
python -m http.server 8080
```

Then visit `http://localhost:8080`

## Project Structure

```
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive layout
├── elements.js     # Complete data for all 118 elements
└── app.js          # Table rendering and modal logic
```

## Categories

| Color | Category |
|-------|----------|
| Red | Alkali metal |
| Orange | Alkaline earth metal |
| Blue | Transition metal |
| Purple | Post-transition metal |
| Yellow | Metalloid |
| Green | Nonmetal |
| Teal | Halogen |
| Pink | Noble gas |
| Cyan | Lanthanide |
| Emerald | Actinide |
| Gray | Unknown properties |

## License

MIT
