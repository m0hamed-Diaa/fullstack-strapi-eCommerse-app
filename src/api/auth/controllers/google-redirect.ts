module.exports = {
  index: async (ctx) => {
    const query = ctx.query || {};
    const jwt = query.jwt;

    if (!jwt) {
      return ctx.redirect(`${process.env.FRONTEND_URL}/login`);
    }

    return ctx.redirect(`${process.env.FRONTEND_URL}/auth/google/callback?jwt=${jwt}`);
  },
};
