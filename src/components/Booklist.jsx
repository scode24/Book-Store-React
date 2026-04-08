import { useState } from "react";
import BookCard from "./BookCard";
import SearchBar from "./SearchBar";

const Booklist = ({ books }) => {
  const [bookList, setBookList] = useState(books);

  const styles = {
    // margin: "20px auto",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "5px",
    border: "1px solid #ccc",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  };

  return (
    <div style={styles}>
      <SearchBar bookList={bookList} setBookList={setBookList} />
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {bookList.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Booklist;
