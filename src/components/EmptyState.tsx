import { BarChart3 } from "lucide-react";

interface EmptyStateProps {
  message?: string;
}

export function EmptyState({ message = "No suggestions available" }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
      <BarChart3 className="h-16 w-16 mb-4 opacity-30" />
      <p className="text-lg font-medium">{message}</p>
      <p className="text-sm mt-1">Run the agent to generate trading suggestions</p>
    </div>
  );
}
