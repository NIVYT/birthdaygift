function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}

async function constantTimeEqual(a, b) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.generateKey(
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const [sigA, sigB] = await Promise.all([
    crypto.subtle.sign("HMAC", key, encoder.encode(a)),
    crypto.subtle.sign("HMAC", key, encoder.encode(b)),
  ]);
  const bytesA = new Uint8Array(sigA);
  const bytesB = new Uint8Array(sigB);
  let diff = 0;
  for (let i = 0; i < bytesA.length; i++) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const expectedPassword = (env.GIFT_PASSWORD || "").trim();
  const giftKey = (env.DOOM_ETERNAL_KEY || "").trim();

  if (!expectedPassword || !giftKey) {
    return jsonResponse(
      {
        ok: false,
        error: "Gift vault is not configured yet. Ask Nived to check Cloudflare environment variables.",
      },
      500
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request payload." }, 400);
  }

  const submitted = typeof body?.password === "string" ? body.password.trim() : "";
  if (!submitted) {
    return jsonResponse({ ok: false, error: "Enter the passcode first!" }, 400);
  }

  const matches = await constantTimeEqual(submitted, expectedPassword);
  if (!matches) {
    return jsonResponse(
      { ok: false, error: "Wrong passcode — check what Nived sent you!" },
      401
    );
  }

  return jsonResponse({ ok: true, key: giftKey }, 200);
}
