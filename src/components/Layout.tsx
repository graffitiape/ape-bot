import type { ReactNode } from "react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { DaySidebar } from "./DaySidebar";
import { ApeIcon } from "./ApeIcon";

interface LayoutProps {
  children: ReactNode;
  dates: string[];
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
  generatedAt?: string;
}

export function Layout({ children, dates, selectedDate, onSelectDate, generatedAt }: LayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="hidden md:flex w-[240px] flex-col border-r border-border bg-sidebar">
        <div className="flex items-center gap-2 px-4 py-4">
          <ApeIcon className="h-5 w-5 text-terminal-accent" />
          <span className="font-mono text-sm font-bold tracking-tight text-foreground">APE-BOT</span>
        </div>
        <Separator />
        <ScrollArea className="flex-1">
          <DaySidebar dates={dates} selectedDate={selectedDate} onSelectDate={onSelectDate} />
        </ScrollArea>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between border-b border-border px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="md:hidden flex items-center gap-2 mr-3">
              <ApeIcon className="h-5 w-5 text-terminal-accent" />
              <span className="font-mono text-sm font-bold">APE-BOT</span>
            </div>
            <h1 className="text-lg font-semibold tracking-tight">AI Market Pulse</h1>
          </div>
          {generatedAt && (
            <span className="text-xs text-muted-foreground font-mono">
              Updated {new Date(generatedAt).toLocaleString()}
            </span>
          )}
        </header>

        {/* Mobile date selector */}
        <div className="md:hidden border-b border-border px-4 py-2 overflow-x-auto">
          <div className="flex gap-2">
            {dates.map((date) => (
              <button
                key={date}
                onClick={() => onSelectDate(date)}
                className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-mono transition-colors ${
                  date === selectedDate
                    ? "bg-terminal-accent text-white"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {date}
              </button>
            ))}
          </div>
        </div>

        <ScrollArea className="flex-1 overflow-hidden">
          <div className="p-6">{children}</div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </main>
    </div>
  );
}
