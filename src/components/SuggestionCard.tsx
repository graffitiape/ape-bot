import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SymbolHeader } from "./SymbolHeader";
import { SentimentBadge } from "./SentimentBadge";
import { ConfidenceMeter } from "./ConfidenceMeter";
import { ReasoningAccordion } from "./ReasoningAccordion";
import type { Suggestion } from "@/types";

interface SuggestionCardProps {
  suggestion: Suggestion;
  index: number;
}

const borderColors = {
  bullish: "border-l-bullish",
  bearish: "border-l-bearish",
  neutral: "border-l-neutral",
};

export function SuggestionCard({ suggestion, index }: SuggestionCardProps) {
  const s = suggestion;

  return (
    <Card
      className={`border-l-4 ${borderColors[s.direction]} bg-card hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200`}
      style={{ animation: `card-enter 0.4s ease-out both`, animationDelay: `${index * 80}ms` }}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <SymbolHeader symbol={s.symbol} direction={s.direction} assetType={s.asset_type} />
          <div className="flex items-center gap-2">
            <ConfidenceMeter confidence={s.confidence} />
            <SentimentBadge direction={s.direction} />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Price + Timeframe */}
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-2xl font-bold tabular-nums">
            {s.asset_type === "forex" ? s.current_price.toFixed(4) : `$${s.current_price.toFixed(2)}`}
          </span>
          <Badge variant="secondary" className="text-xs font-mono capitalize">
            {s.timeframe}
          </Badge>
        </div>

        {/* Key levels */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="space-y-1">
            <span className="text-muted-foreground font-medium">Support</span>
            <div className="flex gap-1.5 flex-wrap">
              {s.key_levels.support.map((level) => (
                <span key={level} className="font-mono text-bullish bg-bullish-muted px-1.5 py-0.5 rounded">
                  {s.asset_type === "forex" ? level.toFixed(4) : level.toFixed(2)}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-muted-foreground font-medium">Resistance</span>
            <div className="flex gap-1.5 flex-wrap">
              {s.key_levels.resistance.map((level) => (
                <span key={level} className="font-mono text-bearish bg-bearish-muted px-1.5 py-0.5 rounded">
                  {s.asset_type === "forex" ? level.toFixed(4) : level.toFixed(2)}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Suggested action */}
        <div className="rounded-md bg-muted/50 px-3 py-2">
          <p className="text-sm">{s.suggested_action}</p>
        </div>

        <Separator className="opacity-50" />

        {/* Reasoning accordion */}
        <ReasoningAccordion reasoning={s.reasoning} newsSources={s.news_sources} />
      </CardContent>
    </Card>
  );
}
