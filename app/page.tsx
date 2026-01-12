"use client";

import { useState } from "react";
import { Send, Loader2 } from "lucide-react";

export default function Home() {
  const [inputPrompt, setInputPrompt] = useState("Write a poem about the sea.");
  const [output, setOutput] = useState(
    "Your generated text will appear here. Click 'Generate' to begin!"
  );
  const [isLoading, setIsLoading] = useState(false);

  const generateText = async () => {
    if (!inputPrompt.trim() || isLoading) return;
    setIsLoading(true);
    setOutput("Generating content...");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ body: inputPrompt }),
      });

      const data = await response.json();

      if (response.ok) {
        setOutput(data.output);
      } else {
        setOutput("Error: " + (data.error || "Failed to generate content."));
      }
    } catch (error) {
      console.error("Error during fetch:", error);
      setOutput("Error: Failed to generate content.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-zinc-900 p-4">
      <main className="w-full max-w-2xl bg-white dark:bg-zinc-800 rounded-xl shadow-2xl p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center ">
          Gemini Next.js Text Generator
        </h1>

        {/* Input Area */}
        <div className="mb-6">
          <label
            htmlFor="prompt-input"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Enter your prompt:
          </label>
          <textarea
            id="prompt-input"
            className="w-full p-3 border border-gray-300 dark:border-zinc-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white"
            rows={4}
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Type your prompt here..."
            disabled={isLoading}
          />
        </div>
        {/* Generate Button */}
        <button
          onClick={generateText}
          disabled={isLoading || !inputPrompt.trim()}
          className={`w-full flex items-center justify-center space-x-2 px-4 py-3 text-lg font-semibold rounded-lg transition duration-300 ease-in-out shadow-md
  ${
    isLoading
      ? "bg-blue-400 dark:bg-blue-600 text-white cursor-not-allowed"
      : "bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white transform hover:scale-[1.01]"
  }
`}
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin h-5 w-5" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Send className="h-5 w-5" />
              <span>Generate Content</span>
            </>
          )}
        </button>
        {/* Output Area */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 border-b pb-2 border-gray-200 dark:border-zinc-700">
            Generated Output
          </h2>
          <div className="min-h-32 p-4 bg-gray-100 dark:bg-zinc-700 rounded-lg text-gray-800 dark:text-gray-200 whitespace-pre-wrap shadow-inner">
            {output}
          </div>
        </div>
      </main>
    </div>
  );
}
