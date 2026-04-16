# GraphQL Setup & Concepts Notes

## Overview
This document serves as a quick reference for setting up GraphQL type definitions (`typeDefs`), resolvers, and running queries for your `dummyjson` project. 

## The Query Structure
Here is an example query showcasing how to fetch flat arrays, items with arguments, and nested relationship data.

```graphql
query getExample($getUserByIdId: ID!) {
  # Fetching all Todos
  getAllTodos {
    todo
  } 

  # Fetching all Users
  getAllUsers {
    firstName
  } 
  
  # Fetching information by passing arguments
  getUserById(id: $getUserByIdId) {
    firstName
  }

  # Fetching nested detail in 1 query
  # Note: A single query can retrieve the Todo, AND the User associated with it
  getAllTodos {
    todo
    user {
      firstName
      email
    }
  }
}
```

---

## 1. Type Definitions (`typeDefs`)
To execute the query above, the schema defines the return types. Note how `user: User` completely replaces the explicit `userId` to enable nesting!

```graphql
  type Todo {
    id: ID!
    todo: String!
    completed: Boolean!
    
    # Nested field: Represents the relationship from this Todo to a specific User
    user: User
  }
   
  type User {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
  }

  type Query {
    # Returns an array of Todos
    getAllTodos: [Todo]
    
    # Returns an array of Users
    getAllUsers: [User]
    
    # Receives an argument (id) and returns a single User
    getUserById(id: ID!): User
  }
```

---

## 2. Resolvers
Resolvers populate the data defined in your Schema.

**Golden Rule of Resolvers**: The function signature always receives arguments in this exact order: `(parent, args, context, info)`.
* `parent`: The result from the previous/parent resolver. Crucial for nested queries!
* `args`: Any arguments provided directly in the query (like `id`).

### The Implementation
```typescript
const resolvers = {
  // ---------------------------------------------------------
  // FIELD / NESTED RESOLVERS
  // ---------------------------------------------------------
  // Tells GraphQL how to populate the "user" field on any Todo.
  // The 'parent' variable here represents the raw Todo object returned by dummyjson (which contains the raw "userId" property).
  Todo: {
    user: async(parent: any) => await fetch(`https://dummyjson.com/users/${parent.userId}`).then(res => res.json()),
  },
  
  // ---------------------------------------------------------
  // ROOT QUERY RESOLVERS
  // ---------------------------------------------------------
  Query: {
    // Standard lists: map down the API response out of its wrapper
    getAllTodos: async() => await fetch('https://dummyjson.com/todos')
                          .then(res => res.json())
                          .then((data: any) => data.todos),
                          
    getAllUsers: async() => await fetch('https://dummyjson.com/users')
                          .then(res => res.json())
                          .then((data: any) => data.users),
                          
    // Argument execution: we ignore the first param (_parent) to extract from the second param ({ id })
    getUserById: async(_parent: any, { id }: any) => await fetch(`https://dummyjson.com/users/${id}`)
                          .then(res => res.json()),
  },
};
```
