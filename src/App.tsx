import React, { useState } from 'react';
import { ItemsWithUseQuery } from './ItemsWithUseQuery';
import { ItemsWithUseFragment } from './ItemsWithUseFragment';
import { StaleDataTest } from './StaleDataTest';

export const App: React.FC = () => {
  const [showStaleTest, setShowStaleTest] = useState(false);

  return (
    <div>
      <h1>Apollo interface + useFragment minimal repro</h1>
      <p>
        Data is preloaded into the cache outside of this component tree (see
        main.tsx).
      </p>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setShowStaleTest(!showStaleTest)}>
          {showStaleTest ? 'Hide' : 'Show'} Stale Data Test
        </button>
      </div>

      {showStaleTest ? (
        <StaleDataTest />
      ) : (
        <>
          <ItemsWithUseQuery />
          <hr />
          <ItemsWithUseFragment />
        </>
      )}
    </div>
  );
};
