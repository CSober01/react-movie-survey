import { CircleCheck, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";

function SurveySummary({ submission, onStartOver }) {
  return (
    <section className="space-y-6" aria-live="polite">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-emerald-700">          <CircleCheck className="size-5" aria-hidden="true" />
          <span>ส่งแบบสำรวจสำเร็จ!</span>
        </h2>

        <dl className="space-y-3 text-sm">
          <div className="grid grid-cols-[7rem_1fr] gap-3">
            <dt className="text-slate-500">ชื่อ:</dt>
            <dd className="wrap-break-word font-medium text-slate-800">
              {submission.name}
            </dd>
          </div>

          <div className="grid grid-cols-[7rem_1fr] gap-3">
            <dt className="text-slate-500">อีเมล:</dt>
            <dd className="wrap-break-word font-medium text-slate-800">
              {submission.email}
            </dd>
          </div>

          <div className="grid grid-cols-[7rem_1fr] gap-3">
            <dt className="text-slate-500">หนังที่เลือก:</dt>
            <dd className="font-medium text-[#10B981]">
              {submission.movie}
            </dd>
          </div>

          {submission.comment && (
            <div className="grid grid-cols-[7rem_1fr] gap-3">
              <dt className="text-slate-500">ความคิดเห็น:</dt>
              <dd className="wrap-break-word text-slate-800">
                {submission.comment}
              </dd>
            </div>
          )}
        </dl>
      </div>

      <Button type="button" className="w-full" onClick={onStartOver}>
        <RotateCcw className="size-4" aria-hidden="true" />
        <span>ทำแบบสำรวจใหม่</span>
      </Button>
    </section>
  );
}

export default SurveySummary;
