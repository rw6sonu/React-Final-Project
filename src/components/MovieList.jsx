import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovies } from "../features/movieSlice";
import { Link } from "react-router-dom";

const MovieList = () => {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovies("batman"));
  }, [dispatch]);

  if (loading) return <h3>Loading...</h3>;

  return (
    <>
    <h1 className="text-center mb-3">Movie List</h1>
    <div className="container mt-3">
      <div className="row">
        {list.map((movie) => (
          <div className="col-md-3" key={movie.imdbID}>
            <div className="card mb-3">
              <img src={movie.Poster} className="card-img-top" />
              <div className="card-body">
                <h6 className="mb-4">{movie.Title}</h6>
                <Link className="button" to={`/movie/${movie.imdbID}`}>View</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default MovieList;