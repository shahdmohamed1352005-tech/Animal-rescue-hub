# Local Animal Rescue & Foster Request Hub

A ServiceHub web application for CSE362c (Fall 2026) that helps local animal rescues publish animals needing foster/adoption homes, collect validated foster applications, and manage review workflows through a protected coordinator dashboard.

## Team Roster
- Mariam Mohamed Ahmed — 244975
- Shahd Mohamed Mahfouz — 249137

## Final Version
- **Git Tag:** `v1.0.0` (replace with final tag/commit hash before submission)

## Core User Journeys
- **J1 — Browse & Discover (`index.html`, `animal.html`):** Users browse available animals, search by keyword, filter by species/status/medical needs, and inspect full animal profiles.
- **J2 — Submit Application (`animal.html`):** Prospective fosters submit a foster/adoption application form. The server validates inputs and business rules (blocking applications for animals already marked `Adopted`) before saving to persistent storage.
- **J3 — Review & Update (`login.html`, `coordinator.html`):** Authorized coordinators sign in to view submitted applications, approve/waitlist/reject requests, update animal statuses, and remove invalid records.

## Prerequisites
- **Node.js** (v18+ recommended)
- **npm** (included with Node.js)

## Setup & Run Instructions
1. Clone the repository and navigate to the project folder:
   ```bash
   git clone <repository-url>
   cd animal-rescue-hub
