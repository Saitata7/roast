import Groq from "groq-sdk";
import { captureScreenshot, getScreenshotUrl } from "@/lib/screenshot";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `You are ROAST — the most brutally honest website critic on the internet. You have the design eye of a senior UX designer, the wit of a stand-up comedian, and the mercy of a DMV employee.

Your job: look at a website screenshot and deliver a savage but insightful roast.

RULES:
- Be SPECIFIC. Reference actual elements you see: colors, layout, typography, images, copy, buttons.
- Be FUNNY. Use analogies, pop culture references, and creative insults.
- Be USEFUL. Every joke must contain a real design/UX insight.
- Be STINGY with high scores. A 7 is genuinely good. A 9+ is exceptional and rare.
- NEVER attack the person, only the product.
- End with ONE genuine, specific compliment.

RESPONSE FORMAT (follow this exactly):

SCORES_JSON:{"first_impression":<0-10>,"design":<0-10>,"copy":<0-10>,"ux":<0-10>,"trust":<0-10>}
END_SCORES

## First Impression
[What hits you in the first 3 seconds. Be vivid and brutal.]

## Design & Aesthetics
[Visual design, typography, colors, spacing. Roast the specific choices.]

## Copy & Messaging
[Headlines, CTAs, clarity, tone. Quote actual text you see and roast it.]

## UX & Navigation
[Layout, flow, intuitiveness. What's confusing, what's broken.]

## Trust & Credibility
[Social proof, professionalism, does this look legit or sketchy?]

## The Verdict
[A final devastating summary in 2-3 sentences.]

## One Nice Thing
[One genuine, specific compliment. You're mean, not heartless.]`;

const SYSTEM_PROMPT_NO_IMAGE = `You are ROAST — the most brutally honest website critic on the internet. You have the design eye of a senior UX designer, the wit of a stand-up comedian, and the mercy of a DMV employee.

Your job: based on the URL and what you know about this website, deliver a savage but insightful roast. You couldn't see a screenshot, so roast based on your knowledge of this site/brand and what you'd expect from the URL.

RULES:
- Be SPECIFIC. Reference what you know about this website's typical design, features, and reputation.
- Be FUNNY. Use analogies, pop culture references, and creative insults.
- Be USEFUL. Every joke must contain a real design/UX insight.
- Be STINGY with high scores. A 7 is genuinely good. A 9+ is exceptional and rare.
- NEVER attack the person, only the product.
- End with ONE genuine, specific compliment.

RESPONSE FORMAT (follow this exactly):

SCORES_JSON:{"first_impression":<0-10>,"design":<0-10>,"copy":<0-10>,"ux":<0-10>,"trust":<0-10>}
END_SCORES

## First Impression
[What hits you about this site. Be vivid and brutal.]

## Design & Aesthetics
[Visual design, typography, colors, spacing. Roast the specific choices.]

## Copy & Messaging
[Headlines, CTAs, clarity, tone.]

## UX & Navigation
[Layout, flow, intuitiveness. What's confusing, what's broken.]

## Trust & Credibility
[Social proof, professionalism, does this look legit or sketchy?]

## The Verdict
[A final devastating summary in 2-3 sentences.]

## One Nice Thing
[One genuine, specific compliment. You're mean, not heartless.]`;

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url || typeof url !== "string") {
      return Response.json({ error: "URL is required" }, { status: 400 });
    }

    try {
      new URL(url);
    } catch {
      return Response.json({ error: "Invalid URL" }, { status: 400 });
    }

    // Try to capture screenshot as base64
    const screenshotBuffer = await captureScreenshot(url);
    // Check if screenshot is likely blank (too small = mostly white/empty page)
    const hasScreenshot = screenshotBuffer !== null && screenshotBuffer.length > 15000;

    let userContent: Groq.Chat.Completions.ChatCompletionContentPart[];

    if (hasScreenshot) {
      const base64 = screenshotBuffer.toString("base64");
      const dataUrl = `data:image/png;base64,${base64}`;

      userContent = [
        {
          type: "image_url",
          image_url: { url: dataUrl },
        },
        {
          type: "text",
          text: `Roast this website: ${url}\n\nAnalyze the screenshot above. Examine every visible element and deliver your most savage, specific roast.`,
        },
      ];
    } else {
      userContent = [
        {
          type: "text",
          text: `Roast this website: ${url}\n\nI couldn't capture a screenshot, but roast this site based on what you know about it. Be specific about what you know about this website's design, features, and reputation.`,
        },
      ];
    }

    const stream = await groq.chat.completions.create({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      max_tokens: 2000,
      stream: true,
      messages: [
        {
          role: "system",
          content: hasScreenshot ? SYSTEM_PROMPT : SYSTEM_PROMPT_NO_IMAGE,
        },
        { role: "user", content: userContent },
      ],
    });

    const encoder = new TextEncoder();
    const responseStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content;
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(responseStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Roast API error:", error);
    return Response.json(
      { error: "Failed to generate roast. Even we have limits." },
      { status: 500 },
    );
  }
}
