import React from 'react';
import { ItemsWithUseQuery } from './ItemsWithUseQuery';
import { ItemsWithUseFragment } from './ItemsWithUseFragment';

export const App: React.FC = () => {
  return (
    <div>
      <h1>Apollo interface + useFragment minimal repro</h1>
      <p>
        Data is preloaded into the cache outside of this component tree (see
        main.tsx).
      </p>
      <ItemsWithUseQuery />
      <hr />
      <ItemsWithUseFragment />
    </div>
  );
};
