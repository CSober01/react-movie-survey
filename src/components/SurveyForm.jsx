import { useState } from "react";
import FormField from "./FormField";
import MovieList from "./MovieList";
import SurveySummary from "./SurveySummary";
import { Button } from "./ui/button";
import { Send } from "lucide-react";

function SurveyForm({ movies }) {
  const [submittedData, setSubmittedData] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    setSubmittedData({
      name: formData.get("name"),
      email: formData.get("email"),
      movie: formData.get("movie"),
      comment: formData.get("comment"),
    });
  }

  function handleStartOver() {
    setSubmittedData(null);
  }

  if (submittedData) {
    return (
      <SurveySummary
        submission={submittedData}
        onStartOver={handleStartOver}
      />
    );
  } else {
    return (
      <form className="space-y-6" onSubmit={handleSubmit}>
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-800">
            Personal Information
          </h2>

          <FormField
            label="Name"
            id="name"
            type="text"
            placeholder="Enter your name"
            required
          />

          <FormField
            label="Email"
            id="email"
            type="email"
            placeholder="Enter your email"
            required
          />
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-800">
            Choose Your Favorite Movie
            <span className="ml-1 text-red-600">*</span>
          </h2>

          <MovieList movies={movies} />
        </section>

        <section>
          <label
            htmlFor="comment"
            className="mb-2 block text-sm font-medium text-slate-800"
          >
            Comment (Optional)
          </label>

          <textarea
            id="comment"
            name="comment"
            rows="4"
            placeholder="Share your thoughts about the movie..."
            className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/40"
          />
        </section>

        <div className="flex gap-3">
          <Button type="submit" className="flex-1">
            <Send className="size-4" aria-hidden="true" />
            <span>Submit Survey</span>
          </Button>

          <Button type="reset" variant="outline" className="px-6">
            Reset
          </Button>
        </div>
      </form>
    );
  }
}

export default SurveyForm;
