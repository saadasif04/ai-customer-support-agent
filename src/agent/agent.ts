import type { Content } from "@google/genai";

import { ai, model } from "../config/gemini.js";
import { toolDeclarations } from "../tools/toolDeclarations.js";
import { toolRegistry } from "../tools/toolRegistry.js";

const MAX_ITERATIONS = 5;

export async function runAgent(prompt: string): Promise<string> {
  const contents: Content[] = [
    {
      role: "user",
      parts: [{ text: prompt }],
    },
  ];

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    console.log(`\nAgent iteration: ${i + 1}`);

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        tools: toolDeclarations,
      },
    });

    const modelContent = response.candidates?.[0]?.content;

    if (!modelContent) {
      return response.text ?? "No response generated.";
    }

    // Preserve Gemini's response in the conversation history.
    contents.push(modelContent);

    const functionCalls = response.functionCalls ?? [];

    console.log(
  "Requested tools:",
  functionCalls.map(call => call.name)
);

    // No function calls means Gemini has produced its final answer.
    if (functionCalls.length === 0) {
      return response.text ?? "I couldn't generate a text response.";
    }

    // Execute all requested tools.
    const functionResponseParts = await Promise.all(
      functionCalls.map(async (call) => {
        const functionName = call.name ?? "unknown";
        const handler = toolRegistry[functionName];

        if (!handler) {
          return {
            functionResponse: {
              name: functionName,
              response: {
                error: `Unknown tool: ${functionName}`,
              },
            },
          };
        }

        try {
          const result = await handler(
            (call.args ?? {}) as Record<string, unknown>
          );

          return {
            functionResponse: {
              name: functionName,
              response: { result },
            },
          };
        } catch (error) {
          return {
            functionResponse: {
              name: functionName,
              response: {
                error:
                  error instanceof Error
                    ? error.message
                    : "Tool execution failed",
              },
            },
          };
        }
      })
    );

    // Send tool results back to Gemini.
    contents.push({
      role: "user",
      parts: functionResponseParts,
    });
  }

  return "Maximum agent iterations reached. Please try a more specific question.";
}