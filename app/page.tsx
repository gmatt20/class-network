import { Button } from "@/components/ui/button";
import { Users, BookOpen } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="text-center space-y-8 max-w-2xl">
        <div>
          <h1 className="text-5xl font-bold mb-4">GCA LinkedIn Directory</h1>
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
          <Link href="/join/default">
            <Button size="lg" variant="outline">
              <BookOpen className="mr-2 h-5 w-5" />
              Join Section
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12 text-left">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Secure</h3>
            <p className="text-sm text-muted-foreground">
              Row-level security ensures you can only edit your own profile
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Organized</h3>
            <p className="text-sm text-muted-foreground">
              Staff pinned at top, students grouped by section
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Connected</h3>
            <p className="text-sm text-muted-foreground">
              One-click to copy LinkedIn connection messages
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
