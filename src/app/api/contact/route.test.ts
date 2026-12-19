import { describe, expect, it } from "vitest";

import { POST } from "./route";

function post(payload: string) {
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
    }),
  );
}

describe("contact API validation", () => {
  it("returns a stable error code for malformed JSON", async () => {
    const response = await post("{");

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: "invalid_payload",
    });
  });

  it("requires a name, email, and message", async () => {
    const response = await post(
      JSON.stringify({ name: "Francine", email: "hello@example.com" }),
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: "required_fields",
    });
  });

  it("rejects an invalid email before attempting delivery", async () => {
    const response = await post(
      JSON.stringify({
        name: "Francine",
        email: "not-an-email",
        message: "Hello",
      }),
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: "invalid_email",
    });
  });
});
