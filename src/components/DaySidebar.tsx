import { Button } from "@/components/ui/button";

interface DaySidebarProps {
  dates: string[];
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
}

export function DaySidebar({ dates, selectedDate, onSelectDate }: DaySidebarProps) {
  return (
    <div className="p-2 space-y-1">
      <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        History
      </p>
      {dates.map((date) => (
        <Button
          key={date}
          variant="ghost"
          onClick={() => onSelectDate(date)}
          className={`w-full justify-start font-mono text-sm gap-2 ${
            date === selectedDate ? "bg-terminal-accent/15 text-terminal-accent" : ""
          }`}
        >
          {date === selectedDate && (
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terminal-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-terminal-accent" />
            </span>
          )}
          {date}
        </Button>
      ))}
      {dates.length === 0 && (
        <p className="px-3 py-4 text-sm text-muted-foreground">No data available</p>
      )}
    </div>
  );
}
