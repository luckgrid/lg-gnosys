# Environment Configs

## Resources

- [Coolify Environment Variables](https://coolify.io/docs/knowledge-base/environment-variables#predefined-variables)

## Roadmap

- Break up app env into multiple schema definitions so parts can be used with different packages and services as needed (i.e. appMetadataEnv, appDnsEnv, etc...)
- Use server environment variable (i.e. `NODE_ENV`) to set DNS values instead of having duplicate variables for production (i.e. `APP_PRODUCTION_DOMAIN`).
- Split up environment schemas betweej server and client variables to limit exposure to client for specific env variables only.
- Add env schemas for various frameworks and platforms (i.e. Next, Vercel, Coolify, etc).
