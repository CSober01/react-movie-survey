
export function validateSurvey(data) {
  const errors = {};

  if (!data.name.trim()) {
    errors.name = "กรุณากรอกชื่อของคุณ";
  }

  if (!data.email.trim()) {
    errors.email = "กรุณากรอกอีเมลของคุณ";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "กรุณากรอกอีเมลให้ถูกต้อง";
  }

  if (!data.movie) {
    errors.movie = "กรุณาเลือกภาพยนตร์ที่คุณชื่นชอบ";
  }

  return errors;
}
