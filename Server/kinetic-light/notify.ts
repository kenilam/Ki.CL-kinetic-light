import * as notify from '@/notify.js';
import { KineticLightStage, KineticLightStatus } from '@/types.js';
import type { ReadingResult } from './result.js';

function messageOf({
  bars,
  chords,
  failure,
  notes,
  stage,
  status,
}: ReadingResult) {
  if (status === KineticLightStatus.Failed) {
    return notify.text('notification_failed', {
      context: failure ?? 'unavailable',
    });
  }

  if (status === KineticLightStatus.Ready) {
    return notify.text('notification_ready');
  }

  if (chords.length) {
    return notify.text('notification_found', {
      context: 'chords',
      count: chords.length,
    });
  }

  if (stage === KineticLightStage.Chords && notes && bars) {
    return notify.text('notification_found', {
      bars,
      context: 'notes',
      count: notes,
    });
  }

  return notify.text('notification_progress', {
    context: stage === KineticLightStage.Chords ? 'chords' : 'notes',
  });
}

export async function notifyReading(reading: ReadingResult): Promise<void> {
  if (!reading.ownerGUID) {
    return;
  }

  await notify.owner(reading.ownerGUID, reading, {
    title: notify.text('notification_title', { title: reading.title }),
    message: messageOf(reading),
  });
}
