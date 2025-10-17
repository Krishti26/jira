import Resolver from '@forge/resolver';

const resolver = new Resolver();

resolver.define('getText', (req) => {
  console.log(req);
  return 'Hello, world!';
});

export const handler = resolver.getDefinitions();
// import Resolver from "@forge/resolver";

// const resolver = new Resolver();

// resolver.define("processInput", ({ payload }) => {
//   const msg = payload.message.trim();
//   const reply = `You said: "${msg}". Here's Jira power for you 💪!`;
//   return reply;
// });

// export const handler = resolver.getDefinitions();
