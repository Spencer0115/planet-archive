# TerraExplorer - Project Specifications

## 1. Project Overview
**TerraExplorer** is a modern, responsive web application designed as an "Educational Collective" tool. It allows users to explore the Earth's biodiversity, discover daily species spotlights, and learn about various flora and fauna across different continents through a sleek, interactive, "Deep Forest / Natural Noir" interface.

## 2. Core Features

### 2.1. Explorer Dashboard (Home)
* **Header:** Features the app branding and a sleek, expanding "Search archives..." input field.
* **Planetary View Card:** Contains an animated radar/globe element acting as a portal to the geographical exploration tool. Includes an "Interactive Globe" expand button (maximize icon) in the top right.
* **Species Spotlight Card:** Highlights a "Species of the Day" with its region and conservation status. 
* **Gemini-Powered "Lucky Dip":** A floating action button that fetches a random, dynamically generated species using the Gemini AI API, falling back to a pre-populated archive if offline/unavailable.
* **Bottom Navigation:** Fixed floating pill navigation with tabs for Globe, Logbook, and Collections.

### 2.2. Interactive Fullscreen Globe
* **Fullscreen Overlay:** Expands from the dashboard to take over the screen.
* **Region Selection:** Features interactive node-points across major regions (North America, South America, Africa, Asia, Oceania).
* **Dynamic Side Panel:** Clicking a region slides out a panel displaying all cataloged species native to that specific region.
* **Animated Interactions:** The globe consists of rotating dashed rings and interactive pinging nodes upon selection.

### 2.3. Species Detail View (Deep Forest Noir)
* **Immersive Layout:** A full-bleed layout showcasing a large, stylized hero image of the selected species.
* **Scientific Data Display:** Displays the common name, scientific name, and an easily readable "Data Row" system for Region, Conservation Status, Classification (Flora/Fauna), and AI-generated fun facts.
* **Interactive Elements:** Return/back buttons and contextual floating UI elements.

## 3. Technical Architecture

### 3.1. Tech Stack
* **Framework:** React 18 with Vite
* **Language:** TypeScript
* **Styling:** Tailwind CSS (utility-first, responsive, custom thematic variables)
* **Animations:** `motion/react` (Framer Motion) for fluid transitions, spring physics, and layout animations.
* **Icons:** `lucide-react`
* **AI Integration:** `@google/genai` (Gemini API for dynamically generating random species data).

### 3.2. State Management
* Leverages React local state (`useState`) and memoization (`useCallback`).
* **Active View State:** Manages the transition between `'explorer'`, `'detail'`, and `'fullscreen-globe'` views without relying on a bulky router, ensuring smooth instant transitions.

### 3.3. Key Data Models
```typescript
interface Species {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  region: string;
  status: 'Extinct' | 'Critically Endangered' | 'Endangered' | 'Vulnerable' | 'Near Threatened' | 'Least Concern';
  type: 'Flora' | 'Fauna' | 'Animal' | 'Plant';
  funFact: string;
  heroImage: string;
}
```

## 4. Design System & Aesthetics
The application utilizes a custom Tailwind configuration focusing on a "Terra" theme—a blend of deep forest greens, soft earthy surfaces, and sharp contrasting UI elements.

* **Colors:**
  * `terra-bg`: Deep, muted dark green/black (Canvas background).
  * `terra-surface`: Slightly lighter earthy green (Cards and modals).
  * `terra-ink`: Bright, slightly off-white (Primary text).
  * `terra-primary`: Soft sage/mint green (Accents, headings, buttons).
  * `terra-accent`: Vibrant leaf green (Interactive highlights, pings).
  * `terra-border`: Subtle dark green borders for structure.
* **Typography:**
  * Heavy contrast between elegant Serif headings (`h1`, `h2`) and clean, uppercase, heavily-tracked Sans-Serif mono-like text for metadata and labels.
* **Visual Motifs:**
  * Wireframe/Mesh globes.
  * Thin borders, precise circular buttons (`Minimize`, `Close`, `Heart`).
  * CSS backdrop blur (Glassmorphism) for overlapping cards.

## 5. File Structure
* `/src/App.tsx`: Main view controller and layout wrapper (Dashboard, Header, Navigation, Fullscreen Globe view).
* `/src/speciesData.ts`: Local archival database and type definitions for fallback offline interaction.
* `/src/geminiService.ts`: AI-service layer handling structured JSON generation prompts via the Gemini model.
* `/src/index.css`: Tailwind entry point containing thematic CSS variables and root styles.
