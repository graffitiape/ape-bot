import { Badge } from "@/components/ui/badge";
import type { Suggestion } from "@/types";

interface SentimentBadgeProps {
  direction: Suggestion["direction"];
}

const styles = {
  bullish: "bg-bullish-muted text-bullish border-bullish/30",
  bearish: "bg-bearish-muted text-bearish border-bearish/30",
  neutral: "bg-neutral-muted text-neutral border-neutral/30",
};

export function SentimentBadge({ direction }: SentimentBadgeProps) {
  return (
    <Badge variant="outline" className={`capitalize font-medium ${styles[direction]}`}>
      {direction}
    </Badge>
  );
}
