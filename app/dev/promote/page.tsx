import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { assignRole } from "@/lib/db/role-queries";
import { Shield, AlertTriangle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Next.js 15 SearchParams type
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function DevPromotePage(props: {
  searchParams: SearchParams;
}) {
  // 1. Unwrap searchParams correctly
  const searchParams = await props.searchParams;

  // 2. Only allow in development
  if (process.env.NODE_ENV === "production") {
    redirect("/");
  }

  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

  // 3. Extract the role from the unwrapped object
  const targetRole = searchParams.role as
    | "admin"
    | "instructor"
    | "ta"
    | "student"
    | undefined;

  let message = "";
  let success = false;

  if (
    targetRole &&
    ["admin", "instructor", "ta", "student"].includes(targetRole)
  ) {
    try {
      await assignRole(user.id, targetRole);
      message = `✅ Successfully promoted to ${targetRole}!`;
      success = true;
    } catch (error) {
      message = `❌ Error: ${error instanceof Error ? error.message : "Unknown error"}`;
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6 flex items-center justify-center">
      <Card className="max-w-2xl w-full">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="bg-orange-500/10 p-3 rounded-full">
              <AlertTriangle className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <CardTitle className="text-2xl">🔧 Dev Role Promoter</CardTitle>
              <CardDescription>
                Development-only tool to assign roles
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <p className="text-sm text-orange-800 font-medium">
              ⚠️ This page only works in development mode
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Signed in as:</p>
            <p className="font-mono text-sm bg-muted p-3 rounded">
              {user.email}
            </p>
            <p className="font-mono text-xs text-muted-foreground">{user.id}</p>
          </div>

          {message && (
            <div
              className={`p-4 rounded-lg ${success ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}
            >
              <p
                className={`text-sm font-medium ${success ? "text-green-800" : "text-red-800"}`}
              >
                {message}
              </p>
              {success && (
                <p className="text-xs text-green-700 mt-2">
                  Refresh the home page to see the changes!
                </p>
              )}
            </div>
          )}

          <div className="space-y-3">
            <p className="text-sm font-medium">Promote yourself to:</p>
            <div className="grid grid-cols-2 gap-3">
              {/* Note: Use standard 'a' tags for hard refreshes to reset state/roles or 'Link' for SPA transitions */}
              <Button asChild variant="destructive" className="w-full">
                <a href="/dev/promote?role=admin">
                  <Shield className="mr-2 h-4 w-4" /> Admin
                </a>
              </Button>
              <Button asChild variant="default" className="w-full">
                <a href="/dev/promote?role=instructor">Instructor</a>
              </Button>
              <Button asChild variant="secondary" className="w-full">
                <a href="/dev/promote?role=ta">TA</a>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <a href="/dev/promote?role=student">Student</a>
              </Button>
            </div>
          </div>

          <div className="pt-4 border-t space-y-2">
            <Button asChild variant="outline" className="w-full">
              <a href="/">← Back to Home</a>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <a href="/admin">Go to Admin Dashboard</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
