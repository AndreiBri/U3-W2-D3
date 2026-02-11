import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

const MovieDetails = (props) => {
  const { movieId } = useParams();

  const [movie, setMovie] = useState(null);
  const [comments, setComments] = useState([]);

  const fetchMovie = () => {
    fetch(`https://www.omdbapi.com/?apikey=e669302&i=${movieId}`)
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("Error fetch film");
        }
      })

      .then((data) => {
        setMovie(data);
      })

      .catch((err) => {
        console.log("Errore movie", err);
      });
  };

  const fetchComments = () => {
    fetch(`https://striveschool-api.herokuapp.com/api/comments/${movieId}`, {
      headers: {
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTg5ZDkxZTI4NzNjYjAwMTUwZjAyNjUiLCJpYXQiOjE3NzA2NDE2OTQsImV4cCI6MTc3MTg1MTI5NH0.e5fhnZ9uQinup_Mrd50i9guvuWPNan479cEo3YK3C94",
      },
    })
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("Error fetch Comments");
        }
      })

      .then((data) => {
        setComments(data);
      })

      .catch((err) => {
        console.log("Errore nel fetch", err);
      });
  };

  useEffect(() => {
    fetchMovie();
    fetchComments();
  }, [movieId]);

  return (
    <div className={props.className}>
      {movie && (
        <>
          <h1 className="mb-4">{movie.Title}</h1>
          <img src={movie.Poster} alt={movie.Title} className="mb-4" />
          <p>{movie.Plot}</p>
        </>
      )}

      <h3>Comments</h3>
      <ul className="list-unstyled">
        {comments.map((movie) => {
          return (
            <li key={movie._id}>
              {movie.comment} - <i className="bi bi-star-fill text-warning "></i> {movie.rate}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default MovieDetails;
