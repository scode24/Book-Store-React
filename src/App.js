import "./App.css";
import Booklist from "./components/Booklist";
import Header from "./components/Header";
import books from "./data/BooksData";

function App() {
  return (
    <div className="App">
      <Header />
      <Booklist books={books} />
    </div>
  );
}

export default App;
