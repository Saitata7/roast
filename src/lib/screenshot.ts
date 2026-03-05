export function getScreenshotUrl(url: string): string {
  // Use microlink for display (client-side preview)
  const encoded = encodeURIComponent(url);
  return `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url`;
}

export async function getScreenshotDisplayUrl(url: string): Promise<string | null> {
  try {
    const response = await fetch(`/api/screenshot?url=${encodeURIComponent(url)}`);
    if (!response.ok) return null;
    const data = await response.json();
    return data?.screenshotUrl ?? null;
  } catch {
    return null;
  }
}

async function tryScreenshotService(url: string): Promise<Buffer | null> {
  // Try microlink API - returns JSON with screenshot URL
  try {
    const apiUrl = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false`;
    const response = await fetch(apiUrl, { signal: AbortSignal.timeout(20000) });

    if (!response.ok) return null;

    const data = await response.json();
    const screenshotUrl = data?.data?.screenshot?.url;
    if (!screenshotUrl) return null;

    const imgResponse = await fetch(screenshotUrl, { signal: AbortSignal.timeout(10000) });
    if (!imgResponse.ok) return null;

    const arrayBuffer = await imgResponse.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch {
    return null;
  }
}

async function tryThumbio(url: string): Promise<Buffer | null> {
  try {
    const encoded = encodeURIComponent(url);
    const thumbUrl = `https://image.thum.io/get/width/1280/crop/800/noanimate/${encoded}`;
    const response = await fetch(thumbUrl, { signal: AbortSignal.timeout(15000) });

    if (!response.ok) return null;

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Verify it's actually an image (not an error page)
    if (buffer.length < 5000) return null;

    return buffer;
  } catch {
    return null;
  }
}

export async function captureScreenshot(url: string): Promise<Buffer | null> {
  // Try microlink first, fallback to thum.io
  const result = await tryScreenshotService(url);
  if (result) return result;

  return tryThumbio(url);
}
