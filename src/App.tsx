import { useState } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle } from "lucide-react";
import { Layout } from "@/components/Layout";
import { SuggestionCard } from "@/components/SuggestionCard";
import { EmptyState } from "@/components/EmptyState";
import { useSuggestions } from "@/hooks/useSuggestions";
import type { Suggestion } from "@/types";

type Filter = "all" | "stock" | "forex";

function App() {
  const { suggestions, dates, isLoading, error, selectedDate, setSelectedDate } = useSuggestions();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered: Suggestion[] =
    suggestions?.suggestions?.filter((s) => filter === "all" || s.asset_type === filter) ?? [];

  return (
    <TooltipProvider>
      <Layout
        dates={dates}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        generatedAt={suggestions?.generated_at}
      >
        {/* Market overview */}
        {suggestions?.market_overview && (
          <div className="mb-6 rounded-lg bg-muted/30 border border-border px-4 py-3">
            <p className="text-sm text-muted-foreground leading-relaxed">{suggestions.market_overview}</p>
          </div>
        )}

        {/* Filter tabs */}
        <div className="mb-6">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
            <TabsList>
              <TabsTrigger value="all" className="font-mono text-xs">
                All
              </TabsTrigger>
              <TabsTrigger value="stock" className="font-mono text-xs">
                Stocks
              </TabsTrigger>
              <TabsTrigger value="forex" className="font-mono text-xs">
                Forex
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-[320px] rounded-xl" />
            ))}
          </div>
        ) : error ? (
          <EmptyState message={error} />
        ) : filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((s, i) => (
              <SuggestionCard key={s.symbol} suggestion={s} index={i} />
            ))}
          </div>
        )}

        {/* Disclaimer */}
        {suggestions?.disclaimer && (
          <div className="mt-8 rounded-lg border border-border bg-muted/20 px-4 py-3 flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-neutral" />
            <p className="text-xs text-muted-foreground leading-relaxed">{suggestions.disclaimer}</p>
          </div>
        )}
      </Layout>
    </TooltipProvider>
  );
}

export default App;
