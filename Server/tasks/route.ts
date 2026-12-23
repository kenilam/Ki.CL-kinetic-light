import express, { type Request, type Response, type Router } from 'express';

import type { Run, RunPayload } from './queue.js';

export type RunHandlers = Partial<
  Record<Run, (payload: RunPayload) => Promise<void>>
>;

// The work runs before the response, so the request holds the CPU. A failed run still answers 204: it records its own failure.
export function route(handlers: RunHandlers): Router {
  const router = express.Router();

  router.post(
    '/:run',
    express.json({ limit: '1mb' }),
    async (req: Request, res: Response) => {
      const handler = handlers[req.params.run as Run];

      if (!handler) {
        res.status(404).end();
        return;
      }

      try {
        await handler(req.body as RunPayload);
      } catch (error) {
        console.error(
          `[Runs] ${req.params.run} failed: ${(error as Error).message}`
        );
      }

      res.status(204).end();
    }
  );

  return router;
}
