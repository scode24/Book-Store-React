import { useState } from "react";

const SearchBar = ({ bookList, setBookList }) => {
  const originalBookList = [...bookList];
  const [searchQueryLength, setSearchQueryLength] = useState(0);

  const styles = {
    margin: "20px auto",
    padding: "10px",
    width: "80%",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    display: "flex",
    flexDirection: "row",
    gap: "10px",
  };

  const buttonStyles = {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#333",
    color: "#fff",
    cursor: "pointer",
  };

  const sortBooks = (action) => {
    const sortedBooks = [...bookList].sort((a, b) => {
      if (action === "az") {
        return a.title.localeCompare(b.title);
      } else {
        return b.title.localeCompare(a.title);
      }
    });
    setBookList(sortedBooks);
  };

  const searchBooks = (query) => {
    if (query.length === 0) {
      setBookList(originalBookList);
      return;
    }
    setSearchQueryLength(query.length);
    if (searchQueryLength < 3 && false) {
      setTimeout(() => {
        setSearchQueryLength(0);
      }, 300);
    } else {
      const filteredBooks = bookList.filter((book) =>
        book.title.toLowerCase().includes(query.toLowerCase()),
      );
      setBookList(filteredBooks);
    }
  };

  return (
    <div style={styles}>
      <input
        type="text"
        placeholder="Search for books..."
        style={{
          flex: 1,
          padding: "10px",
          fontSize: "16px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
        onChange={(e) => searchBooks(e.target.value)}
      />

      <button style={buttonStyles} onClick={() => sortBooks("az")}>
        Sort by Name A-Z
      </button>
      <button style={buttonStyles} onClick={() => sortBooks("za")}>
        Sort by Name Z-A
      </button>
    </div>
  );
};

export default SearchBar;
