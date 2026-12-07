import { Suspense } from "react";
import { BookOpen } from "lucide-react";

import { LoginForm } from "./login-form";

export const metadata = { title: "Sign in · Student Dashboard" };

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="rise mb-8 text-center">
          <span className="glow mx-auto grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <BookOpen className="size-6" />
          </span>
          <h1 className="glow-text mt-5 font-heading text-3xl font-bold tracking-tight">Student Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">School and life in one place.</p>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
