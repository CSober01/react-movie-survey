# Movie Survey

A simple movie survey application built with React. Users can submit their personal information, select their favorite movie, and provide additional comments.

## Features

- Collect user information (name and email).
- Select a favorite movie from a list.
- Add optional comments.
- Validate form inputs before submission.
- Display a summary of submitted information.
- Reset the form to start a new survey.

## Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript
- Lucide React

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/CSober01/react-movie-survey.git
   ```

2. Navigate to the project directory:

   ```bash
   cd react-movie-survey
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

### Run Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
src/
├── components/
│   ├── ui/
│   ├── FormField.jsx
│   ├── MovieList.jsx
│   ├── SurveyForm.jsx
│   └── SurveySummary.jsx
├── data/
│   └── movies.js
├── lib/
│   └── utils.js
├── pages/
│   └── SurveyPage.jsx
├── utils/
│   └── validation.js
├── App.jsx
├── index.css
└── main.jsx
```

## License

This project is for educational purposes.