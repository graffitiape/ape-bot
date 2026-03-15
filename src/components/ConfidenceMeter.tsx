import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { Suggestion } from "@/types";

interface ConfidenceMeterProps {
  confidence: Suggestion["confidence"];
}

const levels = { low: 1, medium: 2, high: 3 };

export function ConfidenceMeter({ confidence }: ConfidenceMeterProps) {
  const filled = levels[confidence];

  return (
    <Tooltip>
      <TooltipTrigger className="flex items-center gap-1 cursor-default" render={<div />}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full transition-colors ${
              i <= filled ? "bg-terminal-accent" : "bg-muted"
            }`}
          />
        ))}
      </TooltipTrigger>
      <TooltipContent>
        <p className="text-xs capitalize">{confidence} confidence</p>
      </TooltipContent>
    </Tooltip>
  );
}
