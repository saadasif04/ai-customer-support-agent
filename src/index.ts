
import "dotenv/config";
import { GoogleGenAI, Type, type Tool } from "@google/genai";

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

  const response = await ai.models.generateContent({
    model,
    contents: "Where is my order 12345?",
    config: {
      tools,
    },
  });

  console.log("Function calls:", response.functionCalls);
  console.log("Response:", response);
  console.log("Text response:", response.text);
}

main().catch(console.error);
