# COLORS (LAMP)

COLORS is a simple web application that allows users to view and add colors stored in a MySQL database through a PHP API and JavaScript frontend.

## Technologies Used
- Linux (Ubuntu)
- Apache
- MySQL
- PHP
- HTML/CSS/JavaScript

## Repository Structure
- `api/` contains PHP API endpoints (backend)
- `public/` contains the frontend files served by Apache

## Setup (High-Level)
1. Install Apache, MySQL, and PHP (LAMP).
2. Create a MySQL database (example: `colors`) and a DB user.
3. Copy `api/config.example.php` to `api/config.php` and fill in DB credentials.
4. Set Apache DocumentRoot to `.../colors-lamp/public`.

## Run / Access
- Web app: `http://<server-ip-or-domain>/`
- API: `http://<server-ip-or-domain>/api/` (endpoint paths depend on implementation)

## Assumptions / Limitations
- Database credentials are stored locally and are not committed to GitHub.

## AI Usage
ChatGPT was used to assist with repository organization, git commit best practices, and documentation formatting (per class policy).

Repository organized into API/backend and public/frontend directories for clarity.
