import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchMovieDetails } from "../features/movieSlice";

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { details } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
  }, [dispatch, id]);

  if (!details) return <h3>Loading...</h3>;

  return (
    <div className="container mt-3">
      <h2>{details.Title}</h2>
      <img src={details.Poster} />
      <p>{details.Plot}</p>
    </div>
  );
};

export default MovieDetails;