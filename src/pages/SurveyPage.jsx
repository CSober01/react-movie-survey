import { Film } from "lucide-react";
import { movies } from "../data/movies";
import SurveyForm from "../components/SurveyForm";

function SurveyPage() {
  return (
    <main className="min-h-screen min-w-[320px] bg-indigo-50 px-4 py-12 font-sans antialiased">
      <div className="mx-auto max-w-2xl rounded-2xl border border-indigo-200 bg-white p-8 text-slate-800 shadow-lg">
        <header className="mb-8 rounded-xl border border-indigo-800 bg-indigo-700 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <Film className="size-7 text-white" aria-hidden="true" />
            <h1 className="text-3xl font-bold text-white">
              Movie Survey
            </h1>
          </div>

          <p className="mt-2 text-indigo-100">
            Tell us about your favorite movie.
          </p>
        </header>

        <SurveyForm movies={movies} />
      </div>
    </main>
  );
}

export default SurveyPage;
