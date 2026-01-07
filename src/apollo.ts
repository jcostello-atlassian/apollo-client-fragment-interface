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
        item: {
          keyArgs: ['id'],
          read(_existing, { args, toReference }) {
            if (!args?.id) return undefined;
            return toReference({ __typename: 'BaseItem', id: args.id });
          },
        },
      },
    },
    BaseItem: {
      keyFields: (object) => `BaseItem:${object.id}`,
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
