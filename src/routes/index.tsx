import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import {
  AreaChart,
  BookOpen,
  Bot,
  ChevronRight,
  Clock3,
  Code2,
  FlaskConical,
  GraduationCap,
  Leaf,
  Menu,
  PanelLeftClose,
  Pi,
  Target,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pathwise | Structured AI Learning" },
      {
        name: "description",
        content:
          "Follow structured learning pathways and get patient, personalized help from an AI tutor.",
      },
      { property: "og:title", content: "Pathwise | Structured AI Learning" },
      {
        property: "og:description",
        content:
          "Follow structured learning pathways and get patient, personalized help from an AI tutor.",
      },
    ],
  }),
  component: Index,
});

const subjects = ["Computer Science", "Mathematics", "Environmental Science"];
const modules = [
  {
    title: "Computer Science",
    icon: Code2,
    progress: 72,
    modules: "9 of 12 modules",
    next: "Data structures",
  },
  {
    title: "Mathematics",
    icon: Pi,
    progress: 48,
    modules: "6 of 14 modules",
    next: "Quadratic functions",
  },
  {
    title: "Environmental Science",
    icon: Leaf,
    progress: 31,
    modules: "4 of 13 modules",
    next: "Carbon cycles",
  },
];
const STORAGE_KEY = "pathwise-conversation-v1";

function Index() {
  const [view, setView] = useState<"dashboard" | "tutor">("dashboard");
  const [subject, setSubject] = useState(subjects[0]);
  const [difficulty, setDifficulty] = useState("Beginner");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="flex h-16 items-center justify-between border-b border-border px-5 lg:px-8">
        <button
          type="button"
          onClick={() => setView("dashboard")}
          className="flex items-center gap-3"
          aria-label="Open dashboard"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="size-5" />
          </span>
          <span className="font-display text-xl font-semibold">Pathwise</span>
        </button>
        <nav className="flex items-center gap-2" aria-label="Primary navigation">
          <Button
            variant={view === "dashboard" ? "secondary" : "ghost"}
            onClick={() => setView("dashboard")}
          >
            Dashboard
          </Button>
          <Button onClick={() => setView("tutor")}>
            <Bot /> AI Tutor
          </Button>
        </nav>
      </header>
      {view === "dashboard" ? (
        <Dashboard
          onOpenTutor={(nextSubject) => {
            setSubject(nextSubject);
            setView("tutor");
          }}
        />
      ) : (
        <Tutor
          subject={subject}
          setSubject={setSubject}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
      )}
    </main>
  );
}

