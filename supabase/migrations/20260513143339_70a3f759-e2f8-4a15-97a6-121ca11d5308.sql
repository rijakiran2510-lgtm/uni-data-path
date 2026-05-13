CREATE TABLE public.enrollments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL,
  course_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (student_id, course_id)
);

ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public all enrollments" ON public.enrollments FOR ALL USING (true) WITH CHECK (true);

CREATE INDEX idx_enrollments_course ON public.enrollments(course_id);
CREATE INDEX idx_enrollments_student ON public.enrollments(student_id);

CREATE UNIQUE INDEX IF NOT EXISTS attendance_unique_per_day ON public.attendance(student_id, course_id, attendance_date);