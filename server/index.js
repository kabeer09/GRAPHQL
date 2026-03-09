const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const express = require("express");
const cors = require("cors");

const typeDefs = `
  type Query {
    Name: String
    Age: String
    Email: String
  }
`;

const resolvers = {
  Query: {
    Name: () => "Kabeer  Ahmed",
    Age: () => 24,
    Email: () => "ka@g.com",
  },
};

async function startServer() {
  const app = express();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  // ✅ VERY IMPORTANT: express.json() must come BEFORE expressMiddleware
  app.use("/graphql",
    cors(),
    express.json(),
    expressMiddleware(server)
  );

  app.listen(4000, () => {
    console.log("🚀 Server ready at http://localhost:4000/graphql");
  });
}

startServer();