import { gql, TypedDocumentNode } from '@apollo/client';
import type { AppItemsQueryData, BaseItem } from './types';

export const ITEMS_QUERY: TypedDocumentNode<AppItemsQueryData> = gql`
  query AppItems {
    items {
      id
      name
      __typename
    }
  }
`;

export const ITEM_QUERY: TypedDocumentNode<{ item: BaseItem }, { id: string }> = gql`
  query Item($id: ID!) {
    item(id: $id) {
      id
      name
      __typename
    }
  }
`;

export const BASE_ITEM_FRAGMENT: TypedDocumentNode<BaseItem, never> = gql`
  fragment BaseItemFields on BaseItem {
    id
    name
    __typename
  }
`;
