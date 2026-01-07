import React from 'react';
import { useFragment, useQuery } from '@apollo/client/react';
import { BASE_ITEM_FRAGMENT, ITEMS_QUERY } from './queries';

const Item: React.FC<{ id: string }> = ({ id }) => {
  const { data } = useFragment({
    fragment: BASE_ITEM_FRAGMENT,
    from: {
      __typename: 'BaseItem',
      id,
    },
  });

  return (
    <li>
      {data ? (
        <span>
          {data.__typename}: {data.name}
        </span>
      ) : (
        <span>no data</span>
      )}
    </li>
  );
};

export const ItemsWithUseFragment: React.FC = () => {
  const { data } = useQuery(ITEMS_QUERY, { fetchPolicy: 'cache-only' });

  return (
    <div>
      <h2>Items via useFragment & ref-from-context (workaround)</h2>
      <p>
        Even with possibleTypes configured, this component must pass in the concrete
        __typename to useFragment. This is achieved by reading the data with a cache-only
        useQuery and putting the refs (id + __typename) in context
      </p>
      <ul>
        {data?.items.map((item) => (
          <Item key={item.id} id={item.id}></Item>
        ))}
      </ul>
    </div>
  );
};
