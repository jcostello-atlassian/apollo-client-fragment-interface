export type BaseItem = {
  __typename: 'ItemImplementationA' | 'ItemImplementationB';
  id: string;
  name: string;
};

export type AppItemsQueryData = {
  items: BaseItem[];
};
