// lib/dummy-ai-provider.ts
import { Provider, type ProviderMetadata } from "ai";

export class DummyAIProvider implements Provider {
  private delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private async generateMockResponse(messages: any[]): Promise<string> {
    // Get the last user message
    const lastMessage = messages[messages.length - 1];
    const userContent = lastMessage.content || "";

    // Generate different dummy responses based on content
    if (userContent.toLowerCase().includes("hello")) {
      return "Hello there! I am a dummy AI assistant. How can I help you today?";
    } else if (userContent.toLowerCase().includes("help")) {
      return "I am a dummy assistant. In a real implementation, I would be connected to an actual AI model. For now, I can only respond with pre-defined messages.";
    } else if (userContent.toLowerCase().includes("weather")) {
      return "I'm a dummy assistant and cannot check the actual weather. In a real implementation, I could be connected to a weather API.";
    } else {
      return `This is a dummy response to your message: "${userContent}". In a real implementation, this would come from an actual AI model.`;
    }
  }

  // Stream the response one character at a time to simulate real AI streaming
  async *streamResponse(text: string) {
    let buffer = "";
    for (const char of text) {
      buffer += char;
      yield buffer;

      // Add a small random delay to simulate typing
      await this.delay(Math.random() * 50 + 20);
    }
  }

  async generate(options: any): Promise<ProviderRe> {
    const { messages } = options;

    const text = await this.generateMockResponse(messages);

    // Return a readable stream that emits the response character by character
    const stream = new ReadableStream({
      async start(controller) {
        const generator = await new DummyAIProvider().streamResponse(text);

        for await (const chunk of generator) {
          controller.enqueue(new TextEncoder().encode(chunk));

          // Simulate network delay
          await new Promise((resolve) => setTimeout(resolve, 50));
        }

        controller.close();
      },
    });

    return {
      text,
      stream,
    };
  }
}
