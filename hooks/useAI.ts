// hooks/useAI.ts
import { useMutation } from "@tanstack/react-query";
import { aiModel } from "../lib/ai";

export function useAI() {
  const askAI = useMutation({
    mutationFn: async (prompt: string) => {
      const response = await aiModel.generateContent(prompt);

      const text = response.response.text();
      return text;
    },
  });

  return {
    askAI: askAI.mutateAsync,
    isLoading: askAI.isPending,
  };
}
