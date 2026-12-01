
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from "node:readline/promises";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("==============================");
console.log("AI EMAIL SPAM DETECTION SYSTEM");
console.log("==============================");
console.log("Type 'exit' to stop.\n");

async function chat() {

    while (true) {

        const userInput = await rl.question("Enter email: ");

        if (userInput.trim().toLowerCase() === "exit") {
            console.log("Bot: Goodbye!");
            break;
        }

        try {

            const interaction = await ai.interactions.create({

                model: "gemini-3.1-flash-lite",

                input: `You are an AI Email Spam Detection System.

Your task is to analyse the email provided by the user.

Classify the email into ONLY ONE category:

1. SPAM
2. PHISHING
3. LEGITIMATE

Analyse the following:
- Sender information
- Subject line
- Email content
- Suspicious links
- Urgency or threatening language
- Requests for passwords or personal information
- Suspicious attachments

IMPORTANT:
- Analyse the provided email directly.
- Never ask the user for additional information.
- If details are missing, mention that they are unavailable.
- Do not assume every unknown sender is malicious.

EMAIL TO ANALYSE:
${userInput}

Return the result in this exact format:

Email Classification:

Risk Level: Low/Medium/High

Reasons:
1.
2.
3.

Recommended Action:`

            });

            console.log("\nBot:", interaction.output_text);
            console.log("\n------------------------------\n");

        } catch (error) {
            console.log("Error:", error.message);
        }
    }

    rl.close();
}

chat();
