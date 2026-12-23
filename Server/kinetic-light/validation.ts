import * as v from 'valibot';
import * as errors from '@/errors.js';

export const MAX_FILE_BYTES = 8 * 1024 * 1024;
export const MAX_FILE_SIZE = '8 MB';

const MAX_TEXT_LENGTH = 120;

const Text = v.pipe(
  v.string(),
  v.trim(),
  v.minLength(1),
  v.transform((text) => {
    return text.slice(0, MAX_TEXT_LENGTH);
  })
);

const Data = (length: number) => {
  return v.pipe(
    v.string(),
    v.minLength(1, 'empty'),
    v.maxLength(length, 'too_large')
  );
};

export const ReadSchema = v.object({
  file: v.object({
    name: Text,
    data: Data(Math.ceil(MAX_FILE_BYTES / 3) * 4),
  }),
});

const MAX_BARS = 512;

export const ArrangeSchema = v.object(
  {
    id: v.string(),
    outline: v.object({
      title: Text,
      tempo: v.pipe(v.number(), v.minValue(20), v.maxValue(300)),
      beatsPerBar: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(1),
        v.maxValue(16)
      ),
      steps: v.picklist([2, 3, 4]),
      bars: v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[bx.]{1,64}$/))),
        v.minLength(1),
        v.maxLength(MAX_BARS)
      ),
    }),
  },
  'arrange'
);

export const SaveSchema = v.object({
  song: v.union(
    [
      v.object({
        title: Text,
        midi: Data(Math.ceil(MAX_FILE_BYTES / 3) * 4),
        musicxml: v.nullish(v.null()),
      }),
      v.object({
        title: Text,
        midi: v.nullish(v.null()),
        musicxml: Data(MAX_FILE_BYTES),
      }),
    ],
    'song'
  ),
});

export type Outline = v.InferOutput<typeof ArrangeSchema>['outline'];

const REASONS = ['empty', 'too_large', 'song', 'arrange'];

/** An issue's message is its reason, which the remote turns into words. An issue without one takes the schema's own. */
export function validate<T extends v.GenericSchema>(
  schema: T,
  input: unknown,
  fallback: string
): v.InferOutput<T> {
  const result = v.safeParse(schema, input);

  if (!result.success) {
    const message = result.issues[0]?.message ?? fallback;
    const reason = REASONS.includes(message) ? message : fallback;

    throw errors.BadUserInput({
      reason,
      ...(reason === 'too_large' ? { size: MAX_FILE_SIZE } : {}),
    });
  }

  return result.output;
}
