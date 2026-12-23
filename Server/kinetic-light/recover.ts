import { KineticLightFailure, KineticLightReadings } from '@/models.js';
import { KineticLightStatus } from '@/types.js';
import { notifyReading } from './notify.js';
import { publishReadingUpdated } from './pubsub.js';
import { toResult } from './result.js';

const STALLED_MS = 10 * 60 * 1000;

export async function recoverStalled(ownerGUID: string): Promise<void> {
  const stalled = await KineticLightReadings.find({
    ownerGUID,
    status: KineticLightStatus.Reading,
    createdAt: { $lt: new Date(Date.now() - STALLED_MS) },
  }).lean();

  await Promise.all(
    stalled.map(async ({ _id }) => {
      const reading = await KineticLightReadings.findOneAndUpdate(
        { _id, status: KineticLightStatus.Reading },
        {
          status: KineticLightStatus.Failed,
          stage: null,
          failure: KineticLightFailure.Unavailable,
        },
        { returnDocument: 'after' }
      ).lean();

      if (reading) {
        publishReadingUpdated(toResult(reading));
        await notifyReading(toResult(reading));
      }
    })
  );
}
