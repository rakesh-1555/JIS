# React Dashboard Project

A modern, responsive dashboard application built with React, Vite, and Tailwind CSS. This project features a clean user interface with dark/light mode support, interactive charts, and a modular component structure.

## Features

- **Responsive Design**: Fully responsive layout that adapts to mobile, tablet, and desktop screens.
- **Dark/Light Mode**: Built-in theme toggler with persistence using local storage.
- **Interactive Charts**:
  - **Line Chart**: SVG-based smooth line chart with gradient fill for "Total Users".
  - **Bar Chart**: Vertical bar chart for "Traffic by Device".
  - **Donut Chart**: SVG-based donut chart for "Traffic by Location".
  - **Progress Bars**: Visual indicators for "Traffic by Website".
- **Modular Architecture**: Components are split into separate files for better maintainability.

## Tech Stack

- **Framework**: [React](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/) (via `phosphor-react`)

## Getting Started

### Prerequisites

Ensure you have Node.js installed on your machine.

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd jis
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To start the local development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Project Structure

```
src/
├── components/
│   ├── DashboardMain.jsx  # Main content area with charts and stats
│   ├── LeftNav.jsx        # Sidebar navigation
│   ├── RightPanel.jsx     # Right sidebar for notifications/activities
│   ├── StatCard.jsx       # Reusable statistic card component
│   └── ThemeToggle.jsx    # Dark/Light mode toggle button
├── App.jsx                # Main application layout
├── index.css              # Global styles and Tailwind directives
└── main.jsx               # Application entry point
```

## Customization

- **Theme**: Colors and dark mode preferences are handled via Tailwind classes in `src/components/ThemeToggle.jsx` and `tailwind.config.cjs`.
- **Data**: Currently, the dashboard uses static/dummy data. You can replace the data arrays in `DashboardMain.jsx` with API calls or state management logic.

## License

This project is open source and available under the [MIT License](LICENSE).
