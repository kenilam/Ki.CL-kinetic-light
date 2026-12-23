import { GraphQLError, type GraphQLErrorExtensions } from 'graphql';

// A code and a reason; the remote puts them into words.
const refusal = (extensions: GraphQLErrorExtensions) => {
  return new GraphQLError(String(extensions.reason ?? extensions.code), {
    extensions,
  });
};

export const BadUserInput = (extensions: GraphQLErrorExtensions) => {
  return refusal({ ...extensions, code: 'BAD_USER_INPUT' });
};
export const TooManyRequests = (extensions: GraphQLErrorExtensions) => {
  return refusal({ ...extensions, code: 'TOO_MANY_REQUESTS' });
};
export const Unavailable = (extensions: GraphQLErrorExtensions) => {
  return refusal({ ...extensions, code: 'SERVICE_UNAVAILABLE' });
};
export const NotFound = () => {
  return refusal({ code: 'NOT_FOUND' });
};
export const Unauthenticated = () => {
  return refusal({ code: 'UNAUTHENTICATED' });
};
