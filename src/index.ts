
import "dotenv/config";
import { GoogleGenAI, Type, type Tool } from "@google/genai";
import {
  getOrderDetails,
  getCustomerDetails,
} from "./tools.js";

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;

  if (apiKey === undefined || model === undefined) {
    throw new Error("Missing Gemini API configuration in .env");
  }

  const ai = new GoogleGenAI({ apiKey });

  const tools: Tool[] = [
    {
      functionDeclarations: [
        {
          name: "getOrderDetails",
          description:
            "Retrieve the status and expected delivery date of a customer's order using its order ID.",
          parameters: {
            type: Type.OBJECT,
            properties: {
              orderId: {
                type: Type.STRING,
                description: "The unique ID of the order.",
              },
            },
            required: ["orderId"],
          },
        },
        {
          name: "getCustomerDetails",
          description:
            "Retrieve a customer's profile information using their customer ID.",
          parameters: {
            type: Type.OBJECT,
            properties: {
              customerId: {
                type: Type.STRING,
                description: "The unique ID of the customer.",
              },
            },
            required: ["customerId"],
          },
        },
      ],
    },
  ];

  const prompt = "Where is my order 12345?";

  // Step 1: Ask Gemini to decide which function to call.
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: { tools },
  });

  const functionCalls = response.functionCalls;

  if (!functionCalls || functionCalls.length === 0) {
    console.log("Gemini:", response.text);
    return;
  }

  console.log("Function calls:", functionCalls);

  // Step 2: Execute the requested backend functions.
  const functionResponseParts = await Promise.all(
    functionCalls.map(async (call) => {
      if (!call.name) {
        throw new Error("Function call has no name.");
      }

      const args = call.args as Record<string, unknown>;
      let result: unknown;

      try {
        switch (call.name) {
          case "getOrderDetails": {
            if (typeof args.orderId !== "string") {
              throw new Error("Invalid order ID.");
            }

            result = await getOrderDetails(args.orderId);
            break;
          }

          case "getCustomerDetails": {
            if (typeof args.customerId !== "string") {
              throw new Error("Invalid customer ID.");
            }

            result = await getCustomerDetails(args.customerId);
            break;
          }

          default:
            throw new Error(`Unknown function: ${call.name}`);
        }

        if (result === null) {
          result = { error: "Requested record was not found." };
        }
      } catch (error) {
        result = {
          error:
            error instanceof Error
              ? error.message
              : "An unexpected error occurred.",
        };
      }

      console.log(`Executed ${call.name}:`, result);

      return {
        functionResponse: {
          name: call.name,
          response: { result },
        },
      };
    })
  );

  // Step 3: Send the function results back to Gemini.
  const modelContent = response.candidates?.[0]?.content;

  console.log('modalContet', modelContent)

  if (!modelContent) {
    throw new Error("Gemini did not return conversation content.");
  }

  const finalResponse = await ai.models.generateContent({
    model,
    contents: [
      { role: "user", parts: [{ text: prompt }] },
      modelContent,
      { role: "user", parts: functionResponseParts },
    ],
    config: { tools },
  });

  console.log('finalResponse', finalResponse)


  // Step 4: Print Gemini's final natural-language answer.
  console.log("\nFinal answer:", finalResponse.text);
}

main().catch(console.error);
