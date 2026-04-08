# Book Store

A React-based online bookstore application that allows users to browse, search, and sort books.

## Features

- **Book Catalog**: Display a curated collection of books with details including title, author, genre, year, price, and description
- **Search Functionality**: Search for books by title in real-time
- **Sort Options**: Sort books alphabetically (A-Z and Z-A)
- **Responsive Design**: Clean and intuitive user interface with responsive layout
- **Book Cards**: Display each book in an attractive card format with all relevant information

## Components

- **Header**: Navigation header displaying the "Book Store" branding
- **Booklist**: Main component that manages the book list, search, and sorting functionality
- **BookCard**: Individual book display component showing book details
- **SearchBar**: Search and sort controls for filtering and organizing books

## Getting Started

### Prerequisites

- Node.js and npm installed on your machine

### Installation

1. Clone the repository
2. Navigate to the project directory
3. Run `npm install` to install dependencies

### Available Scripts

In the project directory, you can run:

#### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

#### `npm test`

Launches the test runner in interactive watch mode.

#### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

## Project Structure

```
src/
├── components/
│   ├── BookCard.jsx       # Individual book card component
│   ├── Booklist.jsx       # Main list component with search and sort logic
│   ├── Header.jsx         # Header component
│   └── SearchBar.jsx      # Search and sort controls
├── data/
│   └── BooksData.js       # Sample book data
├── App.js                 # Main App component
└── index.js               # Entry point
```

## Technologies Used

- React 19.2.4
- React DOM 19.2.4
- Create React App

## License

This project is open source and available under the MIT License.
