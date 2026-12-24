const serverUrl = process.env.SERVER_URL || 'http://localhost:5000';

export default {
  // The browser only talks to this site, so the login cookie is first-party.
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${serverUrl}/api/:path*` }];
  },
};
