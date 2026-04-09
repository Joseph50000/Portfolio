export const base44 = {
  auth: {
    me: async () => ({ id: "1", email: "guest@example.com", full_name: "Guest", role: "user" }),
    logout: () => console.log("Mock logout"),
    redirectToLogin: () => console.log("Mock redirectToLogin"),
  },
  entities: {},
  integrations: {}
};
