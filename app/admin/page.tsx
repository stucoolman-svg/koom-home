import { requireChatGPTUser } from "../chatgpt-auth";
import { headers } from "next/headers";
import AdminDashboard from "./AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const host=(await headers()).get("host")||"";
  if(host.startsWith("localhost:")||host.startsWith("127.0.0.1:")) return <AdminDashboard adminName="Administration locale"/>;
  const user = await requireChatGPTUser("/admin");
  return <AdminDashboard adminName={user.fullName ?? user.email} />;
}
