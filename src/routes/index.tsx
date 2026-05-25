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
import { Users, BookOpen, ClipboardList, Trash2, BarChart3 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { toast, Toaster } from "sonner";
import nutechLogo from "@/assets/nutech-logo.png";
import { GraduationCap, ShieldCheck, BookMarked, Sparkles, Lock } from "lucide-react";

export const Route = createFileRoute("/")({
  component: App,
});

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];
const COURSE_OPTIONS = ["OOP", "OOP Lab", "Islamiat", "Data Base", "Data Base Lab", "DLD", "DLD Lab", "Calculus", "Probability", "MVC", "LA"];
const TEACHER_OPTIONS = ["Faryal", "Zainab", "Hoorya", "Atta", "Maryum", "Attiya", "Tabinda", "Molvi Sahab"];

const AUTH_KEY = "nutech_auth";
const PWD_KEY = "nutech_pwd";
const DEFAULT_PWD = "admin123";

const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

function App() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    setAuthed(localStorage.getItem(AUTH_KEY) === "1");
  }, []);
  if (!authed) return <LoginPage onLogin={() => setAuthed(true)} />;
  return <Dashboard onLogout={() => { localStorage.removeItem(AUTH_KEY); setAuthed(false); }} />;
}

function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [mode, setMode] = useState<"login" | "forgot">("login");
  const [password, setPassword] = useState("");
  const [oldPwd, setOldPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");

  const currentPwd = () => localStorage.getItem(PWD_KEY) || DEFAULT_PWD;

  const submitLogin = () => {
    if (password === currentPwd()) {
      localStorage.setItem(AUTH_KEY, "1");
      toast.success("Welcome to NUTECH");
      onLogin();
    } else {
      toast.error("Incorrect password");
    }
  };

  const submitForgot = () => {
    if (oldPwd !== currentPwd()) return toast.error("Old password is incorrect (required to change)");
    if (newPwd.length < 6) return toast.error("New password must be at least 6 characters");
    if (newPwd !== confirmPwd) return toast.error("Passwords do not match");
    localStorage.setItem(PWD_KEY, newPwd);
    toast.success("Password updated. Please log in.");
    setMode("login");
    setOldPwd(""); setNewPwd(""); setConfirmPwd(""); setPassword("");
  };

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-background">
      <Toaster richColors position="top-right" />

      {/* LEFT — Brand panel */}
      <aside className="relative hidden lg:flex flex-col justify-between p-12 text-white bg-hero-gradient overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute -top-24 -left-24 size-96 rounded-full bg-white/5 animate-float-slow" />
        <div className="absolute -bottom-32 -right-20 size-[28rem] rounded-full bg-white/5 animate-float-slower" />
        <div className="absolute top-1/3 right-10 size-40 rounded-full border border-white/10 animate-pulse-ring" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_50%)]" />

        <div className="relative flex items-center gap-3 z-10">
          <div className="size-12 rounded-xl bg-white/95 grid place-items-center shadow-lg">
            <img src={nutechLogo} alt="NUTECH" className="size-10 object-contain" />
          </div>
          <div>
            <p className="font-bold tracking-wide">NUTECH</p>
            <p className="text-xs text-white/70">National University of Technology</p>
          </div>
        </div>

        <div className="relative z-10 space-y-6 max-w-md">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-medium">
            <Sparkles className="size-3.5" /> Academic Tracking, Reimagined
          </span>
          <h2 className="text-4xl xl:text-5xl font-bold leading-tight tracking-tight">
            Manage students, courses & attendance — beautifully.
          </h2>
          <p className="text-white/80 text-base leading-relaxed">
            One secure dashboard for the entire NUTECH administration. Real-time
            insights, monthly attendance sheets, and instant reports.
          </p>

          <div className="grid grid-cols-3 gap-3 pt-4">
            {[
              { icon: GraduationCap, label: "Students" },
              { icon: BookMarked, label: "Courses" },
              { icon: ShieldCheck, label: "Secure" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-4 hover:bg-white/15 transition">
                <Icon className="size-5 mb-2" />
                <p className="text-xs font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-white/60">
          © {new Date().getFullYear()} National University of Technology
        </p>
      </aside>

      {/* RIGHT — Auth form */}
      <section className="flex items-center justify-center p-6 sm:p-12 relative">
        {/* Mobile-only floating logo bg */}
        <div className="absolute inset-0 lg:hidden opacity-[0.04] grid place-items-center pointer-events-none">
          <img src={nutechLogo} alt="" className="size-96 object-contain" />
        </div>

        <div className="w-full max-w-md relative">
          <div className="lg:hidden flex flex-col items-center text-center mb-6">
            <img src={nutechLogo} alt="NUTECH logo" className="size-20 object-contain mb-3" />
            <h1 className="text-2xl font-bold">NUTECH</h1>
            <p className="text-sm text-muted-foreground">Tracking System</p>
          </div>

          <Card className="border-border/60 shadow-elegant backdrop-blur-sm">
            <CardHeader className="space-y-1.5">
              <div className="flex items-center gap-2 text-primary">
                <Lock className="size-4" />
                <p className="text-xs uppercase tracking-widest font-semibold">
                  {mode === "login" ? "Administrator Sign-In" : "Change Password"}
                </p>
              </div>
              <CardTitle className="text-2xl">
                {mode === "login" ? "Welcome back" : "Update your password"}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {mode === "login"
                  ? "Enter the admin password to access the dashboard."
                  : "Old password is required to set a new one."}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {mode === "login" ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="pwd">Password</Label>
                    <Input
                      id="pwd"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && submitLogin()}
                      placeholder="••••••••"
                      className="h-11"
                    />
                  </div>
                  <Button className="w-full h-11 text-base font-medium" onClick={submitLogin}>
                    Sign in to Dashboard
                  </Button>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Default: <span className="font-mono">admin123</span></span>
                    <button type="button" className="text-primary hover:underline font-medium" onClick={() => setMode("forgot")}>
                      Forgot / Change password?
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="old">Old Password <span className="text-destructive">*</span></Label>
                    <Input id="old" type="password" value={oldPwd} onChange={(e) => setOldPwd(e.target.value)} placeholder="Required" className="h-11" />
                    <p className="text-[11px] text-muted-foreground">
                      First-time change uses <span className="font-mono">admin123</span>.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new">New Password</Label>
                    <Input id="new" type="password" value={newPwd} onChange={(e) => setNewPwd(e.target.value)} className="h-11" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm">Confirm New Password</Label>
                    <Input id="confirm" type="password" value={confirmPwd} onChange={(e) => setConfirmPwd(e.target.value)} className="h-11" />
                  </div>
                  <Button className="w-full h-11 text-base font-medium" onClick={submitForgot}>
                    Update Password
                  </Button>
                  <button type="button" className="text-xs text-primary hover:underline w-full text-center font-medium" onClick={() => setMode("login")}>
                    ← Back to login
                  </button>
                </>
              )}
            </CardContent>
          </Card>

          <p className="text-center text-xs text-muted-foreground mt-6">
            Protected administrator area · NUTECH Tracking System
          </p>
        </div>
      </section>
    </div>
  );
}

