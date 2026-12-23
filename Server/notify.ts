import * as pubsub from '@google-cloud/pubsub';

import * as clientKey from '@/client-key.js';
import * as environment from '@/environment.js';
import type { ReadingResult } from '@/kinetic-light/result.js';

type Level = 'confirm' | 'error' | 'info';

export interface NotificationText {
  key: string;
  values: Record<string, unknown>;
}

interface Words {
  title: NotificationText;
  message: NotificationText;
}

const TOPIC = process.env.NOTIFICATIONS_TOPIC;
const LOCAL_URL = process.env.NOTIFICATIONS_URL;
const NAMESPACE = 'kinetic-light';
const COLLECTION = 'kinetic_light_readings';

const LOOKS: Record<string, { level: Level; running: boolean }> = {
  notification_failed_no_music: { level: 'error', running: false },
  notification_failed_unavailable: { level: 'error', running: false },
  notification_ready: { level: 'confirm', running: false },
  notification_found_chords: { level: 'info', running: true },
  notification_found_notes: { level: 'info', running: true },
  notification_progress_chords: { level: 'info', running: true },
  notification_progress_notes: { level: 'info', running: true },
};

let topic: pubsub.Topic | undefined;

export function text(
  key: NotificationText['key'],
  values: NotificationText['values'] = {}
): NotificationText {
  return { key, values };
}

async function send(notice: Record<string, unknown>): Promise<void> {
  try {
    if (TOPIC) {
      topic ??= new pubsub.PubSub().topic(TOPIC);
      await topic.publishMessage({ json: notice });
      return;
    }

    // Locally, what Pub/Sub would push, straight to a local notifications service.
    if (LOCAL_URL) {
      await fetch(`${LOCAL_URL}/internal/notices`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          [clientKey.HEADER]: environment.KICL_CLIENT_KEY,
        },
        body: JSON.stringify({
          message: {
            data: Buffer.from(JSON.stringify(notice)).toString('base64'),
          },
        }),
      });
    }
  } catch (error) {
    // A notification is a courtesy; the work it reports carries on without it.
    console.error('[Notifications] could not send a notice', error);
  }
}

function step({ id }: ReadingResult, { title, message }: Words, at: Date) {
  const context =
    typeof message.values.context === 'string'
      ? `_${message.values.context}`
      : '';

  return {
    source: `${COLLECTION}/${id}`,
    at: at.toISOString(),
    path: `/${id}`,
    ...(LOOKS[`${message.key}${context}`] ?? { level: 'info', running: false }),
    namespace: NAMESPACE,
    title,
    message,
  };
}

export async function owner(
  ownerGUID: NonNullable<ReadingResult['ownerGUID']>,
  reading: ReadingResult,
  words: Words,
  at = new Date()
) {
  await send({ owner: ownerGUID, ...step(reading, words, at) });
}
