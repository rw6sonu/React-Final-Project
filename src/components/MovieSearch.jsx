import { useDispatch } from "react-redux";
import { fetchMovies } from "../features/movieSlice";

const MovieSearch = () => {
  const dispatch = useDispatch();

  const handleChange = (e) => {
    dispatch(fetchMovies(e.target.value));
  };

  return (
    <div className="container mt-3">
      <input
        type="text"
        onChange={handleChange}
        className="form-control"
        placeholder="Search movie..."
      />
    </div>
  );
};

export default MovieSearch;