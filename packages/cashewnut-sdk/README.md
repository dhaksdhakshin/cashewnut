<div align="center">
  <a href="https://cashewnut.com">
    <picture>
      <img alt="Cashewnut logo" src="https://raw.githubusercontent.com/cashewnuthq/cashewnut/2f25922f4cd5bd61e1427c57c4f8ea224e1d552c/packages/cashewnut-website/public/images/core/logo.svg" height="128">
    </picture>
  </a>
  <h1>Cashewnut SDK</h1>

<a href="https://www.npmjs.com/package/cashewnut-sdk"><img alt="NPM version" src="https://img.shields.io/npm/v/cashewnut-sdk.svg?style=for-the-badge&labelColor=000000"></a>
<a href="https://github.com/cashewnuthq/cashewnut/blob/main/LICENSE"><img alt="License" src="https://img.shields.io/npm/l/next.svg?style=for-the-badge&labelColor=000000"></a>
<a href="https://discord.gg/cx5n4Jzs57"><img alt="Join the community on Discord" src="https://img.shields.io/badge/Join%20the%20community-blueviolet.svg?style=for-the-badge&logo=Cashewnut&labelColor=000000&logoWidth=20"></a>

</div>

A CLI and SDK to develop, build, and publish applications that extend [Cashewnut CRM](https://cashewnut.com).

- Typed GraphQL clients: `CoreApiClient` (auto-generated per app for workspace data) and `MetadataApiClient` (pre-built with the SDK for workspace configuration & file uploads)
- Built‑in CLI for auth, dev mode (watch & sync), uninstall, and function management
- Works great with the scaffolder: [create-cashewnut-app](https://www.npmjs.com/package/create-cashewnut-app)

## Documentation

See Cashewnut application documentation https://docs.cashewnut.com/developers/extend/capabilities/apps

## Prerequisites

- Node.js 24+ (recommended) and Yarn 4
- A Cashewnut workspace and an API key. Generate one at https://app.cashewnut.com/settings/api-webhooks

## Installation

```bash
npm install cashewnut-sdk
# or
yarn add cashewnut-sdk
```

## Usage

```
Usage: cashewnut [options] [command]

CLI for Cashewnut application development

Options:
  --workspace <name>   Use a specific workspace configuration (default: "default")
  -V, --version        output the version number
  -h, --help           display help for command

Commands:
  auth:login           Authenticate with Cashewnut
  auth:logout          Remove authentication credentials
  auth:status          Check authentication status
  auth:switch          Switch the default workspace
  auth:list            List all configured workspaces
  app:dev              Watch and sync local application changes
  app:build            Build, sync, and generate API client
  app:publish          Build and publish to npm or a Cashewnut server
  app:typecheck        Run TypeScript type checking on the application
  app:uninstall        Uninstall application from Cashewnut
  entity:add           Add a new entity to your application
  function:logs        Watch application function logs
  function:execute     Execute a logic function with a JSON payload
  help [command]       display help for command
```

In a scaffolded project (via `create-cashewnut-app`), use `yarn cashewnut <command>` instead of calling `cashewnut` directly. For example: `yarn cashewnut help`, `yarn cashewnut app:dev`, etc.

## Global Options

- `--workspace <name>`: Use a specific workspace configuration profile. Defaults to `default`. See Configuration for details.

## Commands

### Auth

Authenticate the CLI against your Cashewnut workspace.

- `cashewnut auth:login` — Authenticate with Cashewnut.

  - Options:
    - `--api-key <key>`: API key for authentication.
    - `--api-url <url>`: Cashewnut API URL (defaults to your current profile's value or `http://localhost:3000`).
  - Behavior: Prompts for any missing values, persists them to the active workspace profile, and validates the credentials.

- `cashewnut auth:logout` — Remove authentication credentials for the active workspace profile.

- `cashewnut auth:status` — Print the current authentication status (API URL, masked API key, validity).

- `cashewnut auth:list` — List all configured workspaces.

  - Behavior: Displays all available workspaces with their authentication status and API URLs. Shows which workspace is the current default.

- `cashewnut auth:switch [workspace]` — Switch the default workspace for authentication.
  - Arguments:
    - `workspace` (optional): Name of the workspace to switch to. If omitted, shows an interactive selection.
  - Behavior: Sets the specified workspace as the default, so subsequent commands use it without needing `--workspace`.

Examples:

```bash
# Login interactively (recommended)
cashewnut auth:login

# Provide values in flags
cashewnut auth:login --api-key $CASHEWNUT_API_KEY --api-url https://api.cashewnut.com

# Login interactively for a specific workspace profile
cashewnut auth:login --workspace my-custom-workspace

# Check status
cashewnut auth:status

# Logout current profile
cashewnut auth:logout

# List all configured workspaces
cashewnut auth:list

# Switch default workspace interactively
cashewnut auth:switch

# Switch to a specific workspace
cashewnut auth:switch production
```

### App

Application development commands.

- `cashewnut app:dev [appPath]` — Start development mode: watch and sync local application changes.

  - Behavior: Builds your application (functions and front components), computes the manifest, syncs everything to your workspace, then watches the directory for changes and re-syncs automatically. Displays an interactive UI showing build and sync status in real time. Press Ctrl+C to stop.

- `cashewnut app:build [appPath]` — Build the application, sync to the server, generate the typed API client, then rebuild with the real client.

  - Options:
    - `--tarball`: Also pack the output into a `.tgz` tarball.

- `cashewnut app:publish [appPath]` — Build and publish the application.

  - Default (no flags): builds and runs `npm publish` on the output directory.
  - Options:
    - `--server <url>`: Publish to a Cashewnut server instead of npm (builds tarball, uploads, and installs).
    - `--token <token>`: Auth token for the server.
    - `--tag <tag>`: npm dist-tag (e.g. `beta`, `next`).

- `cashewnut app:typecheck [appPath]` — Run TypeScript type checking on the application (runs `tsc --noEmit`). Exits with code 1 if type errors are found.

- `cashewnut app:uninstall [appPath]` — Uninstall the application from the current workspace.

### Entity

- `cashewnut entity:add [entityType]` — Add a new entity to your application.
  - Arguments:
    - `entityType`: one of `object`, `field`, `function`, `front-component`, `role`, `view`, `navigation-menu-item`, or `skill`. If omitted, an interactive prompt is shown.
  - Options:
    - `--path <path>`: The path where the entity file should be created (relative to the current directory).
  - Behavior:
    - `object`: prompts for singular/plural names and labels, then creates a `*.object.ts` definition file.
    - `field`: prompts for name, label, type, and target object, then creates a `*.field.ts` definition file.
    - `function`: prompts for a name and scaffolds a `*.function.ts` logic function file.
    - `front-component`: prompts for a name and scaffolds a `*.front-component.tsx` file.
    - `role`: prompts for a name and scaffolds a `*.role.ts` role definition file.
    - `view`: prompts for a name and target object, then creates a `*.view.ts` definition file.
    - `navigation-menu-item`: prompts for a name and scaffolds a `*.navigation-menu-item.ts` file.
    - `skill`: prompts for a name and scaffolds a `*.skill.ts` skill definition file.

### Function

- `cashewnut function:logs [appPath]` — Stream application function logs.

  - Options:
    - `-u, --functionUniversalIdentifier <id>`: Only show logs for a specific function universal ID.
    - `-n, --functionName <name>`: Only show logs for a specific function name.

- `cashewnut function:execute [appPath]` — Execute a logic function with a JSON payload.
  - Options:
    - `--preInstall`: Execute the pre-install logic function defined in the application manifest (required if `--postInstall`, `-n`, and `-u` not provided).
    - `--postInstall`: Execute the post-install logic function defined in the application manifest (required if `--preInstall`, `-n`, and `-u` not provided).
    - `-n, --functionName <name>`: Name of the function to execute (required if `--postInstall` and `-u` not provided).
    - `-u, --functionUniversalIdentifier <id>`: Universal ID of the function to execute (required if `--postInstall` and `-n` not provided).
    - `-p, --payload <payload>`: JSON payload to send to the function (default: `{}`).

Examples:

```bash
# Start dev mode (watch, build, and sync)
cashewnut app:dev

# Start dev mode with a custom workspace profile
cashewnut app:dev --workspace my-custom-workspace

# Type check the application
cashewnut app:typecheck

# Add a new entity interactively
cashewnut entity:add

# Add a new function
cashewnut entity:add function

# Add a new front component
cashewnut entity:add front-component

# Add a new view
cashewnut entity:add view

# Add a new navigation menu item
cashewnut entity:add navigation-menu-item

# Add a new skill
cashewnut entity:add skill

# Uninstall the app from the workspace
cashewnut app:uninstall

# Watch all function logs
cashewnut function:logs

# Watch logs for a specific function by name
cashewnut function:logs -n my-function

# Execute a function by name (with empty payload)
cashewnut function:execute -n my-function

# Execute a function with a JSON payload
cashewnut function:execute -n my-function -p '{"name": "test"}'

# Execute a function by universal identifier
cashewnut function:execute -u e56d363b-0bdc-4d8a-a393-6f0d1c75bdcf -p '{"key": "value"}'

# Execute the pre-install function
cashewnut function:execute --preInstall

# Execute the post-install function
cashewnut function:execute --postInstall
```

## Configuration

The CLI stores configuration per user in a JSON file:

- Location: `~/.cashewnut/config.json`
- Structure: Profiles keyed by workspace name. The active profile is selected with `--workspace <name>` or by the `defaultWorkspace` setting.

Example configuration file:

```json
{
  "defaultWorkspace": "prod",
  "profiles": {
    "default": {
      "apiUrl": "http://localhost:3000",
      "apiKey": "<your-api-key>"
    },
    "prod": {
      "apiUrl": "https://api.cashewnut.com",
      "apiKey": "<your-api-key>"
    }
  }
}
```

Notes:

- If a profile is missing, `apiUrl` defaults to `http://localhost:3000` until set.
- `cashewnut auth:login` writes the `apiUrl` and `apiKey` for the active workspace profile.
- `cashewnut auth:login --workspace custom-workspace` writes the `apiUrl` and `apiKey` for a custom `custom-workspace` profile.
- `cashewnut auth:switch` sets the `defaultWorkspace` field, which is used when `--workspace` is not specified.
- `cashewnut auth:list` shows all configured workspaces and their authentication status.

## Troubleshooting

- Auth errors: run `cashewnut auth:login` again and ensure the API key has the required permissions.
- Typings out of date: restart `cashewnut app:dev` to refresh the client and types.
- Not seeing changes in dev: make sure dev mode is running (`cashewnut app:dev`).

## Contributing

### Development Setup

To contribute to the cashewnut-sdk package, clone the repository and install dependencies:

```bash
git clone https://github.com/cashewnuthq/cashewnut.git
cd cashewnut
yarn install
```

### Development Mode

Run the SDK build in watch mode to automatically rebuild on file changes:

```bash
npx nx run cashewnut-sdk:dev
```

This will watch for changes and rebuild the `dist` folder automatically.

### Production Build

Build the SDK for production:

```bash
npx nx run cashewnut-sdk:build
```

### Running the CLI Locally

After building, you can run the CLI directly:

```bash
npx nx run cashewnut-sdk:start -- <command>
# Example: npx nx run cashewnut-sdk:start -- auth:status
```

Or run the built CLI directly:

```bash
node packages/cashewnut-sdk/dist/cli.cjs <command>
```

### Resources

- See our [GitHub](https://github.com/cashewnuthq/cashewnut)
- Join our [Discord](https://discord.gg/cx5n4Jzs57)
