# Browser Extension Serverless Functions

Serverless functions for the Cashewnut browser extension. These functions handle API interactions between the browser extension and the Cashewnut backend.

## Overview

This package contains serverless functions that are deployed to your Cashewnut workspace. The browser extension calls these functions to create and retrieve records in Cashewnut CRM.

## Functions

### Create Person
**Endpoint:** `/s/create/person`

Creates a new person record in Cashewnut from LinkedIn profile data.

**Parameters:**
- `firstName` (string) - Person's first name
- `lastName` (string) - Person's last name

**Response:** Created person object

### Create Company
**Endpoint:** `/s/create/company`

Creates a new company record in Cashewnut from LinkedIn company profile data.

**Parameters:**
- `name` (string) - Company name

**Response:** Created company object

### Get Person
**Endpoint:** `/s/get/person`

Retrieves an existing person record from Cashewnut (placeholder implementation).

### Get Company
**Endpoint:** `/s/get/company`

Retrieves an existing company record from Cashewnut (placeholder implementation).

## Setup

### Prerequisites

- **Cashewnut CLI** installed globally:
  ```bash
  npm install -g cashewnut-cli
  ```
- **API Key** from your Cashewnut workspace:
  - Go to https://cashewnut.com/settings/api-webhooks
  - Generate an API key

### Configuration

1. **Authenticate with Cashewnut CLI:**
   ```bash
   cashewnut auth login
   ```

2. **Sync serverless functions to your workspace:**
   ```bash
   cashewnut app sync
   ```

3. **Configure environment variables:**
   - `CASHEWNUT_API_URL` - Your Cashewnut API URL (e.g., `https://your-workspace.cashewnut.com`)
   - `CASHEWNUT_API_KEY` - Your Cashewnut API key (marked as secret)

Environment variables can be configured via the Cashewnut CLI or the Cashewnut web interface after syncing.

## How It Works

1. The browser extension extracts data from LinkedIn profiles
2. The extension calls the serverless functions via the background script
3. Serverless functions authenticate with your Cashewnut API using the configured API key
4. Functions create or retrieve records in your Cashewnut workspace
5. Response is sent back to the extension for user feedback

## File Structure

```
serverlessFunctions/
├── create-person/
│   ├── serverlessFunction.manifest.jsonc  # Function configuration
│   └── src/
│       └── index.ts                        # Function implementation
├── create-company/
│   ├── serverlessFunction.manifest.jsonc
│   └── src/
│       └── index.ts
├── get-person/
│   ├── serverlessFunction.manifest.jsonc
│   └── src/
│       └── index.ts
└── get-company/
    ├── serverlessFunction.manifest.jsonc
    └── src/
        └── index.ts
```

## Development

These functions are managed by the Cashewnut CLI and are deployed to your workspace. After making changes:

1. Update the function code in `src/index.ts`
2. Run `cashewnut app sync` to deploy changes to your workspace
3. Test the functions via the browser extension or Cashewnut API directly

## Related Packages

- **`cashewnut-browser-extension`** - The main browser extension that calls these functions
- See `packages/cashewnut-browser-extension/README.md` for the complete extension documentation
