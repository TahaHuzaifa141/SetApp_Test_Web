# Setapp Landing Page Clone

Hi there! 👋 Welcome to the repository for the **Setapp Landing Page Clone**.

This project is a pixel-perfect recreation of the Setapp landing page, built with modern web technologies. The goal was to capture the clean, premium aesthetic of the original site while ensuring a fully responsive and performant user experience.

## 🚀 Overview

This is a Next.js application that showcases a high-fidelity implementation of a SaaS landing page. It features:
- **Responsive Design:** Looks great on everything from mobile phones to large desktop screens.
- **Modern UI/UX:** precise color matching, custom gradients, and floating UI elements.
- **Component-Based Architecture:** Modular and reusable components for the Hero, Features, Journey, Reviews, and Footer sections.

## 🛠️ Tech Stack

I chose a robust and modern stack to build this project:

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) - For server-side rendering and optimal performance.
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) - For rapid, utility-first styling and easy responsiveness.
- **Icons:** [Lucide React](https://lucide.dev/) - For clean and consistent SVG icons.
- **Utilities:** `clsx` and `tailwind-merge` for dynamic class management.

## 🏁 Getting Started

Follow these steps to get the project running on your local machine.

### Prerequisites

Make sure you have **Node.js** installed (version 18+ is recommended).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd test-web
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Development Server

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

And to start the production server:

```bash
npm start
```

## 📂 Project Structure

Here's a quick look at how the project is organized:

```
test-web/
├── app/
│   ├── layout.tsx      # Main layout wrapper (fonts, metadata)
│   ├── page.tsx        # Homepage assembling all sections
│   └── globals.css     # Global styles and Tailwind imports
├── components/
│   ├── Hero.tsx        # Hero section with search and floating elements
│   ├── Features.tsx    # "What you get" section with feature cards
│   ├── Journey.tsx     # "How it works" / Journey section
│   ├── Reviews.tsx     # User testimonials
│   └── Footer.tsx      # Site footer and newsletter form
├── public/             # Static assets
└── package.json        # Project dependencies and scripts
```

## 🎨 Design Highlights

- **Hero Section:** Implemented a custom search bar and floating app icons using absolute positioning.
- **Features Grid:** Used CSS Grid for the bento-style layout of feature cards (CleanMyMac, Code Runner, Meeter).
- **Dark Mode Aesthetic:** Carefully matched the specific dark gray background (`#1c1c1e`) used by Apple-style interfaces.

---

Feel free to explore the code! If you have any questions or suggestions, please let me know. Happy coding! 💻
