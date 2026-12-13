import { googleAI } from "@genkit-ai/google-genai";

import { genkit, z } from "genkit";

export const ai = genkit({
  plugins: [googleAI()],
  model: googleAI.model("gemini-3.5-flash"),
});

export const explainerInputSchema = z.object({
  topic: z.string().min(3),
});

export const explainerOutputSchema = z.object({ explanation: z.string() });

const systemPrompt = (topic: string) =>
  `You are an excellent teacher of software engineering concepts. Explain ${topic} to me like I'm a junior software engineer using analogies that I can relate to and understand.`;

export const explainerFlow = ai.defineFlow(
  {
    name: "explainerFlow",
    inputSchema: explainerInputSchema,
    outputSchema: explainerOutputSchema,
  },
  async ({ topic }) => {
    const { text } = await ai.generate({
      system: [{ text: systemPrompt(topic) }],
      prompt: [{ text: `Topic: ${topic}` }],
    });
    return { explanation: text };
  },
);
