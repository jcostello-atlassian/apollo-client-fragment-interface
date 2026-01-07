import { ApolloClient, InMemoryCache, ApolloLink } from '@apollo/client';
import { executableLink } from './executableLink';

const cache = new InMemoryCache({
  possibleTypes: {
    BaseItem: ['ItemImplementationA', 'ItemImplementationB'],
  },
  typePolicies: {
    Query: {
      fields: {
        items: {
          keyArgs: false,
        },
      },
    },
  },
});

const link = ApolloLink.from([
  executableLink,
]);

export const client = new ApolloClient({
  cache,
  link,
});
