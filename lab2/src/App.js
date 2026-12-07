import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header.jsx";
import Banner from "./components/Banner.jsx";
import movie from "./lab2_datas/movies.js";
import MovieList from "./components/MovieList.jsx";
import Footer from "./components/Footer.jsx";
function App() {
  return (
    <div className="">
      <header>
        <Header />
      </header>

      <Banner />
      <br></br>
      <MovieList movies={movie} />
      <Footer />
    </div>
  );
}

export default App;
