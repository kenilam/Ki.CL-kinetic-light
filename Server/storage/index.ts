import { Storage, type Bucket } from '@google-cloud/storage';

import * as environment from '@/environment.js';

// The samples the player loads, one folder for each sound. A changed sample gets a new name, so each is cached for good.
export const PREFIX = 'kinetic-light/';

// A sheet someone sent, kept only while it's read. Outside PREFIX, so it is never served.
const SHEETS = 'private/kinetic-light/';

export const CACHE_CONTROL = 'public, max-age=31536000, immutable';

let bucket: Bucket | undefined;

export const files = () => {
  return (bucket ??= new Storage().bucket(
    environment.GOOGLE_STORAGE_BUCKET_ID
  ));
};

type Name = Parameters<Bucket['file']>[0];

export async function keep({
  name,
  data,
  contentType,
}: {
  name: Name;
  data: Buffer;
  contentType: string;
}): Promise<void> {
  await files()
    .file(`${SHEETS}${name}`)
    .save(data, {
      contentType,
      resumable: false,
      metadata: { cacheControl: 'private, no-store' },
    });
}

export async function read(name: Name): Promise<Buffer> {
  const [buffer] = await files().file(`${SHEETS}${name}`).download();

  return buffer;
}

export async function remove(name: Name): Promise<void> {
  await files().file(`${SHEETS}${name}`).delete({ ignoreNotFound: true });
}

export { serve } from './serve.js';
