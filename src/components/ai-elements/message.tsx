import type { HTMLAttributes } from "react";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";

export function Message({
  from,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { from: "user" | "assistant" }) {
  return (
    <article
      className={cn("flex w-full", from === "user" ? "justify-end" : "justify-start", className)}
      {...props}
    />
  );
}

export function MessageContent({
  from,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { from: "user" | "assistant" }) {
  return (
    <div
      className={cn(
        "max-w-[88%] text-sm leading-7",
        from === "user"
          ? "rounded-2xl rounded-br-md bg-primary px-4 py-3 text-primary-foreground"
          : "text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function MessageResponse({ children }: { children: string }) {
  return (
    <div className="prose-tutor">
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  );
}
