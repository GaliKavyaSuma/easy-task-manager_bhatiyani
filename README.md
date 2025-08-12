# Easy Task Manager

## Overview
A simple task management React app with CRUD functionality, using Material-UI for styling, JSON Server as a fake backend, and Chart.js for task status visualization.

## Tech Stack
- Frontend: React, Material-UI (MUI), Chart.js, react-chartjs-2  
- Backend: JSON Server (mock REST API)  
- Tools: npm, JSON Server, fetch API

## Features
- Add, edit, delete tasks  
- Validation with friendly notifications (MUI Snackbar)  
- Visual task status overview with bar chart  
- Responsive UI design  

## Getting Started

### Prerequisites
- Node.js and npm installed

### Installation
1. Clone the repo  
2. Run `npm install` in the project folder to install dependencies  
3. Run JSON Server with:  
   ```bash
   npx json-server --watch db.json --port 5000
