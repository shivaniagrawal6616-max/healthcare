# HealthSync

HealthSync is a modern, minimalist web application for healthcare providers and patients. It offers secure medical records management, AI-driven symptom checking, and comprehensive patient dashboards.

## Project Structure

This repository is organized into the following components:

- `frontend/`: Contains the pure HTML, CSS, and JS files for the UI layer. Open `landing.html` in any browser to get started.
- `backend-java/`: (Placeholder) Spring Boot Backend logic for handling API endpoints and business logic.
- `ml-python/`: (Placeholder) Python scripts/Flask app for the ML symptom prediction engine.
- `database/`: Contains the `schema.sql` file for the PostgreSQL database structure.

## Features Developed in Frontend

1. **Landing Page (`landing.html`)**: A modern hero section with feature cards explaining the HealthSync ecosystem.
2. **Login/Registration (`login.html`, `register.html`)**: Split-layout authentication pages with a role selector (Patient vs Doctor).
3. **Patient Dashboard (`dashboard.html`)**: A 2x2 grid dashboard featuring quick actions and a recent activity log.
4. **Symptom Checker (`symptoms.html`)**: Interactive form to input symptoms and a dynamic severity slider.
5. **Medical Records (`medical-records.html`)**: A professional data table showing a patient's historical diagnoses and documents.
6. **Result Page (`result.html`)**: Displays the AI-generated preliminary insight based on submitted symptoms.

## Setup Instructions

To preview the frontend:
1. Navigate to the `frontend/` directory.
2. Open `landing.html` in your web browser.
3. You can navigate through the application using the UI buttons and links.

## Design

The UI is built with vanilla CSS (`style.css`), emphasizing a clean, premium, "Zero-Trust" architectural aesthetic using soft blues, deep navy text, and minimalist components.
