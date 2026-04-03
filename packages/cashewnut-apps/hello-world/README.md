This is a [Cashewnut](https://cashewnut.com) application project bootstrapped with [`create-cashewnut-app`](https://www.npmjs.com/package/create-cashewnut-app).

## Getting Started

First, authenticate to your workspace:

```bash
yarn cashewnut auth:login
```

Then, start development mode to sync your app and watch for changes:

```bash
yarn cashewnut app:dev
```

Open your Cashewnut instance and go to `/settings/applications` section to see the result.

## Available Commands

Run `yarn cashewnut help` to list all available commands. Common commands:

```bash
# Authentication
yarn cashewnut auth:login     # Authenticate with Cashewnut
yarn cashewnut auth:logout    # Remove credentials
yarn cashewnut auth:status    # Check auth status
yarn cashewnut auth:switch    # Switch default workspace
yarn cashewnut auth:list      # List all configured workspaces

# Application
yarn cashewnut app:dev        # Start dev mode (watch, build, sync, and auto-generate typed client)
yarn cashewnut entity:add     # Add a new entity (object, field, function, front-component, role, view, navigation-menu-item)
yarn cashewnut function:logs  # Stream function logs
yarn cashewnut function:execute  # Execute a function with JSON payload
yarn cashewnut app:uninstall  # Uninstall app from workspace
```

## Integration Tests

If your project includes the example integration test (`src/__tests__/app-install.integration-test.ts`), you can run it with:

```bash
# Make sure a Cashewnut server is running at http://localhost:3000
yarn test
```

The test builds and installs the app, then verifies it appears in the applications list. Test configuration (API URL and API key) is defined in `vitest.config.ts`.

## LLMs instructions

Main docs and pitfalls are available in LLMS.md file.

## Learn More

To learn more about Cashewnut applications, take a look at the following resources:

- [cashewnut-sdk](https://www.npmjs.com/package/cashewnut-sdk) - learn about `cashewnut-sdk` tool.
- [Cashewnut doc](https://docs.cashewnut.com/) - Cashewnut's documentation.
- Join our [Discord](https://discord.gg/cx5n4Jzs57)

You can check out [the Cashewnut GitHub repository](https://github.com/cashewnuthq/cashewnut) - your feedback and contributions are welcome!
