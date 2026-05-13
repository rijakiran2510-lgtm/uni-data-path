import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Users, BookOpen, ClipboardList, Trash2, BarChart3 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { toast, Toaster } from "sonner";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

type Teacher = { id: string; name: string; department: string };
type Student = { id: string; full_name: string; email: string; department: string; semester: number };
type Course = { id: string; name: string; teacher_id: string | null };
type Attendance = {
  id: string;
  student_id: string;
  course_id: string;
  attendance_date: string;
  status: string;
};
type Enrollment = { id: string; student_id: string; course_id: string };

function Dashboard() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  const loadAll = async () => {
    const [t, s, c, a, e] = await Promise.all([
      supabase.from("teachers").select("*").order("created_at", { ascending: false }),
      supabase.from("students").select("*").order("created_at", { ascending: false }),
      supabase.from("courses").select("*").order("created_at", { ascending: false }),
      supabase.from("attendance").select("*").order("attendance_date", { ascending: false }),
      supabase.from("enrollments").select("*"),
    ]);
    if (t.data) setTeachers(t.data);
    if (s.data) setStudents(s.data);
    if (c.data) setCourses(c.data);
    if (a.data) setAttendance(a.data);
    if (e.data) setEnrollments(e.data);
  };

  useEffect(() => {
    loadAll();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/40">
      <Toaster richColors position="top-right" />
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-6 flex items-center gap-3">
          <div className="size-12 rounded-xl bg-primary text-primary-foreground grid place-items-center">
            <GraduationCap className="size-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">University Tracking System</h1>
            <p className="text-sm text-muted-foreground">
              Live database powered by Lovable Cloud
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={<Users className="size-5" />} label="Students" value={students.length} />
          <StatCard icon={<GraduationCap className="size-5" />} label="Teachers" value={teachers.length} />
          <StatCard icon={<BookOpen className="size-5" />} label="Courses" value={courses.length} />
          <StatCard icon={<ClipboardList className="size-5" />} label="Attendance" value={attendance.length} />
        </div>

        <Tabs defaultValue="students" className="w-full">
          <TabsList className="grid grid-cols-5 w-full md:w-auto">
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="teachers">Teachers</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="mt-4">
            <StudentsPanel students={students} reload={loadAll} />
          </TabsContent>
          <TabsContent value="teachers" className="mt-4">
            <TeachersPanel teachers={teachers} reload={loadAll} />
          </TabsContent>
          <TabsContent value="courses" className="mt-4">
            <CoursesPanel courses={courses} teachers={teachers} reload={loadAll} />
          </TabsContent>
          <TabsContent value="attendance" className="mt-4">
            <AttendancePanel
              attendance={attendance}
              students={students}
              courses={courses}
              enrollments={enrollments}
              reload={loadAll}
            />
          </TabsContent>
          <TabsContent value="reports" className="mt-4">
            <ReportsPanel
              attendance={attendance}
              students={students}
              courses={courses}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <Card>
      <CardContent className="p-5 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center">
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}

function StudentsPanel({ students, reload }: { students: Student[]; reload: () => void }) {
  const [form, setForm] = useState({ full_name: "", email: "", department: "CS", semester: 1 });
  const submit = async () => {
    if (!form.full_name) return toast.error("Name is required");
    const { error } = await supabase.from("students").insert(form);
    if (error) return toast.error(error.message);
    toast.success("Student added");
    setForm({ full_name: "", email: "", department: "CS", semester: 1 });
    reload();
  };
  const del = async (id: string) => {
    await supabase.from("students").delete().eq("id", id);
    toast.success("Deleted");
    reload();
  };
  return (
    <Card>
      <CardHeader><CardTitle>Add Student</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-4 gap-3">
          <div><Label>Full Name</Label><Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></div>
          <div><Label>Email</Label><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><Label>Department</Label><Input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} /></div>
          <div><Label>Semester</Label><Input type="number" value={form.semester} onChange={(e) => setForm({ ...form, semester: Number(e.target.value) })} /></div>
        </div>
        <Button onClick={submit}>Add Student</Button>
        <div className="border-t pt-4 space-y-2">
          {students.length === 0 && <p className="text-sm text-muted-foreground">No students yet.</p>}
          {students.map((s) => (
            <div key={s.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
              <div>
                <p className="font-medium">{s.full_name}</p>
                <p className="text-xs text-muted-foreground">{s.email} · {s.department} · Sem {s.semester}</p>
              </div>
              <Button size="icon" variant="ghost" onClick={() => del(s.id)}><Trash2 className="size-4" /></Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function TeachersPanel({ teachers, reload }: { teachers: Teacher[]; reload: () => void }) {
  const [form, setForm] = useState({ name: "", department: "CS" });
  const submit = async () => {
    if (!form.name) return toast.error("Name is required");
    const { error } = await supabase.from("teachers").insert(form);
    if (error) return toast.error(error.message);
    toast.success("Teacher added");
    setForm({ name: "", department: "CS" });
    reload();
  };
  const del = async (id: string) => {
    await supabase.from("teachers").delete().eq("id", id);
    reload();
  };
  return (
    <Card>
      <CardHeader><CardTitle>Add Teacher</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-2 gap-3">
          <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><Label>Department</Label><Input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} /></div>
        </div>
        <Button onClick={submit}>Add Teacher</Button>
        <div className="border-t pt-4 space-y-2">
          {teachers.length === 0 && <p className="text-sm text-muted-foreground">No teachers yet.</p>}
          {teachers.map((t) => (
            <div key={t.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
              <div>
                <p className="font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.department}</p>
              </div>
              <Button size="icon" variant="ghost" onClick={() => del(t.id)}><Trash2 className="size-4" /></Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function CoursesPanel({ courses, teachers, reload }: { courses: Course[]; teachers: Teacher[]; reload: () => void }) {
  const [form, setForm] = useState<{ name: string; teacher_id: string | null }>({ name: "", teacher_id: null });
  const submit = async () => {
    if (!form.name) return toast.error("Name is required");
    const { error } = await supabase.from("courses").insert(form);
    if (error) return toast.error(error.message);
    toast.success("Course added");
    setForm({ name: "", teacher_id: null });
    reload();
  };
  const del = async (id: string) => {
    await supabase.from("courses").delete().eq("id", id);
    reload();
  };
  return (
    <Card>
      <CardHeader><CardTitle>Add Course</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-2 gap-3">
          <div><Label>Course Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div>
            <Label>Teacher</Label>
            <Select value={form.teacher_id ?? ""} onValueChange={(v) => setForm({ ...form, teacher_id: v || null })}>
              <SelectTrigger><SelectValue placeholder="Select teacher" /></SelectTrigger>
              <SelectContent>
                {teachers.map((t) => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button onClick={submit}>Add Course</Button>
        <div className="border-t pt-4 space-y-2">
          {courses.length === 0 && <p className="text-sm text-muted-foreground">No courses yet.</p>}
          {courses.map((c) => {
            const t = teachers.find((x) => x.id === c.teacher_id);
            return (
              <div key={c.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground">Teacher: {t?.name ?? "—"}</p>
                </div>
                <Button size="icon" variant="ghost" onClick={() => del(c.id)}><Trash2 className="size-4" /></Button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function AttendancePanel({
  attendance, students, courses, reload,
}: { attendance: Attendance[]; students: Student[]; courses: Course[]; reload: () => void }) {
  const [form, setForm] = useState({
    student_id: "",
    course_id: "",
    attendance_date: new Date().toISOString().slice(0, 10),
    status: "Present",
  });
  const submit = async () => {
    if (!form.student_id || !form.course_id) return toast.error("Pick student & course");
    const { error } = await supabase.from("attendance").insert(form);
    if (error) return toast.error(error.message);
    toast.success("Attendance marked");
    reload();
  };
  const del = async (id: string) => {
    await supabase.from("attendance").delete().eq("id", id);
    reload();
  };
  return (
    <Card>
      <CardHeader><CardTitle>Mark Attendance</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-4 gap-3">
          <div>
            <Label>Student</Label>
            <Select value={form.student_id} onValueChange={(v) => setForm({ ...form, student_id: v })}>
              <SelectTrigger><SelectValue placeholder="Student" /></SelectTrigger>
              <SelectContent>
                {students.map((s) => <SelectItem key={s.id} value={s.id}>{s.full_name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Course</Label>
            <Select value={form.course_id} onValueChange={(v) => setForm({ ...form, course_id: v })}>
              <SelectTrigger><SelectValue placeholder="Course" /></SelectTrigger>
              <SelectContent>
                {courses.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div><Label>Date</Label><Input type="date" value={form.attendance_date} onChange={(e) => setForm({ ...form, attendance_date: e.target.value })} /></div>
          <div>
            <Label>Status</Label>
            <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Present">Present</SelectItem>
                <SelectItem value="Absent">Absent</SelectItem>
                <SelectItem value="Late">Late</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button onClick={submit}>Mark</Button>
        <div className="border-t pt-4 space-y-2">
          {attendance.length === 0 && <p className="text-sm text-muted-foreground">No records yet.</p>}
          {attendance.map((a) => {
            const s = students.find((x) => x.id === a.student_id);
            const c = courses.find((x) => x.id === a.course_id);
            return (
              <div key={a.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                <div className="flex items-center gap-3">
                  <Badge variant={a.status === "Present" ? "default" : a.status === "Absent" ? "destructive" : "secondary"}>{a.status}</Badge>
                  <div>
                    <p className="font-medium">{s?.full_name ?? "?"} · {c?.name ?? "?"}</p>
                    <p className="text-xs text-muted-foreground">{a.attendance_date}</p>
                  </div>
                </div>
                <Button size="icon" variant="ghost" onClick={() => del(a.id)}><Trash2 className="size-4" /></Button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function ReportsPanel({
  attendance, students, courses,
}: { attendance: Attendance[]; students: Student[]; courses: Course[] }) {
  const summarize = (records: Attendance[]) => {
    const total = records.length;
    const present = records.filter((r) => r.status === "Present").length;
    const absent = records.filter((r) => r.status === "Absent").length;
    const late = records.filter((r) => r.status === "Late").length;
    const pct = total ? Math.round((present / total) * 100) : 0;
    return { total, present, absent, late, pct };
  };

  const courseRows = courses.map((c) => ({
    course: c,
    ...summarize(attendance.filter((a) => a.course_id === c.id)),
  }));

  const studentRows = students.map((s) => ({
    student: s,
    ...summarize(attendance.filter((a) => a.student_id === s.id)),
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="size-5" /> Course-wise Attendance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {courseRows.length === 0 && (
            <p className="text-sm text-muted-foreground">No courses yet.</p>
          )}
          {courseRows.map((row) => (
            <div key={row.course.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-medium">{row.course.name}</p>
                <span className="text-sm font-semibold tabular-nums">{row.pct}%</span>
              </div>
              <Progress value={row.pct} />
              <div className="flex gap-2 text-xs text-muted-foreground">
                <Badge variant="default">P {row.present}</Badge>
                <Badge variant="destructive">A {row.absent}</Badge>
                <Badge variant="secondary">L {row.late}</Badge>
                <span className="ml-auto">Total: {row.total}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="size-5" /> Student-wise Attendance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {studentRows.length === 0 && (
            <p className="text-sm text-muted-foreground">No students yet.</p>
          )}
          {studentRows.map((row) => (
            <div key={row.student.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{row.student.full_name}</p>
                  <p className="text-xs text-muted-foreground">
                    {row.student.department} · Sem {row.student.semester}
                  </p>
                </div>
                <span className="text-sm font-semibold tabular-nums">{row.pct}%</span>
              </div>
              <Progress value={row.pct} />
              <div className="flex gap-2 text-xs text-muted-foreground">
                <Badge variant="default">P {row.present}</Badge>
                <Badge variant="destructive">A {row.absent}</Badge>
                <Badge variant="secondary">L {row.late}</Badge>
                <span className="ml-auto">Total: {row.total}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
