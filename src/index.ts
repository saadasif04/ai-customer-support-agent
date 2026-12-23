import { runAgent } from "./agent/agent.js";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

async function main() {
  const rl = createInterface({ input, output });

  console.log("Customer Support AI Agent");
  console.log("Type 'exit' to quit.\n");

  try {
    while (true) {
      const prompt = await rl.question("You: ");

      if (prompt.trim().toLowerCase() === "exit") {
        console.log("Goodbye!");
        break;
      }

      if (!prompt.trim()) {
        continue;
      }

      const answer = await runAgent(prompt);

      console.log("\nAI Agent:", answer, "\n");
    }
  } finally {
    rl.close();
  }
}

main().catch(console.error);