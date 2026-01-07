import React, { createContext, useContext } from 'react';
import type { BaseItem } from './types';

export type ItemRef = Pick<BaseItem, 'id' | '__typename'>;

const ItemRefContext = createContext<ItemRef | null>(null);

export const useItemRef = (): ItemRef | null => {
  return useContext(ItemRefContext);
};

export const ItemRefProvider: React.FC<{ refValue: ItemRef; children: React.ReactNode }> = ({
  refValue,
  children,
}) => {
  return <ItemRefContext.Provider value={refValue}>{children}</ItemRefContext.Provider>;
};
