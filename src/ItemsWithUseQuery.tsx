import React from 'react';
import { useQuery } from '@apollo/client/react';
import { ITEMS_QUERY, ITEM_QUERY } from './queries';

const Item: React.FC<{ id: string }> = ({ id }) => {
  const { data } = useQuery(ITEM_QUERY, {
    fetchPolicy: 'cache-only',
    variables: { id },
  });

  return (
    <li>
      {data ? (
        <span>
          {data.item.__typename}: {data.item.name}
        </span>
      ) : (
        <span>no data</span>
      )}
    </li>
  );
};

export const ItemsWithUseQuery: React.FC = () => {
  const { data } = useQuery(ITEMS_QUERY, {
    fetchPolicy: 'cache-only',
  });

  return (
    <div>
      <h2>Items via per-item useQuery (performance concern)</h2>
      <p>
        This component does not need to pass in the concrete __typename to useQuery, thanks to possibleTypes.
      </p>
      <ul>
        {data?.items.map((item) => (
          <Item key={item.id} id={item.id} />
        ))}
      </ul>
    </div>
  );
};
