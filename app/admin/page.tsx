import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyAdminCookie } from "@/lib/admin-auth";
import AdminConsole from "./admin-console";

export const metadata = { title: "Private admin · Lingua ELT-111", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const cookieJar = await cookies();
  const token = cookieJar.get("lingua_admin")?.value;
  if (!token || !verifyAdminCookie(token)) redirect("/admin/sign-in");
  return <AdminConsole />;
}