type Teacher = { id: string; name: string; department: string };
type Student = { id: string; student_id: string; full_name: string; email: string; department: string; semester: number };
type Course = { id: string; name: string; teacher_id: string | null };
type Attendance = {
  id: string;
  student_id: string;
  course_id: string;
  attendance_date: string;
  status: string;
};
type Enrollment = { id: string; student_id: string; course_id: string };

function Dashboard({ onLogout }: { onLogout: () => void }) {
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
        <div className="container mx-auto px-6 py-6 flex items-center gap-4">
          <img
            src={nutechLogo}
            alt="NUTECH logo"
            width={1024}
            height={1024}
            loading="lazy"
            className="size-14 rounded-xl object-contain bg-white p-1 ring-1 ring-border"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">NUTECH</h1>
            <p className="text-sm text-muted-foreground">
              National University of Technology — Tracking System
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={onLogout}>Logout</Button>
        </div>
      </header>


      <main className="container mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={<Users className="size-5" />} label="Students" value={students.length} />
          <StatCard icon={<Users className="size-5" />} label="Teachers" value={teachers.length} />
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
  const [form, setForm] = useState({ student_id: "", full_name: "", email: "", department: "CS", semester: 1 });
  const submit = async () => {
    if (!form.student_id.trim()) return toast.error("Student ID is required");
    if (!form.full_name.trim()) return toast.error("Name is required");
    const { error } = await supabase.from("students").insert(form);
    if (error) return toast.error(error.message);
    toast.success("Student added");
    setForm({ student_id: "", full_name: "", email: "", department: "CS", semester: 1 });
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
        <div className="grid md:grid-cols-5 gap-3">
          <div><Label>Student ID *</Label><Input value={form.student_id} onChange={(e) => setForm({ ...form, student_id: e.target.value })} placeholder="e.g. NU-2025-001" /></div>
          <div><Label>Full Name *</Label><Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></div>
          <div><Label>Email</Label><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><Label>Department</Label><Input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} /></div>
          <div>
            <Label>Semester</Label>
            <Select value={String(form.semester)} onValueChange={(v) => setForm({ ...form, semester: Number(v) })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {SEMESTERS.map((n) => <SelectItem key={n} value={String(n)}>{ordinal(n)} Semester</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button onClick={submit}>Add Student</Button>
        <div className="border-t pt-4 space-y-2">
          {students.length === 0 && <p className="text-sm text-muted-foreground">No students yet.</p>}
          {students.map((s) => (
            <div key={s.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
              <div>
                <p className="font-medium">{s.full_name} <span className="text-xs font-mono text-muted-foreground ml-2">[{s.student_id || "—"}]</span></p>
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
          <div>
            <Label>Name</Label>
            <Select value={form.name} onValueChange={(v) => setForm({ ...form, name: v })}>
              <SelectTrigger><SelectValue placeholder="Select teacher" /></SelectTrigger>
              <SelectContent>
                {TEACHER_OPTIONS.map((n) => <SelectItem key={n} value={n}>{n}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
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
          <div>
            <Label>Course Name</Label>
            <Select value={form.name} onValueChange={(v) => setForm({ ...form, name: v })}>
              <SelectTrigger><SelectValue placeholder="Select course" /></SelectTrigger>
              <SelectContent>
                {COURSE_OPTIONS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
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
  attendance, students, courses, enrollments, reload,
}: {
  attendance: Attendance[];
  students: Student[];
  courses: Course[];
  enrollments: Enrollment[];
  reload: () => void;
}) {
  const today = new Date();
  const [month, setMonth] = useState(
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`,
  );

  const [yearStr, monthStr] = month.split("-");
  const year = Number(yearStr);
  const monthIdx = Number(monthStr) - 1;
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const dateStr = (d: number) =>
    `${year}-${String(monthIdx + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  const cycleCell = async (studentId: string, courseId: string, date: string) => {
    const existing = attendance.find(
      (a) => a.student_id === studentId && a.course_id === courseId && a.attendance_date === date,
    );
    if (!existing) {
      const { error } = await supabase
        .from("attendance")
        .insert({ student_id: studentId, course_id: courseId, attendance_date: date, status: "Present" });
      if (error) return toast.error(error.message);
    } else if (existing.status === "Present") {
      const { error } = await supabase
        .from("attendance")
        .update({ status: "Absent" })
        .eq("id", existing.id);
      if (error) return toast.error(error.message);
    } else {
      const { error } = await supabase.from("attendance").delete().eq("id", existing.id);
      if (error) return toast.error(error.message);
    }
    reload();
  };

  const enroll = async (courseId: string, studentId: string) => {
    if (!studentId) return;
    const { error } = await supabase
      .from("enrollments")
      .insert({ course_id: courseId, student_id: studentId });
    if (error) return toast.error(error.message);
    toast.success("Student enrolled");
    reload();
  };

  const unenroll = async (id: string) => {
    await supabase.from("enrollments").delete().eq("id", id);
    reload();
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4 flex flex-wrap items-end gap-3">
          <div>
            <Label>Attendance Month</Label>
            <Input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-44"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            Click a cell to cycle: empty → <span className="font-semibold text-primary">P</span> → <span className="font-semibold text-destructive">A</span> → empty.
          </p>
        </CardContent>
      </Card>

      {courses.length === 0 && (
        <Card><CardContent className="p-6 text-sm text-muted-foreground">No courses yet. Add one in the Courses tab.</CardContent></Card>
      )}

      {courses.map((course) => {
        const courseEnrollments = enrollments.filter((e) => e.course_id === course.id);
        const enrolledStudents = courseEnrollments
          .map((e) => ({ enrollment: e, student: students.find((s) => s.id === e.student_id) }))
          .filter((x): x is { enrollment: Enrollment; student: Student } => !!x.student);
        const availableToEnroll = students.filter(
          (s) => !courseEnrollments.some((e) => e.student_id === s.id),
        );

        return (
          <Card key={course.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="size-5" /> {course.name}
                <Badge variant="secondary" className="ml-2">{enrolledStudents.length} students</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap items-end gap-2">
                <div className="flex-1 min-w-48">
                  <Label>Enroll a student</Label>
                  <Select onValueChange={(v) => enroll(course.id, v)} value="">
                    <SelectTrigger><SelectValue placeholder={availableToEnroll.length ? "Select student" : "All students enrolled"} /></SelectTrigger>
                    <SelectContent>
                      {availableToEnroll.map((s) => (
                        <SelectItem key={s.id} value={s.id}>{s.student_id ? `[${s.student_id}] ` : ""}{s.full_name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {enrolledStudents.length === 0 ? (
                <p className="text-sm text-muted-foreground">No students enrolled yet.</p>
              ) : (
                <div className="overflow-x-auto border rounded-lg">
                  <table className="text-xs">
                    <thead className="bg-muted/60 sticky top-0">
                      <tr>
                        <th className="text-left p-2 font-medium sticky left-0 bg-muted/60 z-10 min-w-44">Student</th>
                        <th className="text-left p-2 font-medium sticky left-44 bg-muted/60 z-10 min-w-24">ID</th>
                        {days.map((d) => (
                          <th key={d} className="p-1 font-medium text-center w-8">{d}</th>
                        ))}
                        <th className="p-2 w-8"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {enrolledStudents.map(({ enrollment, student }) => (
                        <tr key={student.id} className="border-t hover:bg-muted/30">
                          <td className="p-2 font-medium sticky left-0 bg-card z-10">{student.full_name}</td>
                          <td className="p-2 font-mono text-muted-foreground sticky left-44 bg-card z-10">
                            {student.student_id || "—"}
                          </td>
                          {days.map((d) => {
                            const date = dateStr(d);
                            const rec = attendance.find(
                              (a) => a.student_id === student.id && a.course_id === course.id && a.attendance_date === date,
                            );
                            const cls =
                              rec?.status === "Present"
                                ? "bg-primary text-primary-foreground"
                                : rec?.status === "Absent"
                                  ? "bg-destructive text-destructive-foreground"
                                  : "bg-background hover:bg-muted";
                            const label = rec?.status === "Present" ? "P" : rec?.status === "Absent" ? "A" : "";
                            return (
                              <td key={d} className="p-0.5">
                                <button
                                  type="button"
                                  onClick={() => cycleCell(student.id, course.id, date)}
                                  className={`w-7 h-7 rounded border text-[11px] font-bold transition-colors ${cls}`}
                                  title={date}
                                >
                                  {label}
                                </button>
                              </td>
                            );
                          })}
                          <td className="p-2">
                            <Button size="icon" variant="ghost" onClick={() => unenroll(enrollment.id)}>
                              <Trash2 className="size-3.5" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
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
