import React, { useState } from 'react';
import { useFragment, useApolloClient } from '@apollo/client/react';
import { gql } from '@apollo/client';

/**
 * This test demonstrates the stale data issue when using keyFields on an interface.
 * 
 * Scenario:
 * 1. An item starts as ItemImplementationAType with extraA field
 * 2. We manually update the cache to change it to ItemImplementationBType
 * 3. The cache ref remains the same (BaseItem:item-test-1) due to keyFields
 * 4. The stale extraA field remains in the cache
 * 5. useFragment spreading both types can potentially access stale data
 */

// Fragment that spreads both implementation types
const FULL_ITEM_FRAGMENT = gql`
  fragment FullItemFields on BaseItem {
    id
    name
    __typename
    ... on ItemImplementationA {
      extraA
    }
    ... on ItemImplementationB {
      extraB
    }
  }
`;

type FullItemData = {
  id: string;
  name: string;
  __typename: 'ItemImplementationA' | 'ItemImplementationB';
  extraA?: string;
  extraB?: string;
};

const StaleDataItem: React.FC<{ id: string }> = ({ id }) => {
  const { data, complete } = useFragment<FullItemData>({
    fragment: FULL_ITEM_FRAGMENT,
    from: {
      __typename: 'BaseItem',
      id,
    },
  });

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <h4>useFragment Result:</h4>
      <pre style={{ background: '#f5f5f5', padding: '10px' }}>
        {JSON.stringify({ data, complete }, null, 2)}
      </pre>
      <p>
        <strong>__typename:</strong> {data?.__typename ?? 'undefined'}
      </p>
      <p>
        <strong>extraA (A-specific):</strong> {data?.extraA ?? 'undefined'}
      </p>
      <p>
        <strong>extraB (B-specific):</strong> {data?.extraB ?? 'undefined'}
      </p>
      {data?.__typename === 'ItemImplementationB' && data?.extraA && (
        <p style={{ color: 'red', fontWeight: 'bold' }}>
          ⚠️ STALE DATA DETECTED: extraA exists on ItemImplementationB!
        </p>
      )}
    </div>
  );
};

export const StaleDataTest: React.FC = () => {
  const client = useApolloClient();
  const [testItemId] = useState('item-stale-test');
  const [step, setStep] = useState(0);

  const setupInitialData = () => {
    // Write initial data as ItemImplementationA with extraA
    client.cache.writeQuery({
      query: gql`
        query GetItem($id: ID!) {
          item(id: $id) {
            id
            name
            __typename
            ... on ItemImplementationA {
              extraA
            }
          }
        }
      `,
      variables: { id: testItemId },
      data: {
        item: {
          __typename: 'ItemImplementationA',
          id: testItemId,
          name: 'Test Item',
          extraA: 'ORIGINAL_EXTRA_A_VALUE',
        },
      },
    });
    setStep(1);
  };

  const changeTypeToB = () => {
    // Simulate the item changing type from A to B (e.g., server returns new type)
    // This writes to the SAME cache entry due to keyFields: BaseItem:item-stale-test
    client.cache.writeQuery({
      query: gql`
        query GetItem($id: ID!) {
          item(id: $id) {
            id
            name
            __typename
            ... on ItemImplementationB {
              extraB
            }
          }
        }
      `,
      variables: { id: testItemId },
      data: {
        item: {
          __typename: 'ItemImplementationB',
          id: testItemId,
          name: 'Test Item (Now B)',
          extraB: 'NEW_EXTRA_B_VALUE',
        },
      },
    });
    setStep(2);
  };

  const inspectCache = () => {
    const cacheData = client.cache.extract();
    console.log('Full cache contents:', cacheData);
    console.log('Test item cache entry:', cacheData[`BaseItem:${testItemId}`]);
    alert('Check console for cache contents');
  };

  const reset = () => {
    client.cache.evict({ id: `BaseItem:${testItemId}` });
    client.cache.gc();
    setStep(0);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Stale Data Test - keyFields on Interface</h2>
      <p>
        This test demonstrates how stale data can persist when using{' '}
        <code>keyFields</code> on an interface type (<code>BaseItem</code>).
      </p>

      <div style={{ marginBottom: '20px' }}>
        <h3>Steps:</h3>
        <ol>
          <li style={{ color: step >= 1 ? 'green' : 'inherit' }}>
            Write ItemImplementationA with extraA to cache
            {step === 0 && (
              <button onClick={setupInitialData} style={{ marginLeft: '10px' }}>
                Execute
              </button>
            )}
          </li>
          <li style={{ color: step >= 2 ? 'green' : 'inherit' }}>
            Change type to ItemImplementationB with extraB (same cache key!)
            {step === 1 && (
              <button onClick={changeTypeToB} style={{ marginLeft: '10px' }}>
                Execute
              </button>
            )}
          </li>
          <li>
            Observe useFragment result - does it show stale extraA?
          </li>
        </ol>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={inspectCache} style={{ marginRight: '10px' }}>
          Inspect Cache
        </button>
        <button onClick={reset}>Reset Test</button>
      </div>

      {step >= 1 && (
        <>
          <h3>Current State (Step {step}):</h3>
          <StaleDataItem id={testItemId} />
        </>
      )}

      <hr style={{ margin: '20px 0' }} />

      <h3>Explanation:</h3>
      <p>
        Because <code>BaseItem</code> has <code>keyFields</code> that normalize all
        implementations to the same cache key pattern (<code>BaseItem:$&#123;id&#125;</code>),
        when an item changes from <code>ItemImplementationA</code> to{' '}
        <code>ItemImplementationB</code>:
      </p>
      <ul>
        <li>The cache entry is merged, not replaced</li>
        <li>
          The old <code>extraA</code> field remains in the cache even though the
          new <code>__typename</code> is <code>ItemImplementationB</code>
        </li>
        <li>
          <code>useFragment</code> with inline fragments for both types may
          return the stale <code>extraA</code> field
        </li>
      </ul>
    </div>
  );
};
