# RSLV
This is the frontend part to the RSLV application, a fitness platform built with React.

## Vision
The vision was to create a minimalistic website with a defined style, to avoid unnecessary complexity while maintaining a visual identity.

## Setup
This project is built using Vite and includes a CI/CD pipeline for automated deployment.

## Technologies
The frontend is built using the following technologies:

  - React
  - Vite
  - React Router
  - JavaScript
  - HTML
  - CSS (Modules)
  - Lucide React

## Structure
This project is divided into three main folders:

  - Components: Contain reusable elements used throughout the pages.
  - Pages: Represent the applications's routes. They define the structure of each page and contain the relevant components.
  - Files: Contain isolated data used by components, avoiding the need to pass that data through props.

Styling is divided into two layers:

  - Global: Contains global variables and styling that can be reused throughout the application.
  - Modules: Every component and page has its own CSS module, containing styling specific to that file.

Most components and pages use both styling layers.

## Functionality
On RSLV you can:

  - Switch between dark and light mode.
  - Browse exercises.
  - View statistics about the database.
  - See the number of requests the backend has received since the last reset.
  - Register.
  - Login.
  - Logout.

Users with the "ADMIN" role also have access to the admin dashboard with the following functionalities:

  - Add exercises to the database.
  - Modify existing exercises.
  - Delete existing exercises.

## Deployed version
The project is deployed to DigitalOcean.
https://rslv.mstenvall.dk/
