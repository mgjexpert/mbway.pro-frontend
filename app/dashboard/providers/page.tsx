import { redirect } from "next/navigation";

// Legacy route retained only to avoid breaking saved links.
export default function ProvidersPage() {
  redirect("/dashboard/licenses");
}
