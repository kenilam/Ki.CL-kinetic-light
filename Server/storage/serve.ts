import type { Request, Response } from 'express';

import { CACHE_CONTROL, files, PREFIX } from './index.js';

const NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

function rangeOf(
  header: string | undefined,
  size: number
): { start: number; end: number } | false | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header?.trim() ?? '');

  if (!match || (!match[1] && !match[2])) {
    return null;
  }

  const start = match[1]
    ? Number(match[1])
    : Math.max(0, size - Number(match[2]));
  const end =
    match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;

  return start > end || start >= size ? false : { start, end };
}

// With ranges, since Safari asks for a sound in parts.
export async function serve(
  request: Request,
  response: Response
): Promise<void> {
  const folder = String(request.params.folder ?? '');
  const name = String(request.params.name ?? '');

  if (!NAME.test(folder) || !NAME.test(name)) {
    response.status(404).end();
    return;
  }

  const file = files().file(`${PREFIX}${folder}/${name}`);
  let size: number;
  let contentType: string;

  try {
    const [metadata] = await file.getMetadata();

    size = Number(metadata.size);
    contentType = metadata.contentType ?? 'application/octet-stream';
  } catch {
    response.status(404).end();
    return;
  }

  const range = rangeOf(request.headers.range, size);

  response.setHeader('Accept-Ranges', 'bytes');
  response.setHeader('Cache-Control', CACHE_CONTROL);
  response.setHeader('Content-Type', contentType);

  if (range === false) {
    response.status(416).setHeader('Content-Range', `bytes */${size}`).end();
    return;
  }

  if (range) {
    response
      .status(206)
      .setHeader('Content-Range', `bytes ${range.start}-${range.end}/${size}`);
    response.setHeader('Content-Length', range.end - range.start + 1);
  } else {
    response.setHeader('Content-Length', size);
  }

  if (request.method === 'HEAD') {
    response.end();
    return;
  }

  file
    .createReadStream(range ? { start: range.start, end: range.end } : {})
    .on('error', () => {
      return response.destroy();
    })
    .pipe(response);
}
