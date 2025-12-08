export default {
  routes: [
    {
      method: "GET",
      path: "/user-summary",
      handler: "user-summary.getSummary",
      config: {
       policies: [],
      },
    },
  ],
};
