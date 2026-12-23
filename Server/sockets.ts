import type { Server } from 'node:http';

import { useServer } from 'graphql-ws/use/ws';
import { WebSocketServer, type VerifyClientCallbackSync } from 'ws';

import * as clientKey from './client-key.js';
import { schema, type Context } from './schema.js';
import { ownerOf } from './visitor.js';

export function listen(httpServer: Server) {
  const sockets = new WebSocketServer({
    server: httpServer,
    path: '/api',
    verifyClient: ({ req }: Parameters<VerifyClientCallbackSync>[0]) => {
      return clientKey.matches(req);
    },
  });

  return useServer(
    {
      schema,
      context: ({ connectionParams, extra }): Context => {
        return {
          owner: ownerOf(
            extra.request.headers.cookie ??
              (typeof connectionParams?.cookie === 'string'
                ? connectionParams.cookie
                : undefined)
          ),
        };
      },
    },
    sockets
  );
}
