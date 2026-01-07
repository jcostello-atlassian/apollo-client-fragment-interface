import {
  GraphQLSchema,
  GraphQLObjectType,
  GraphQLInterfaceType,
  GraphQLID,
  GraphQLString,
  GraphQLList,
  GraphQLNonNull,
} from 'graphql';

const BaseItemInterface = new GraphQLInterfaceType({
  name: 'BaseItem',
  fields: {
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
  },
  resolveType(value: any) {
    return value.__typename;
  },
});

const ItemImplementationAType = new GraphQLObjectType({
  name: 'ItemImplementationA',
  interfaces: [BaseItemInterface],
  fields: {
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    extraA: { type: GraphQLString },
  },
});

const ItemImplementationBType = new GraphQLObjectType({
  name: 'ItemImplementationB',
  interfaces: [BaseItemInterface],
  fields: {
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    extraB: { type: GraphQLString },
  },
});

const ITEMS = [
  {
    __typename: 'ItemImplementationA' as const,
    id: 'item-a-1',
    name: 'Item A One',
  },
  {
    __typename: 'ItemImplementationB' as const,
    id: 'item-b-1',
    name: 'Item B One',
  },
  {
    __typename: 'ItemImplementationA' as const,
    id: 'item-a-2',
    name: 'Item A Two',
  },
  {
    __typename: 'ItemImplementationB' as const,
    id: 'item-b-2',
    name: 'Item B Two',
  },
];

const QueryType = new GraphQLObjectType({
  name: 'Query',
  fields: {
    items: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(BaseItemInterface))),
      resolve: () => ITEMS,
    },
    item: {
      type: BaseItemInterface,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
      },
      resolve: (_src, { id }: { id: string }) => ITEMS.find((item) => item.id === id) || null,
    },
  },
});

export const schema = new GraphQLSchema({
  query: QueryType,
  types: [ItemImplementationAType, ItemImplementationBType],
});
