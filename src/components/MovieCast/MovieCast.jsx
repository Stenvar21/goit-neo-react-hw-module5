import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieCast, buildImgUrl } from "../../api/movies-api";
import Loader from "../Loader/Loader";
import css from "./MovieCast.module.css";

const MovieCast = () => {
  const { movieId } = useParams();
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId) return;
    const getData = async () => {
      try {
        setLoading(true);
        const data = await fetchMovieCast(movieId);
        setCast(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, [movieId]);

  if (loading) return <Loader />;
  if (error) return <p>Something went wrong...</p>;
  if (cast.length === 0)
    return <p>We don't have any cast info for this movie.</p>;

  return (
    <ul className={css.list}>
      {cast.map((actor) => (
        <li key={actor.id} className={css.item}>
          <img
            src={buildImgUrl(actor.profile_path)}
            alt={actor.name}
            className={css.image}
          />
          <p className={css.name}>{actor.name}</p>
          <p className={css.character}>Character: {actor.character}</p>
        </li>
      ))}
    </ul>
  );
};

export default MovieCast;
