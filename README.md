🎨 Color Flipper Engine v1.0
A Programmable Background-State Controller

📋 Overview
The Color Flipper Engine is a client-side utility designed to demonstrate state-driven UI updates. By decoupling visual logic into two distinct operational modes (Static Array and Algorithmic Generation), this project serves as a foundational proof-of-concept for dynamic DOM manipulation and algorithmic styling.

🏗 Architecture & Logic Flow
The application follows a modular "Event-Action" architecture. The UI acts as the consumer of a JavaScript-based logic provider.

1. Static Selection (Simple Mode) - Uses a pre-allocated memory array of string literals. This mimics a "database" of approved brand colors.

- Complexity: $O(1)$ access time for color selection.

2. Algorithmic Generation (Hex Mode) - Implements a Hexadecimal Generator Algorithm. Instead of storing values, the system computes them on-the-fly.

- Logic: A loop iterates 6 times, sampling from a 16-character hexadecimal charset ($0-9, A-F$).

- Scale: Supports $16^6$ (16,777,216) unique background states.

🚀 Deployment & Local Environment

As a lightweight front-end application, this engine is designed for high-availability deployment on static hosting providers (GitHub Pages, Vercel, or AWS S3).

Prerequisites
- A modern web browser (Chrome, Firefox, Edge).
- Local HTTP server (Optional, e.g., Live Server extension).

Installation

Bash

# Clone the repository
git clone https://github.com/CrenzArevalo/color-flipper.git

# Navigate to directory
cd color-flipper

# Launch index.html
open index.html

🛠 Engineering Highlights
- DOM Interface: High-performance selection using getElementById for $O(1)$ lookup.
- State Persistency: Initial "Idle" state transitions to "Active" state upon the first interrupt (click).
- CSS Variables: Implemented a Global Style Object via :root variables to allow for easy "theming" and maintenance.
- Responsiveness: Mobile-first layout using CSS Grid and Flexbox centering logic.

Repository Structure

YAML

root/
├── index.html    # Simple Mode Entry Point
├── hex.html      # Algorithmic Mode Entry Point
├── style.css     # Global Stylesheet (Shared UI Components)
├── app.js        # Logic Provider: Static Array
└── hex.js        # Logic Provider: Hex Generator

🔄 Roadmap & Future Scaling

- [ ] Phase 2: Implement LocalStorage to persist the last generated color on page refresh.

- [ ] Phase 3: Integrate a "Copy to Clipboard" utility for developer workflows.

- [ ] Phase 4: Containerize the application using Docker for standardized environment deployment.

## 🏆 30 JavaScript Projects Challenge
> **Current Status:** 01 / 30 Completed  
> **Goal:** Master the DOM, State Management, and Asynchronous JS.

- [x] **Project 1: Color Flipper** - Exploring Hexadecimal generation and DOM selection. (Current)
- [ ] **Project 2: Counter** - Focusing on State Management and Event Listeners. (In Progress)
- [ ] **Project 3: Review Carousel** - Working with Objects and Data Arrays. (In Progress)

**Author:** Crenz Arevalo  
*Aspiring Front-End Web Developer*
