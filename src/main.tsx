import React from 'react';
import { createRoot } from 'react-dom/client';
import { ApolloProvider } from '@apollo/client/react';
import { ApolloClient } from '@apollo/client';
import { client } from './apollo';
import { App } from './App';
import { ITEMS_QUERY, ITEM_QUERY } from './queries';

async function preload(apolloClient: ApolloClient) {
  const { data } = await apolloClient.query({
    query: ITEMS_QUERY,
    fetchPolicy: 'network-only',
  });


  // Ideally we'd just set up a cache redirect, but they don't work with interfaces/possibleTypes
  // https://github.com/apollographql/apollo-feature-requests/issues/382
  // So just write each query to the cache for now to work with ItemsWithUseQuery
  for (const item of (data?.items ?? [])) {
    apolloClient.writeQuery({
      query: ITEM_QUERY,
      variables: { id: item.id },
      data: { item },
    });
  }
}

preload(client).then(() => {
  const root = createRoot(document.getElementById('root')!);
  root.render(
    <React.StrictMode>
      <ApolloProvider client={client}>
        <App />
      </ApolloProvider>
    </React.StrictMode>
  );
});
