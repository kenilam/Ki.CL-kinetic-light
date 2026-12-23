import { readFileSync } from 'node:fs';

import { makeExecutableSchema } from '@graphql-tools/schema';
import { DateTimeResolver, NonEmptyStringResolver } from 'graphql-scalars';

import * as federation from './federation.js';
import { resolvers } from './kinetic-light/resolver.js';

export interface Context {
  /** The visitor, from the access token the api already checked. */
  owner: string | null;
}

export const typeDefs = readFileSync(
  'Server/kinetic-light/schema.graphql',
  'utf8'
);

const subgraph = federation.subgraph(typeDefs);

export const schema = makeExecutableSchema({
  typeDefs: [typeDefs, subgraph.typeDefs],
  resolvers: [
    { DateTime: DateTimeResolver, NonEmptyString: NonEmptyStringResolver },
    resolvers,
    subgraph.resolvers,
  ],
});
