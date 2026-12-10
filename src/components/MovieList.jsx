function MovieList({ movies }) {
  return (
    <div className="space-y-3">
      {movies.map((movie) => (
        <label
          key={movie.title}
          className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-500/60 has-checked:border-emerald-500 has-checked:bg-emerald-50"
        >
          <input
            type="radio"
            required
            name="movie"
            value={movie.title}
            className="mt-1 accent-emerald-500 focus-visible:outline-2 focus-visible:outline-blue-600"
          />

          <div>
            <p className="font-medium text-slate-800">{movie.title}</p>
            <p className="text-sm text-slate-500">
              {movie.year} · {movie.director}
            </p>
          </div>
        </label>
      ))}
    </div>
  );
}

export default MovieList;



