import React from 'react';
import { createRoot } from 'react-dom/client';
import { ApolloProvider } from '@apollo/client/react';
import { ApolloClient } from '@apollo/client';
import { client } from './apollo';
import { App } from './App';
import { ITEMS_QUERY, ITEM_QUERY } from './queries';

async function preload(apolloClient: ApolloClient) {
  await apolloClient.query({
    query: ITEMS_QUERY,
    fetchPolicy: 'network-only',
  });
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
