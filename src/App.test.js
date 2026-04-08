import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders learn react link", () => {
  render(<App />);
  const linkElement = screen.getByText(/Book Store/i);
  expect(linkElement).toBeInTheDocument();
});

// test for search functionality
test("renders search input", () => {
  render(<App />);
  const searchInput = screen.getByPlaceholderText(/Search for books.../i);
  expect(searchInput).toBeInTheDocument();
});

// test for sort functionality
test("renders sort buttons", () => {
  render(<App />);
  const sortAZButton = screen.getByText(/Sort by Name A-Z/i);
  const sortZAButton = screen.getByText(/Sort by Name Z-A/i);
  expect(sortAZButton).toBeInTheDocument();
  expect(sortZAButton).toBeInTheDocument();
});
