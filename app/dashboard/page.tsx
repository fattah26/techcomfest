import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/utils/supabase/server";
import LogoutButton from "@/components/auth/LogoutButton";

async function DashboardHeader() {
  await connection(); // Wajib di baris paling atas sebelum createClient()

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <header className="flex items-center justify-between border-b border-line pb-4">
      <div>
        <h1 className="text-h3 font-bold text-ink">Dashboard</h1>
        <p className="text-body-sm text-ink-muted">
          {user.user_metadata?.full_name || user.email}
        </p>
      </div>

      <LogoutButton />
    </header>
  );
}

export default function DashboardPage() {
  return (
    <main className="p-6">
      <Suspense fallback={<div className="h-16 animate-pulse rounded-lg bg-surface-muted" />}>
        <DashboardHeader />
      </Suspense>
    </main>
  );
}