import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowUp, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function PromptInput({
  onSubmit,
  children,
  className,
}: {
  onSubmit: (value: string) => void;
  children: (props: { value: string; setValue: (value: string) => void }) => ReactNode;
  className?: string;
}) {
  const [value, setValue] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = value.trim();
    if (!next) return;
    onSubmit(next);
    setValue("");
  };
  return (
    <form
      onSubmit={submit}
      className={cn(
        "rounded-2xl border border-border bg-card shadow-[var(--shadow-composer)]",
        className,
      )}
    >
      {children({ value, setValue })}
    </form>
  );
}

export function PromptInputTextarea({
  value,
  onChange,
  disabled,
  inputRef,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  inputRef?: React.RefObject<HTMLTextAreaElement | null>;
}) {
  return (
    <textarea
      ref={inputRef}
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          event.currentTarget.form?.requestSubmit();
        }
      }}
      rows={3}
      placeholder="Ask a question or describe what feels unclear…"
      className="min-h-24 w-full resize-none bg-transparent px-5 pt-4 text-sm text-foreground outline-none placeholder:text-muted-foreground"
    />
  );
}

export function PromptInputFooter({ children }: { children: ReactNode }) {
  return <div className="flex items-center justify-between gap-3 px-3 pb-3">{children}</div>;
}

export function PromptInputSubmit({
  status,
  onStop,
  disabled,
}: {
  status: string;
  onStop?: () => void;
  disabled?: boolean;
}) {
  const active = status === "submitted" || status === "streaming";
  return (
    <Button
      type={active ? "button" : "submit"}
      size="icon"
      onClick={active ? onStop : undefined}
      disabled={disabled && !active}
      className="rounded-xl"
      aria-label={active ? "Stop response" : "Send message"}
    >
      {active ? <Square className="size-3.5 fill-current" /> : <ArrowUp />}
    </Button>
  );
}
