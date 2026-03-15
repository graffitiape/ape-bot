import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Suggestion } from "@/types";

interface SymbolHeaderProps {
  symbol: string;
  direction: Suggestion["direction"];
  assetType: Suggestion["asset_type"];
}

const directionIcons = {
  bullish: TrendingUp,
  bearish: TrendingDown,
  neutral: Minus,
};

const directionColors = {
  bullish: "text-bullish",
  bearish: "text-bearish",
  neutral: "text-neutral",
};

export function SymbolHeader({ symbol, direction, assetType }: SymbolHeaderProps) {
  const Icon = directionIcons[direction];

  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-lg font-bold tracking-tight">{symbol}</span>
      <Icon className={`h-5 w-5 ${directionColors[direction]}`} />
      <Badge variant="outline" className="text-[10px] uppercase font-mono">
        {assetType}
      </Badge>
    </div>
  );
}
