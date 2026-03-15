import { useState, useEffect, useRef, useCallback } from "react";
import type { SuggestionsData } from "@/types";

export function useSuggestions() {
  const [dates, setDates] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<SuggestionsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cache = useRef(new Map<string, SuggestionsData>());

  useEffect(() => {
    async function loadDates() {
      try {
        const res = await fetch("/api/suggestions");
        const data = await res.json();
        setDates(data.dates || []);
      } catch {
        setError("Failed to load available dates");
      }
    }
    loadDates();
  }, []);

  useEffect(() => {
    if (dates.length > 0 && !selectedDate) {
      setSelectedDate(dates[0]);
    }
  }, [dates, selectedDate]);

  const fetchSuggestions = useCallback(async (date: string) => {
    if (cache.current.has(date)) {
      setSuggestions(cache.current.get(date)!);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/suggestions/${date}`);
      if (!res.ok) throw new Error("Not found");
      const data: SuggestionsData = await res.json();
      cache.current.set(date, data);
      setSuggestions(data);
    } catch {
      setError(`No suggestions available for ${date}`);
      setSuggestions(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedDate) {
      fetchSuggestions(selectedDate);
    }
  }, [selectedDate, fetchSuggestions]);

  return { suggestions, dates, isLoading, error, selectedDate, setSelectedDate };
}
