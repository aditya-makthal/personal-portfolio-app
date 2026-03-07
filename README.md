# Personal Portfolio App

This project is the frontend for a Personal Portfolio application. It is built using **Angular 18** and styled with **PrimeNG**.

## Tech Stack
- **Angular 18**
- **PrimeNG** (for UI components like cards, dividers, accordions, and tags)
- **TypeScript**
- **HTML/CSS**

## Features
- **Hero Section**: Displays your name and designation.
- **Experience**: Shows your professional journey and past roles.
- **Projects**: Highlights featured projects with their corresponding GitHub links and tech stacks.
- **Skills**: Features categorized technical skills.
- **Dark/Light Mode**: Toggle button to switch between light and dark themes.

Note that the content for Hero, Experience, Projects, and Skills is dynamically fetched from a separate Node.js/Express backend API.

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and the [Angular CLI](https://angular.dev/tools/cli) installed.

### Installation
1. Navigate to the project directory:
   ```bash
   cd "personal-portfolio-app"
   ```
2. Install the regular dependencies:
   ```bash
   npm install
   ```

### Running the App
Before running the frontend application, **ensure your backend API server is running locally** on port 3000 to provide the data for the sections.

To launch the Angular development server:
```bash
ng serve
```
Alternatively, you can run:
```bash
npm start
```
Once up, navigate to `http://localhost:4200/` in your browser. The application will automatically reload if you change any of the source files.

## Project Structure
- `src/app/components/`: Contains all feature components (`experience`, `projects`, `skills`, etc.).
- `src/app/app.component.html`: The main container laying out the structure of the application.
