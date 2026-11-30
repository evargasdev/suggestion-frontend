"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { getActiveSurvey } from "@/lib/api/evaluations";
import type { SurveyResponse } from "@/lib/api/evaluations";

interface ActiveSurveyState {
  survey: SurveyResponse | null;
  isLoading: boolean;
  error: string | null;
}

interface ActiveSurveyResult extends ActiveSurveyState {
  retry: () => void;
}

export function useActiveSurvey(): ActiveSurveyResult {
  const mounted = useRef(false);
  const [state, setState] = useState<ActiveSurveyState>({
    survey: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const loadSurvey = useCallback(async () => {
    try {
      const survey = await getActiveSurvey();
      if (mounted.current) {
        setState({ survey, isLoading: false, error: null });
      }
    } catch (error: unknown) {
      if (mounted.current) {
        setState({
          survey: null,
          isLoading: false,
          error:
            error instanceof Error
              ? error.message
              : "No fue posible cargar la encuesta.",
        });
      }
    }
  }, []);

  const retry = useCallback(() => {
    setState((current) => ({ ...current, isLoading: true, error: null }));
    void loadSurvey();
  }, [loadSurvey]);

  useEffect(() => {
    void Promise.resolve().then(loadSurvey);
  }, [loadSurvey]);

  return { ...state, retry };
}
