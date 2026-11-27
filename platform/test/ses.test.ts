import assert from "node:assert/strict";
import { test } from "node:test";
import { sesAdapter } from "../src/ses.js";
import { SESv2Client } from "@aws-sdk/client-sesv2";
test("SES adapter preserves content and headers and holds uncertain sends", async () => {
  const original = SESv2Client.prototype.send;
  const job = {
    id: "test-message",
    stream: "marketing",
    sender: "sender@example.test",
    recipient: "reader@example.test",
    subject: "Subject",
    content: "Body",
    headers: { "List-Unsubscribe": "<https://example.test/unsubscribe>" },
  };
  try {
    let calls = 0;
    SESv2Client.prototype.send = (async (command: {
      input: Record<string, unknown>;
    }) => {
      calls++;
      assert.equal(command.input.FromEmailAddress, job.sender);
      assert.match(JSON.stringify(command.input.Content), /List-Unsubscribe/);
      return { MessageId: "provider-id" };
    }) as typeof original;
    assert.equal(
      await sesAdapter("us-east-1", "fixture", "fixture")(job),
      "accepted",
    );
    assert.equal(calls, 1);
    SESv2Client.prototype.send = (async () => {
      throw new Error("Timeout");
    }) as typeof original;
    assert.equal(
      await sesAdapter("us-east-1", "fixture", "fixture")(job),
      "uncertain",
    );
  } finally {
    SESv2Client.prototype.send = original;
  }
});
