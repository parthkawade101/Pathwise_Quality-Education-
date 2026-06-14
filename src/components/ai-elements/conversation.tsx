import type { HTMLAttributes, ReactNode } from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Conversation({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative flex min-h-0 flex-1 overflow-y-auto", className)} {...props} />
  );
}

export function ConversationContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8", className)}
      {...props}
    />
  );
}

export function ConversationEmptyState({ children }: { children: ReactNode }) {
  return <div className="flex min-h-[55vh] items-center justify-center">{children}</div>;
}

export function ConversationScrollButton({ onClick }: { onClick?: () => void }) {
  return (
    <Button
      type="button"
      size="icon"
      variant="outline"
      aria-label="Scroll to latest message"
      onClick={onClick}
      className="absolute bottom-4 right-4 rounded-full"
    >
      <ArrowDown />
    </Button>
  );
}
