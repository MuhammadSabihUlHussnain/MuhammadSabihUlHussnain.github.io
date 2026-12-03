import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground">That page does not exist.</p>
      <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "h-11 rounded-xl")}>
        Go to home
      </Link>
    </main>
  );
}
