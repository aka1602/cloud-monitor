# ☁️ CloudMonitor - Cloud Infrastructure Dashboard

A modern, responsive dashboard built with React and TypeScript for monitoring your cloud infrastructure in real-time.

---

## 🚀 Features

- Real-time Monitoring: Visualize live data from your cloud resources with an interactive dashboard.
- Interactive Charts: Easily track CPU usage, memory consumption, and network traffic trends.
- Resource Management: A comprehensive table with powerful sorting, filtering, and search capabilities.
- Smart Notifications: Get instant alerts with different severity levels to stay on top of critical issues.
- Fully Responsive: A seamless experience on desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack

- Framework: React 18 with TypeScript
- Styling: Tailwind CSS & Framer Motion
- Data Visualization: Recharts
- Icons: Lucide React
- Build Tool: Create React App

---

## 📦 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- `npm` or `yarn`

### Installation

1.  Clone the repository

    ```bash
    git clone <repository-url>
    cd cloud-monitor
    ```

2.  Install dependencies

    ```bash
    npm install
    ```

3.  Run the development server

    ```bash
    npm start
    ```

4.  Open your browser and navigate to `http://localhost:3000`.

---

## 🎯 How to Use

- Dashboard: Get a high-level overview of key metrics, usage trends, and resource distribution.
- Filtering: Use the filter bar to quickly narrow down resources by Status, Type, Region, or Account.
- Notifications: Click the bell icon 🔔 to view and manage alerts. Dismiss them individually or clear all.

---

## 🏗️ Project Structure

The project is organized with a clean and scalable structure to make development easier.

```
src/
├── components/     # Reusable UI components
├── data/           # Mock data
├── pages/          # Application pages
├── types/          # TypeScript definitions
└── App.tsx         # Main application component
```

---

## 🎨 Customization

### Extending Resources & Charts

Easily add new resource types, icons, or chart visualizations by modifying the files in `src/types`, `src/components/Charts`, and the mock data generators in `src/data`.

### Theming

The color scheme and typography are defined within the Tailwind CSS configuration (`tailwind.config.js`). You can customize the primary colors, fonts, and spacing to match your brand.

---

## 🚀 Deployment

The application is ready to be deployed on modern hosting platforms.

1.  Build for production

    ```bash
    npm run build
    ```

2.  Deploy
    Deploy the contents of the `build` directory to your hosting provider like Netlify or Vercel.

---

---

\<p align="center"\>
Built with ❤️ using React and TypeScript
\</p\>
