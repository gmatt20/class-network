import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="flex items-center justify-center flex-col">
        <p className="font-bold text-xl text-center mb-2">GCA LinkedIn</p>
        <Link href="/form">
          <Button className="bg-[#8B4CE6]">Get Started</Button>
        </Link>
      </div>
    </div>
  );
}
