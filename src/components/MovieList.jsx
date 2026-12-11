
function MovieList({ movies, error }) {
  return (
    <fieldset>
      <legend className="sr-only">
        เลือกภาพยนตร์ที่คุณชื่นชอบ
      </legend>

      <div
        className={`space-y-3 rounded-lg border bg-white p-4 ${error ? "border-red-500" : "border-slate-200"
          }`}
      >
        {movies.map((movie) => (
          <label
            key={movie.title}
            className="flex cursor-pointer items-start gap-3 rounded-lg p-2 transition-colors hover:bg-blue-50 has-checked:bg-blue-100"
          >
            <input
              type="radio"
              name="movie"
              value={movie.title}
              required
              aria-invalid={Boolean(error)}
              className="mt-1 accent-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            />

            <div>
              <p className="font-medium text-slate-800">
                {movie.title}
              </p>

              <p className="text-sm text-slate-500">
                {movie.year} · {movie.director}
              </p>
            </div>
          </label>
        ))}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export default MovieList;
