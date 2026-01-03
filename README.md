# Sandeep 3D Wonders

**Sandeep 3D Wonders** is a premier architectural visualization studio website designed to showcase high-quality 3D renderings, interior/exterior designs, and walkthrough animations. This project is built with a modern tech stack, focusing on performance, aesthetics, and user experience.

## 🚀 Key Features

*   **Immersive 3D Experience**: Features a dynamic 3D background powered by **Three.js**, creating a captivating visual environment for visitors.
*   **Advanced Animation System**: A robust integration of multiple animation libraries to deliver fluid and complex visual effects:
    *   **GSAP (GreenSock)**: High-performance animations for complex sequences.
    *   **Framer Motion**: Smooth component transitions and layout animations.
    *   **Anime.js**: Lightweight Javascript animation engine.
    *   **Velocity.js**: Accelerated JavaScript animation.
    *   **React Spring**: Physics-based animation primitives.
*   **Modern & Responsive UI**: Built with **Tailwind CSS** and **shadcn/ui components**, ensuring a pixel-perfect experience across all devices (Mobile, Tablet, Desktop).
*   **Theme Customization**:
    *   **Dark Mode (Default)**: A sleek, immersive dark theme with gold/yellow accents (`hsl(45, 100%, 50%)`).
    *   **Light Mode**: A refined "3-Color Rule" palette featuring Light Blue (`#D6E3F8`) as dominant, Black for text, and Navy Blue (`#094d92`) for accents.
*   **Interactive Sections**:
    *   **Hero Section**: Engaging introduction with 3D elements and animated text.
    *   **Portfolio**: Grid-based display of architectural works.
    *   **Services**: Detailed list of offerings with hover effects.
    *   **Testimonials**: Carousel of client feedback.
    *   **Contact Form**: Validated and accessible communication channel.

## 🛠️ Technical Achievements ("What We Did")

In the development of this project, several key technical milestones were achieved:

1.  **Complex Dependency Resolution**: Successfully resolved critical peer dependency conflicts between **React 18** and **React Spring**, ensuring compatibility with the latest React features while maintaining legacy animation support.
2.  **Multi-Library Integration**: Harmonized five distinct animation libraries (Velocity, Anime.js, GSAP, React Spring, Framer Motion) within a single React application, preventing conflicts and optimizing bundle usage.
3.  **Theme System Refinement**: Implemented a robust theme switching mechanism (via `next-themes`) and meticulously successfully refined the Light Theme color palette to adhere to a professional "Light Blue & Navy" aesthetic.
4.  **Codebase Stability**: Conducted a thorough audit to identify and fix linting errors, build warnings, and type safety issues (TypeScript), ensuring a stable production-ready codebase.

## 💻 Tech Stack

*   **Framework**: [React](https://react.dev) + [Vite](https://vitejs.dev)
*   **Language**: [TypeScript](https://www.typescriptlang.org)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com)
*   **UI Components**: [shadcn/ui](https://ui.shadcn.com) (Radix UI)
*   **Animations**: Framer Motion, GSAP, Anime.js, Velocity.js, React Spring
*   **3D Graphics**: [Three.js](https://threejs.org) / [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
*   **Routing**: React Router DOM
*   **Forms**: React Hook Form + Zod

## 📦 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/theBrainly/sandeep-s-3d-wonders.git
    cd sandeep-s-3d-wonders
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    ```

## 📄 License

This project is proprietary. All rights reserved.
