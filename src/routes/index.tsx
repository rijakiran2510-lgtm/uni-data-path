import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import nutechLogo from "@/assets/nutech-logo.png";
import {
  GraduationCap,
  BookMarked,
  ClipboardCheck,
  BarChart3,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CalendarDays,
  Users,
  Building2,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NUTECH — Academic Tracking System" },
      {
        name: "description",
        content:
          "Official NUTECH academic tracking platform — manage students, courses, teachers and monthly attendance in one secure dashboard.",
      },
      { property: "og:title", content: "NUTECH — Academic Tracking System" },
      {
        property: "og:description",
        content:
          "Manage students, courses, teachers and monthly attendance in one secure dashboard.",
      },
    ],
  }),
  component: Landing,
});

const FEATURES = [
  { icon: GraduationCap, title: "Student Registry", desc: "Maintain full student records by department & semester." },
  { icon: Users, title: "Teacher Directory", desc: "Curated faculty list mapped to courses they teach." },
  { icon: BookMarked, title: "Course Catalogue", desc: "OOP, DLD, Calculus, Probability and more — preset & searchable." },
  { icon: ClipboardCheck, title: "Monthly Attendance", desc: "Per-course attendance sheet with daily P/A tracking." },
  { icon: BarChart3, title: "Live Reports", desc: "Course-wise and student-wise attendance summaries." },
  { icon: ShieldCheck, title: "Admin-Protected", desc: "Password-secured access with change-password support." },
];

const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Software Technology",
  "Civil Engineering",
  "Cyber Security",
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* NAV */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-background/70 border-b border-border/50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="size-9 rounded-lg bg-white grid place-items-center ring-1 ring-border">
              <img src={nutechLogo} alt="NUTECH" className="size-7 object-contain" />
            </div>
            <div className="leading-tight">
              <p className="font-bold tracking-wide text-sm">NUTECH</p>
              <p className="text-[10px] text-muted-foreground -mt-0.5">Tracking System</p>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#departments" className="hover:text-foreground transition">Departments</a>
            <a href="#how" className="hover:text-foreground transition">How it works</a>
          </nav>
          <Link to="/login">
            <Button size="sm" className="gap-1.5">
              Admin Login <ArrowRight className="size-3.5" />
            </Button>
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-hero-gradient" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.12),transparent_55%)]" />
        <div className="absolute top-20 right-10 size-72 rounded-full bg-white/5 animate-float-slow -z-10" />
        <div className="absolute bottom-10 left-20 size-96 rounded-full bg-white/5 animate-float-slower -z-10" />

        <div className="container mx-auto px-6 py-24 lg:py-32 text-white">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-medium">
              <Sparkles className="size-3.5" /> Official NUTECH Academic Platform
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              The modern way to run your <span className="text-[oklch(0.86_0.13_85)]">campus</span>.
            </h1>
            <p className="mt-6 text-lg text-white/85 leading-relaxed max-w-2xl">
              NUTECH Tracking System unifies students, teachers, courses and daily
              attendance into one secure, lightning-fast dashboard built for academic excellence.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/login">
                <Button size="lg" className="bg-white text-[var(--nutech-green-dark)] hover:bg-white/90 font-semibold h-12 px-7 shadow-elegant">
                  Sign in to Dashboard <ArrowRight className="size-4" />
                </Button>
              </Link>
              <a href="#features">
                <Button size="lg" variant="outline" className="h-12 px-7 bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white">
                  Explore features
                </Button>
              </a>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-6 max-w-xl">
              {[
                { k: "5", v: "Departments" },
                { k: "11", v: "Courses" },
                { k: "8", v: "Semesters" },
              ].map((s) => (
                <div key={s.v}>
                  <p className="text-3xl font-bold">{s.k}</p>
                  <p className="text-xs text-white/70 uppercase tracking-wider mt-1">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="container mx-auto px-6 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">Features</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
            Everything you need to run academic operations.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Purpose-built for NUTECH administrators — clean workflows, no clutter, just results.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="group hover:shadow-elegant hover:-translate-y-0.5 transition-all border-border/60">
              <CardContent className="p-6">
                <div className="size-11 rounded-xl bg-primary/10 text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section id="departments" className="bg-muted/40 border-y border-border/50">
        <div className="container mx-auto px-6 py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-widest">Departments</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
                Built for every faculty on campus.
              </h2>
              <p className="mt-4 text-muted-foreground max-w-md">
                NUTECH supports a wide spectrum of academic departments — engineering, computing
                and cyber programs — all from a single administrative cockpit.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {DEPARTMENTS.map((d, i) => (
                <div
                  key={d}
                  className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/40 hover:shadow-sm transition"
                >
                  <div className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center font-bold text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{d}</p>
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <Building2 className="size-3" /> Faculty department
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="container mx-auto px-6 py-20 lg:py-28">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">Workflow</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Three steps to a digital classroom.</h2>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            { n: "01", icon: GraduationCap, t: "Register students", d: "Add students with their Student ID, department & semester." },
            { n: "02", icon: BookMarked, t: "Set up courses", d: "Choose from preset courses and assign a teacher." },
            { n: "03", icon: CalendarDays, t: "Track attendance", d: "Mark daily P/A on the monthly attendance sheet." },
          ].map(({ n, icon: Icon, t, d }) => (
            <div key={n} className="relative p-7 rounded-2xl border bg-card">
              <span className="absolute -top-3 left-6 text-xs font-bold text-primary-foreground bg-primary px-2.5 py-1 rounded-full">{n}</span>
              <Icon className="size-7 text-primary" />
              <h3 className="mt-4 font-semibold text-lg">{t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-hero-gradient p-10 sm:p-14 text-white shadow-elegant">
          <div className="absolute -top-16 -right-16 size-72 rounded-full bg-white/10 animate-float-slow" />
          <div className="absolute -bottom-20 -left-10 size-80 rounded-full bg-white/5 animate-float-slower" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Ready to manage your campus?</h2>
            <p className="mt-3 text-white/85">Sign in with the administrator password to access the full NUTECH dashboard.</p>
            <Link to="/login" className="inline-block mt-7">
              <Button size="lg" className="bg-white text-[var(--nutech-green-dark)] hover:bg-white/90 font-semibold h-12 px-7">
                Go to Admin Login <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/60">
        <div className="container mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img src={nutechLogo} alt="NUTECH" className="size-7 object-contain" />
            <p className="text-sm font-semibold">NUTECH</p>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} National University of Technology — Tracking System
          </p>
        </div>
      </footer>
    </div>
  );
}
