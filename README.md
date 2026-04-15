# Candidate Management System (Angular Client)

A robust frontend application built with Angular 16 for managing candidate profiles. This application provides a streamlined user interface to create, read, update, and delete (CRUD) candidate records, including handling image uploads and managing candidate skills.

## Features

* **Candidate Listing:** View all candidates in a responsive data table.
* **Create & Edit Profiles:** Add new candidates or update existing ones through a comprehensive form.
* **Image Upload with Live Preview:** Easily upload candidate pictures and see an immediate preview before saving.
* **Dynamic Skill Management:** Add or remove multiple skills for a candidate using an intuitive chip-based interface.
* **Form Validation:** Built using Angular Reactive Forms for robust data handling.
* **Responsive Design:** Styled with Bootstrap 5 for a clean, mobile-friendly layout.

## Technologies Used

* **Framework:** [Angular CLI](https://github.com/angular/angular-cli) version 16.2.16.
* **Styling:** Bootstrap 5 (via CDN)
* **Forms:** Angular Reactive Forms
* **HTTP Client:** Angular HttpClient for REST API communication

## Project Structure

* `CandidateListComponent`: Displays the data table of all candidates.
* `CandidateFormComponent`: Handles both creation and editing of candidate profiles, including file uploads and skill selection.
* `ApiService`: Manages all HTTP requests to the backend backend (e.g., fetching candidates, skills, and submitting form data).

## Prerequisites

Ensure you have the following installed before setting up the project:
* [Node.js](https://nodejs.org/) (Recommended version for Angular 16)
* [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)

## Setup and Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory.
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Backend Configuration:**
    The application expects a backend API running at `http://localhost:5218`. 
    Ensure your backend is running and the CORS policy allows requests from the Angular development server. You can modify the API URL in `src/app/services/api.service.ts` if necessary.

## Development server

Run the following command to start the development server:
```bash
ng serve
