import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";
import type { Adapter } from "./delivery.js";
export function sesAdapter(
  region: string,
  accessKey: string,
  secretKey: string,
  sessionToken?: string,
): Adapter {
  const client = new SESv2Client({
    region,
    credentials: {
      accessKeyId: accessKey,
      secretAccessKey: secretKey,
      sessionToken,
    },
    maxAttempts: 1,
    requestHandler: { requestTimeout: 10000 },
  });
  return async (job) => {
    try {
      await client.send(
        new SendEmailCommand({
          FromEmailAddress: job.sender,
          Destination: { ToAddresses: [job.recipient] },
          Content: {
            Simple: {
              Subject: { Data: job.subject, Charset: "UTF-8" },
              Body: { Text: { Data: job.content, Charset: "UTF-8" } },
              Headers: Object.entries(job.headers ?? {}).map(
                ([Name, Value]) => ({ Name, Value }),
              ),
            },
          },
          EmailTags: [
            { Name: "leadivor_message", Value: job.id },
            { Name: "stream", Value: job.stream },
          ],
          ...(process.env.SES_CONFIGURATION_SET
            ? { ConfigurationSetName: process.env.SES_CONFIGURATION_SET }
            : {}),
        }),
      );
      return "accepted";
    } catch (error) {
      const status = (error as { $metadata?: { httpStatusCode?: number } })
        .$metadata?.httpStatusCode;
      return status && [400, 401, 403, 404, 422].includes(status)
        ? "failed"
        : "uncertain";
    }
  };
}
