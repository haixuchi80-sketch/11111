
const OLLAMA_HOST = "http://localhost:11434";
const OLLAMA_MODEL = "llama3.1:8b";

async function callOllama(prompt: string, systemInstruction?: string) {
  try {
    const messages = [];
    if (systemInstruction) {
      messages.push({ role: "system", content: systemInstruction });
    }
    messages.push({ role: "user", content: prompt });

    console.log("Calling Ollama at", `${OLLAMA_HOST}/api/chat`);
    console.log("Model:", OLLAMA_MODEL);
    console.log("Messages:", messages);

    const response = await fetch(`${OLLAMA_HOST}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        messages,
        stream: false,
        options: {
          temperature: 0.7
        }
      })
    });

    console.log("Response status:", response.status);
    
    if (!response.ok) {
      throw new Error(`Ollama error: ${response.status}`);
    }

    const data = await response.json();
    console.log("Response data:", data);
    
    return data.message?.content;
  } catch (error) {
    console.error("Ollama call failed:", error);
    throw error;
  }
}

console.log("Testing Ollama...");
callOllama("Hello!")
  .then(result => console.log("Success!", result))
  .catch(err => console.error("Failed!", err));
