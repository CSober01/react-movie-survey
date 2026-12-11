
import { useState } from "react";
import { Film } from "lucide-react";

import { movies } from "../data/movies";
import { validateSurvey } from "../utils/validation";
import SurveyForm from "../components/SurveyForm";
import SurveySummary from "../components/SurveySummary";

function SurveyPage() {
  const [submittedData, setSubmittedData] = useState(null);
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      movie: formData.get("movie"),
      comment: formData.get("comment"),
    };

    const validationErrors = validateSurvey(data);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedData(data);
  }

  function handleReset() {
    setErrors({});
  }

  function handleStartOver() {
    setSubmittedData(null);
    setErrors({});
  }

  return (
    <main className="min-h-screen min-w-[320px] bg-[#F8FAFC] px-4 py-12 font-sans antialiased">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-slate-800 shadow-lg">
        <header className="mb-8 rounded-xl border border-blue-800 bg-[#2563EB] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <Film className="size-7 text-white" aria-hidden="true" />

            <h1 className="text-3xl font-bold text-white">
              Movie Survey
            </h1>
          </div>

          <p className="mt-2 text-blue-100">
            แบบสำรวจความคิดเห็นเกี่ยวกับภาพยนตร์ที่คุณชื่นชอบ
          </p>
        </header>

        {submittedData ? (
          <SurveySummary
            submission={submittedData}
            onStartOver={handleStartOver}
          />
        ) : (
          <SurveyForm
            movies={movies}
            errors={errors}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        )}
      </div>
    </main>
  );
}

export default SurveyPage;
