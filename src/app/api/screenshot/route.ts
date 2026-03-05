export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if (!url) {
    return Response.json({ error: "URL is required" }, { status: 400 });
  }

  try {
    const apiUrl = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false`;
    const response = await fetch(apiUrl, { signal: AbortSignal.timeout(20000) });

    if (!response.ok) {
      return Response.json({ screenshotUrl: null });
    }

    const data = await response.json();
    const screenshotUrl = data?.data?.screenshot?.url ?? null;
    const screenshotSize = data?.data?.screenshot?.size ?? 0;

    // Blank/white page screenshots are typically very small (< 20KB)
    // A real page with content is usually 50KB+
    if (screenshotSize < 25000) {
      return Response.json({ screenshotUrl: null });
    }

    return Response.json({ screenshotUrl });
  } catch {
    return Response.json({ screenshotUrl: null });
  }
}
