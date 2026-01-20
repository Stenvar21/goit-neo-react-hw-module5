import { useEffect, useState, useRef, Suspense } from "react";
import {
  useParams,
  Link,
  Outlet,
  useLocation,
  NavLink,
} from "react-router-dom";
import { fetchMovieDetails, buildImgUrl } from "../../api/movies-api";
import Loader from "../../components/Loader/Loader";
import css from "./MovieDetailsPage.module.css";
import clsx from "clsx";

const buildLinkClass = ({ isActive }) => {
  return clsx(css.link, isActive && css.active);
};

const MovieDetailsPage = () => {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const backLinkHref = useRef(location.state?.from ?? "/movies");

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        const data = await fetchMovieDetails(movieId);
        setMovie(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, [movieId]);

  if (loading) return <Loader />;
  if (!movie) return null;

  return (
    <div className={css.container}>
      <Link to={backLinkHref.current} className={css.backBtn}>
        ← Go back
      </Link>

      <div className={css.infoContainer}>
        <img
          src={buildImgUrl(movie.poster_path)}
          alt={movie.title}
          className={css.poster}
        />
        <div className={css.details}>
          <h1>
            {movie.title} ({movie.release_date.split("-")[0]})
          </h1>
          <p>User Score: {Math.round(movie.vote_average * 10)}%</p>

          <h3>Overview</h3>
          <p>{movie.overview}</p>

          <h3>Genres</h3>
          <p>{movie.genres.map((genre) => genre.name).join(", ")}</p>
        </div>
      </div>

      <div className={css.additional}>
        <h3>Additional information</h3>
        <ul>
          <li>
            <NavLink to="cast" className={buildLinkClass}>
              Cast
            </NavLink>
          </li>
          <li>
            <NavLink to="reviews" className={buildLinkClass}>
              Reviews
            </NavLink>
          </li>
        </ul>
      </div>

      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </div>
  );
};

export default MovieDetailsPage;
