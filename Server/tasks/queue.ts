import { CloudTasksClient } from '@google-cloud/tasks';

import * as clientKey from '@/client-key.js';
import * as environment from '@/environment.js';

export type Run = 'kinetic-light';

export type RunPayload = Record<string, unknown>;

// Long enough for the sheet reader's three minutes and the two model calls after it.
const DEADLINE_SECONDS = 600;

let client: CloudTasksClient | null = null;

function queueConfig() {
  const queue = process.env.RUNS_QUEUE;
  const url = process.env.RUNS_URL;

  return queue && url ? { queue, url } : null;
}

export function queued(): boolean {
  return queueConfig() !== null;
}

/**
 * Starts work that carries on after the request that asked for it. With a
 * queue configured, Cloud Tasks calls `/internal/runs/<run>` and the work runs
 * inside that request, so Cloud Run keeps a CPU on it. Without one, as in local
 * development, it runs in this process.
 */
export async function later(
  run: Run,
  payload: RunPayload,
  here: () => Promise<void>
): Promise<void> {
  const config = queueConfig();

  if (!config) {
    here().catch((error: Error) => {
      console.error(`[Runs] ${run} failed: ${error.message}`);
    });
    return;
  }

  client ??= new CloudTasksClient();

  await client.createTask({
    parent: config.queue,
    task: {
      dispatchDeadline: { seconds: DEADLINE_SECONDS },
      httpRequest: {
        httpMethod: 'POST',
        url: `${config.url}/internal/runs/${run}`,
        headers: {
          'Content-Type': 'application/json',
          [clientKey.HEADER]: environment.KICL_CLIENT_KEY,
        },
        body: Buffer.from(JSON.stringify(payload)).toString('base64'),
      },
    },
  });
}
