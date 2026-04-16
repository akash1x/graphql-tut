process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

// A schema is a collection of type definitions (hence "typeDefs")
// that together define the "shape" of queries that are executed against
// your data.
const typeDefs = `#graphql
  # Comments in GraphQL strings (such as this one) start with the hash (#) symbol.

  # This "Book" type defines the queryable fields for every book in our data source.
  type Todo {
    id: ID!
    todo: String!
    completed: Boolean!
    user: User
  }
   
  type User {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
  }

  # The "Query" type is special: it lists all of the available queries that
  # clients can execute, along with the return type for each. In this
  # case, the "books" query returns an array of zero or more Books (defined above).
  type Query {
    getAllTodos: [Todo]
    getAllUsers:[User]
    getUserById(id:ID!):User
  }
`;



// Resolvers define how to fetch the types defined in your schema.
// This resolver retrieves todos & users from the dummy APIs.
const resolvers = {
  Todo:{
    user: async(parent: any) => await fetch(`https://dummyjson.com/users/${parent.userId}`).then(res => res.json()),
  },
  Query: {
    getAllTodos: async() => await fetch('https://dummyjson.com/todos').then(res => res.json()).then((data: any) => data.todos),
    getAllUsers: async() => await fetch('https://dummyjson.com/users').then(res => res.json()).then((data: any) => data.users),
    getUserById: async(_parent: any, { id }: any) => await fetch(`https://dummyjson.com/users/${id}`).then(res => res.json()),
  },
};


// The ApolloServer constructor requires two parameters: your schema
// definition and your set of resolvers.
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Passing an ApolloServer instance to the `startStandaloneServer` function:
//  1. creates an Express app
//  2. installs your ApolloServer instance as middleware
//  3. prepares your app to handle incoming requests
const { url } = await startStandaloneServer(server, {
  listen: { port: 3000 },
});
console.log(`🚀  Server ready at: ${url}`);
