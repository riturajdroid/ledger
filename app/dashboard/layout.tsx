import { logout } from "@/lib/auth-actions";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <form action={logout}>
        <button>Sign out</button>
      </form>
      {children}
    </>
  );
}