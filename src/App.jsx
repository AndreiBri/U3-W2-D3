import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyNavBar from "./components/MyNavBar";
import MyMain from "./components/MyMain";
import MyFooter from "./components/MyFooter";
import TvShows from "./components/TVShows";
import MovieDetails from "./components/MovieDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100">
          <MyNavBar />
          <Routes>
            <Route path="/" element={<MyMain className="flex-grow-1 bg-black text-light"></MyMain>} />
            <Route path="/tv-shows" element={<TvShows className="flex-grow-1 bg-black text-light" />} />
            <Route path="/movie-details/:movieId" element={<MovieDetails className="flex-grow-1 bg-black text-light text-center" />} />
          </Routes>
          <MyFooter className="mt-auto fs-4" />
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
