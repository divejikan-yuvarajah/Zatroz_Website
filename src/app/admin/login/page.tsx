import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { BrandMark } from "@/components/layout/home-link";
import { requireAdminSession } from "@/server/security/auth-gate";
import { resolveStaffAuthContext } from "@/server/auth/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Staff sign-in — Zatroz",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLoginPage() {
  const gate = await requireAdminSession();
  if (gate.ok) {
    redirect("/admin");
  }

  const context = await resolveStaffAuthContext();
  if (context.authenticated && !context.mfaCompleted) {
    redirect("/admin/mfa");
  }

  return (
    <div className="bg-grid-pattern flex min-h-screen min-h-dvh items-center justify-center bg-surface-muted px-gutter py-12">
      <main
        id="main-content"
        tabIndex={-1}
        className="w-full max-w-md rounded-xl border border-border-subtle bg-surface p-8 shadow-card focus:outline focus:outline-[2.5px] focus:outline-offset-[3px] focus:[outline-color:var(--brand)] sm:p-10"
      >
        <div className="flex items-center gap-3">
          <BrandMark size="md" />
          <span className="t-eyebrow">Zatroz Staff Console</span>
        </div>
        <h1 className="mt-5 m-0 text-2xl font-extrabold tracking-tight text-ink">
          Staff sign-in
        </h1>
        <p className="mt-2 m-0 text-sm leading-relaxed text-text-body">
          Zatroz admin access for authorized staff only. There is no public
          registration.
        </p>
        <div className="mt-8">
          <AdminLoginForm />
        </div>
      </main>
    </div>
  );
}
