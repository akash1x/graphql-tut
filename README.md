# GraphQL Tutorial Backend

This project is a backend GraphQL server implemented using **Apollo Server** and **TypeScript**. It pulls dummy data (Users and Todos) from the public [DummyJSON API](https://dummyjson.com/) and exposes them via a fully-typed GraphQL endpoint. 

## Tech Stack
- **Node.js**
- **Apollo Server v4**
- **TypeScript** (compiled using `tsc`)
- **GraphQL**

## Features
- **Query Lists**: Fetch lists of todos or users.
- **Nested Relationships**: Fetch a `Todo` and easily fetch the associated `User` detail in the exact same query through nested resolving.
- **Argument Passing**: Query individual properties by ID (e.g., `getUserById`).
- **Self-Signed Proxy Bypass**: Configured to bypass strict Node.js fetch TLS validation (`NODE_TLS_REJECT_UNAUTHORIZED`) for restrictive networks.

## Getting Started

### 1. Install Dependencies
Navigate into the `server` directory and install the packages:
```bash
cd server
npm install --strict-ssl=false
```

### 2. Start the Server
Run the project using npm:
```bash
npm run start
```
This command triggers the TypeScript compiler (`tsc`) and runs the compiled output located dynamically at `./dist/index.js`. 
The server will start locally at **http://localhost:3000/**.

### 3. Explore GraphQL Studio
Navigate to `http://localhost:3000/` in your browser to access the interactive Apollo GraphQL Explorer, where you can write, play with, and test your queries.

## Example Query
```graphql
query getExample($getUserByIdId: ID!) {
  # Getting all todos along with the user details linked to each todo!
  getAllTodos {
    todo
    user {
      firstName
      email
    }
  } 

  # Fetching a single user based on argument
  getUserById(id: $getUserByIdId) {
    firstName
    lastName
  }
}
```

## Additional Documentation
To view detailed reference information regarding how the nested resolvers, arguments, and schemas are set up under the hood, please refer to [notes.md](./notes.md) in the root directory.
