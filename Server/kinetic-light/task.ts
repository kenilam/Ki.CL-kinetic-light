import { randomUUID } from 'node:crypto';

import { Types } from 'mongoose';

import * as storage from '@/storage/index.js';
import * as tasks from '@/tasks/index.js';
import { failReading, runReading } from './run.js';

const SHEET = /^[a-f0-9]{24}-[a-f0-9-]{36}$/;

/**
 * Hands a sheet to the queue. A task can carry only a megabyte, and the whole
 * read needs the sheet, so it's kept privately until the read ends and then
 * deleted. Without a queue it's read in this process and never stored.
 */
export async function startReading(
  id: Types.ObjectId,
  name: string,
  bytes: Buffer,
  mime: string
): Promise<void> {
  const here = () => {
    return runReading(id, name, bytes, mime);
  };

  if (!tasks.queued()) {
    await tasks.later('kinetic-light', {}, here);
    return;
  }

  const sheet = `${String(id)}-${randomUUID()}`;

  try {
    await storage.keep({ name: sheet, data: bytes, contentType: mime });
    await tasks.later(
      'kinetic-light',
      { id: String(id), name, mime, sheet },
      here
    );
  } catch (error) {
    await storage.remove(sheet).catch(() => {
      return undefined;
    });
    await failReading(id, error);
  }
}

/** A sheet's read, from the queue. The sheet is deleted however it ends. */
export async function runKineticLightTask({
  id,
  name,
  mime,
  sheet,
}: tasks.RunPayload): Promise<void> {
  const valid =
    typeof id === 'string' &&
    Types.ObjectId.isValid(id) &&
    typeof name === 'string' &&
    typeof mime === 'string' &&
    typeof sheet === 'string' &&
    SHEET.test(sheet);

  if (!valid) {
    return;
  }

  try {
    await runReading(
      new Types.ObjectId(id),
      name,
      await storage.read(sheet),
      mime
    );
  } finally {
    await storage.remove(sheet).catch((error: Error) => {
      console.error(
        `[KineticLight] ${sheet} was not deleted: ${error.message}`
      );
    });
  }
}