function Dashboard({ onOpenTutor }: { onOpenTutor: (subject: string) => void }) {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <section className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Monday, 14 June
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">
            Good morning, Alex.
            <br />
            What will you understand today?
          </h1>
        </div>
        <Button size="lg" onClick={() => onOpenTutor("Computer Science")}>
          Continue learning <ChevronRight />
        </Button>
      </section>
      <section
        className="mb-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4"
        aria-label="Learning metrics"
      >
        {[
          { icon: Clock3, label: "Focused time", value: "18.4h", note: "+2.8h this week" },
          { icon: Target, label: "Topics mastered", value: "24", note: "3 newly mastered" },
          { icon: TrendingUp, label: "Weekly progress", value: "+16%", note: "Ahead of your pace" },
          { icon: AreaChart, label: "Current streak", value: "8 days", note: "Personal best: 12" },
        ].map((metric) => (
          <div key={metric.label} className="bg-card p-5">
            <metric.icon className="mb-8 size-5 text-primary" />
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {metric.label}
            </p>
            <p className="mt-1 font-display text-3xl font-semibold">{metric.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{metric.note}</p>
          </div>
        ))}
      </section>
      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Your syllabus
            </p>
            <h2 className="mt-1 text-3xl font-semibold">Structured pathways</h2>
          </div>
          <p className="hidden max-w-sm text-right text-sm text-muted-foreground md:block">
            Small modules, clear milestones, and a tutor ready whenever a concept needs another
            angle.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {modules.map((module, index) => (
            <article
              key={module.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-transform hover:-translate-y-1"
            >
              <div className="mb-10 flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary">
                  <module.icon />
                </span>
                <span className="text-xs font-semibold text-muted-foreground">0{index + 1}</span>
              </div>
              <h3 className="text-2xl font-semibold">{module.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">Next: {module.next}</p>
              <div className="mt-8">
                <div className="mb-2 flex justify-between text-xs">
                  <span>{module.modules}</span>
                  <span className="font-bold">{module.progress}%</span>
                </div>
                <Progress value={module.progress} />
              </div>
              <Button
                variant="ghost"
                className="mt-5 w-full justify-between"
                onClick={() => onOpenTutor(module.title)}
              >
                Open pathway <ChevronRight />
              </Button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Tutor({
  subject,
  setSubject,
  difficulty,
  setDifficulty,
  sidebarOpen,
  setSidebarOpen,
}: {
  subject: string;
  setSubject: (value: string) => void;
  difficulty: string;
  setDifficulty: (value: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean) => void;
}) {
  const [initialMessages] = useState<UIMessage[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as UIMessage[];
    } catch {
      return [];
    }
  });
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { messages, sendMessage, status, stop, error, setMessages } = useChat({
    id: "pathwise-single-conversation",
    messages: initialMessages,
    transport: new DefaultChatTransport({ api: "/api/chat", body: { subject, difficulty } }),
    onFinish: () => inputRef.current?.focus(),
  });
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);
  useEffect(() => {
    inputRef.current?.focus();
  }, [subject]);
  const active = status === "submitted" || status === "streaming";
  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {sidebarOpen && (
        <aside className="hidden w-72 shrink-0 border-r border-border bg-card p-5 md:flex md:flex-col">
          <div className="mb-7 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Tutor settings
            </p>
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close tutor sidebar"
            >
              <PanelLeftClose />
            </Button>
          </div>
          <label className="mb-2 text-xs font-semibold">Subject</label>
          <Select value={subject} onValueChange={setSubject}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <label className="mb-2 mt-6 text-xs font-semibold">Difficulty</label>
          <div className="space-y-2">
            {["Beginner", "Intermediate", "Advanced"].map((level) => (
              <Button
                key={level}
                variant={difficulty === level ? "secondary" : "ghost"}
                className="w-full justify-start"
                onClick={() => setDifficulty(level)}
              >
                {level}
              </Button>
            ))}
          </div>
          <div className="mt-auto rounded-xl bg-secondary p-4">
            <BookOpen className="mb-3 size-5 text-primary" />
            <p className="text-sm font-semibold">One conversation</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Your learning history stays private in this browser.
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 px-0"
              onClick={() => {
                setMessages([]);
                localStorage.removeItem(STORAGE_KEY);
              }}
            >
              Clear history
            </Button>
          </div>
        </aside>
      )}
      <section className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 items-center gap-3 border-b border-border px-4">
          {!sidebarOpen && (
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open tutor sidebar"
            >
              <Menu />
            </Button>
          )}
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Bot className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold">{subject} Tutor</p>
            <p className="text-xs text-muted-foreground">{difficulty} · Socratic guidance</p>
          </div>
          <span className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-chart-2" /> Ready to learn
          </span>
        </div>
        <Conversation>
          <ConversationContent>
            {messages.length === 0 && (
              <ConversationEmptyState>
                <div className="max-w-lg text-center">
                  <span className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl bg-secondary text-primary">
                    <FlaskConical className="size-7" />
                  </span>
                  <h1 className="text-4xl font-semibold">Let’s make it click.</h1>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Ask about {subject.toLowerCase()}, share a problem you’re stuck on, or ask me to
                    quiz you. I’ll guide you without rushing to the answer.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {[
                      "Quiz my foundations",
                      "Explain with an analogy",
                      "Build me a study plan",
                    ].map((text) => (
                      <Button
                        key={text}
                        variant="outline"
                        size="sm"
                        onClick={() => sendMessage({ text })}
                      >
                        {text}
                      </Button>
                    ))}
                  </div>
                </div>
              </ConversationEmptyState>
            )}
            {messages.map((message) => (
              <Message key={message.id} from={message.role === "user" ? "user" : "assistant"}>
                <MessageContent from={message.role === "user" ? "user" : "assistant"}>
                  {message.parts.map((part, index) =>
                    part.type === "text" ? (
                      <MessageResponse key={index}>{part.text}</MessageResponse>
                    ) : null,
                  )}
                </MessageContent>
              </Message>
            ))}
            {status === "submitted" && (
              <Message from="assistant">
                <MessageContent from="assistant">
                  <Shimmer>Thinking through your question…</Shimmer>
                </MessageContent>
              </Message>
            )}
            {error && (
              <p className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
                {error.message}
              </p>
            )}
            <div id="latest-message" />
          </ConversationContent>
        </Conversation>
        <div className="border-t border-border bg-background px-4 py-4">
          <div className="mx-auto max-w-3xl">
            <PromptInput
              onSubmit={(text) => {
                sendMessage({ text });
                inputRef.current?.focus();
              }}
            >
              {({ value, setValue }) => (
                <>
                  <PromptInputTextarea
                    inputRef={inputRef}
                    value={value}
                    onChange={setValue}
                    disabled={active}
                  />
                  <PromptInputFooter>
                    <span className="px-2 text-xs text-muted-foreground">
                      Enter to send · Shift + Enter for a new line
                    </span>
                    <PromptInputSubmit status={status} onStop={stop} disabled={!value.trim()} />
                  </PromptInputFooter>
                </>
              )}
            </PromptInput>
          </div>
        </div>
      </section>
    </div>
  );
}
