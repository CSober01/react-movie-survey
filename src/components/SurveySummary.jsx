
import { CircleCheck, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";

function SurveySummary({ submission, onStartOver }) {
  return (
    <section className="space-y-6" aria-live="polite">
      <div className="rounded-xl border border-blue-400 bg-blue-50 p-5 sm:p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
          <CircleCheck className="size-5 text-blue-600" aria-hidden="true" />
          <span>ส่งแบบสำรวจเรียบร้อยแล้ว</span>
        </h2>

        <dl className="space-y-3 text-sm">
          <div className="grid grid-cols-[7rem_1fr] gap-3">
            <dt className="text-slate-700">ชื่อ:</dt>
            <dd className="wrap-break-word font-medium text-slate-500">
              {submission.name}
            </dd>
          </div>

          <div className="grid grid-cols-[7rem_1fr] gap-3">
            <dt className="text-slate-700">อีเมล:</dt>
            <dd className="wrap-break-word font-medium text-slate-500">
              {submission.email}
            </dd>
          </div>

          <div className="grid grid-cols-[7rem_1fr] gap-3">
            <dt className="text-slate-700">ภาพยนตร์ที่เลือก:</dt>
            <dd className="font-semibold text-slate-500">
              {submission.movie}
            </dd>
          </div>

          {submission.comment && (
            <div className="grid grid-cols-[7rem_1fr] gap-3">
              <dt className="text-slate-700">ความคิดเห็น:</dt>
              <dd className="wrap-break-word text-slate-500">
                {submission.comment}
              </dd>
            </div>
          )}
        </dl>
      </div>

      <Button type="button" className="w-full" onClick={onStartOver}>
        <RotateCcw className="size-4" aria-hidden="true" />
        <span>เริ่มทำแบบสำรวจใหม่</span>
      </Button>
    </section>
  );
}

export default SurveySummary;
