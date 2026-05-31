import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast, Toaster } from "sonner";
import nutechLogo from "@/assets/nutech-logo.png";
import { GraduationCap, ShieldCheck, BookMarked, Sparkles, Lock, ArrowLeft } from "lucide-react";

const AUTH_KEY = "nutech_auth";
const PWD_KEY = "nutech_pwd";
const DEFAULT_PWD = "admin123";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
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
      navigate({ to: "/dashboard" });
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

      <aside className="relative hidden lg:flex flex-col justify-between p-12 text-white bg-hero-gradient overflow-hidden">
        <div className="absolute -top-24 -left-24 size-96 rounded-full bg-white/5 animate-float-slow" />
        <div className="absolute -bottom-32 -right-20 size-[28rem] rounded-full bg-white/5 animate-float-slower" />
        <div className="absolute top-1/3 right-10 size-40 rounded-full border border-white/10 animate-pulse-ring" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_50%)]" />

        <Link to="/" className="relative flex items-center gap-3 z-10 hover:opacity-90 transition">
          <div className="size-12 rounded-xl bg-white/95 grid place-items-center shadow-lg">
            <img src={nutechLogo} alt="NUTECH" className="size-10 object-contain" />
          </div>
          <div>
            <p className="font-bold tracking-wide">NUTECH</p>
            <p className="text-xs text-white/70">National University of Technology</p>
          </div>
        </Link>

        <div className="relative z-10 space-y-6 max-w-md">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-medium">
            <Sparkles className="size-3.5" /> Academic Tracking, Reimagined
          </span>
          <h2 className="text-4xl xl:text-5xl font-bold leading-tight tracking-tight">
            Manage students, courses & attendance — beautifully.
          </h2>
          <p className="text-white/80 text-base leading-relaxed">
            One secure dashboard for the entire NUTECH administration.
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

        <p className="relative z-10 text-xs text-white/60">© {new Date().getFullYear()} National University of Technology</p>
      </aside>

      <section className="flex items-center justify-center p-6 sm:p-12 relative">
        <div className="absolute top-4 left-4">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition">
            <ArrowLeft className="size-3.5" /> Back to home
          </Link>
        </div>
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
                    <p className="text-[11px] text-muted-foreground">First-time change uses <span className="font-mono">admin123</span>.</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new">New Password</Label>
                    <Input id="new" type="password" value={newPwd} onChange={(e) => setNewPwd(e.target.value)} className="h-11" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm">Confirm New Password</Label>
                    <Input id="confirm" type="password" value={confirmPwd} onChange={(e) => setConfirmPwd(e.target.value)} className="h-11" />
                  </div>
                  <Button className="w-full h-11 text-base font-medium" onClick={submitForgot}>Update Password</Button>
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
