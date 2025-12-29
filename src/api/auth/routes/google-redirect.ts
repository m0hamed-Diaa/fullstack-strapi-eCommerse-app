module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/google-redirect',
      handler: 'google-redirect.index',
      config: { auth: false },
    },
  ],
};
