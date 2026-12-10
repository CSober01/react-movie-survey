
import { useState } from "react";
import { Send } from "lucide-react";

import FormField from "./FormField";
import MovieList from "./MovieList";
import SurveySummary from "./SurveySummary";
import { Button } from "./ui/button";
import { validateSurvey } from "../utils/validation";

function SurveyForm({ movies }) {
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

  function handleStartOver() {
    setSubmittedData(null);
    setErrors({});
  }

  if (submittedData) {
    return (
      <SurveySummary
        submission={submittedData}
        onStartOver={handleStartOver}
      />
    );
  }

  return (
    <form
      className="space-y-6"
      onSubmit={handleSubmit}
      onReset={() => setErrors({})}
      noValidate
    >
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">
          ข้อมูลส่วนบุคคล
        </h2>

        <FormField
          label="ชื่อ"
          id="name"
          type="text"
          placeholder="กรุณากรอกชื่อของคุณ"
          required
          error={errors.name}
        />

        <FormField
          label="อีเมล"
          id="email"
          type="email"
          placeholder="กรุณากรอกอีเมลของคุณ"
          required
          error={errors.email}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">
          เลือกภาพยนตร์ที่คุณชื่นชอบ
          <span className="ml-1 text-red-600">*</span>
        </h2>

        <MovieList
          movies={movies}
          error={errors.movie}
        />
      </section>

      <section>
        <label
          htmlFor="comment"
          className="mb-2 block text-sm font-medium text-slate-800"
        >
          ความคิดเห็น (ไม่บังคับ)
        </label>

        <textarea
          id="comment"
          name="comment"
          rows="4"
          placeholder="กรุณาระบุความคิดเห็นเพิ่มเติมเกี่ยวกับภาพยนตร์"
          className="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/40"
        />
      </section>

      <div className="flex gap-3">
        <Button type="submit" className="flex-1">
          <Send className="size-4" aria-hidden="true" />
          <span>ส่งแบบสำรวจ</span>
        </Button>

        <Button type="reset" variant="outline" className="px-6">
          ล้างข้อมูล
        </Button>
      </div>
    </form>
  );
}

export default SurveyForm;
