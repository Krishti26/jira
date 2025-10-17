// import Resolver from '@forge/resolver';

// const resolver = new Resolver();

// resolver.define('getText', (req) => {
//     console.log(req);

//     return 'Hello, world!';
// });

// export const handler = resolver.getDefinitions();

import Resolver from "@forge/resolver";

const resolver = new Resolver();

resolver.define("getChartData", async () => {
  return [
    { month: "January", Done: 6, "To do": 3, "In progress": 2, Blocked: 4 },
    { month: "February", Done: 4, "To do": 6, "In progress": 7, Blocked: 3 },
    { month: "March", Done: 3, "To do": 4, "In progress": 2, Blocked: 4 },
    { month: "April", Done: 9, "To do": 3, "In progress": 2, Blocked: 3 },
  ];
});

export const handler = resolver.getDefinitions();
