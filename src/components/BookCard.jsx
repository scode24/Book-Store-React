const BookCard = ({ book }) => {
  const styles = {
    paddingLeft: "20px",
    paddingRight: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "5px",
    border: "1px solid #ccc",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    width: "200px",
  };

  return (
    <div style={styles}>
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      <p>Genre: {book.genre}</p>
      <p>Year: {book.year}</p>
      <p>Price: ${book.price.toFixed(2)}</p>
      <p>Description: {book.description}</p>
    </div>
  );
};

export default BookCard;
