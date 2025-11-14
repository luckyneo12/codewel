import { requireAdmin } from "@/lib/auth";

export default async function AdminPage() {
  await requireAdmin();
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold">Admin Panel</h1>
      <p className="mt-4 text-muted-foreground">Manage users, courses, and site content.</p>
    </div>
  );
}
