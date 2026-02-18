import { Button } from "@/components/ui/button";
import { Users, Code2, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";
import { checkIsAdminOrInstructor } from "@/lib/auth-helpers";

export default async function Home() {
  const isAdmin = await checkIsAdminOrInstructor();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="text-center space-y-8 max-w-2xl">
        <div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            GCA LinkedIn Directory
          </h1>
          <p className="text-xl text-muted-foreground">
            Connect with 300+ students and instructors in one professional
            directory
          </p>
        </div>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/directory">
            <Button size="lg">
              <Users className="mr-2 h-5 w-5" />
              View Directory
            </Button>
          </Link>
          {isAdmin ? (
            <Link href="/admin">
              <Button size="lg" variant="outline">
                <Shield className="mr-2 h-5 w-5" />
                Admin Dashboard
              </Button>
            </Link>
          ) : (
            <Link href="/signin">
              <Button size="lg" variant="outline">
                <Shield className="mr-2 h-5 w-5" />
                Admin Sign In
              </Button>
            </Link>
          )}
        </div>

        {/* Student Join Section */}
        {!isAdmin && (
          <div className="pt-8">
            <div className="bg-white/50 backdrop-blur rounded-lg p-6 border border-primary/10">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Code2 className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-lg">Students</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Use your section-specific join link provided by your instructor
              </p>
              <Link href="/sections">
                <Button variant="outline" size="sm">
                  View Section Codes
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6 mt-12 text-left">
          <div className="space-y-2 p-6 rounded-lg bg-white/50 backdrop-blur">
            <h3 className="font-semibold text-lg">🔒 Secure</h3>
            <p className="text-sm text-muted-foreground">
              Row-level security ensures you can only edit your own profile
            </p>
          </div>
          <div className="space-y-2 p-6 rounded-lg bg-white/50 backdrop-blur">
            <h3 className="font-semibold text-lg">📋 Organized</h3>
            <p className="text-sm text-muted-foreground">
              Staff pinned at top, students grouped by section
            </p>
          </div>
          <div className="space-y-2 p-6 rounded-lg bg-white/50 backdrop-blur">
            <h3 className="font-semibold text-lg">🤝 Connected</h3>
            <p className="text-sm text-muted-foreground">
              One-click to copy LinkedIn connection messages
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
