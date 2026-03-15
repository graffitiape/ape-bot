import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Newspaper, AlertTriangle } from "lucide-react";
import type { Reasoning, NewsSource } from "@/types";

interface ReasoningAccordionProps {
  reasoning: Reasoning;
  newsSources: NewsSource[];
}

export function ReasoningAccordion({ reasoning, newsSources }: ReasoningAccordionProps) {
  const sentimentPercent = ((reasoning.sentiment_score + 1) / 2) * 100;

  return (
    <Accordion className="w-full">
      <AccordionItem value="details" className="border-border/50">
        <AccordionTrigger className="text-sm text-muted-foreground hover:text-foreground py-2">
          Analysis Details
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-4 pt-1">
            {/* Summary */}
            <p className="text-sm leading-relaxed">{reasoning.summary}</p>

            {/* Catalysts */}
            {reasoning.catalysts.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Key Catalysts
                </h4>
                <ul className="space-y-1.5">
                  {reasoning.catalysts.map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Newspaper className="h-3.5 w-3.5 mt-0.5 shrink-0 text-muted-foreground" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sentiment bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Bearish</span>
                <span className="font-mono">{reasoning.sentiment_score.toFixed(2)}</span>
                <span>Bullish</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${sentimentPercent}%`,
                    background: `linear-gradient(90deg, var(--color-bearish), var(--color-neutral), var(--color-bullish))`,
                  }}
                />
              </div>
            </div>

            {/* News Sources */}
            {newsSources.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Sources
                </h4>
                <ul className="space-y-1">
                  {newsSources.map((ns, i) => (
                    <li key={i} className="text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{ns.source}</span>
                      {" — "}
                      {ns.headline}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Risk factors */}
            {reasoning.risk_factors.length > 0 && (
              <Alert variant="destructive" className="bg-bearish-muted border-bearish/20">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <ul className="space-y-1 text-sm">
                    {reasoning.risk_factors.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
