function MovieList({ movies }) {
  return (
    <fieldset className="space-y-3 rounded-lg border border-indigo-200 p-4">
      {movies.map((movie) => (
        <label
          key={movie.title}
          className="flex cursor-pointer items-start gap-3 rounded-lg p-1 transition-colors hover:bg-violet-100 has-checked:bg-violet-50"
        >
          <input
            type="radio"
            name="movie"
            value={movie.title}
            className="mt-1 accent-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          />

          <div>
            <p className="font-medium text-slate-800">{movie.title}</p>
            <p className="text-sm text-slate-500">
              {movie.year} · {movie.director}
            </p>
          </div>
        </label>
      ))}
    </fieldset>
  );
}

export default MovieList;
