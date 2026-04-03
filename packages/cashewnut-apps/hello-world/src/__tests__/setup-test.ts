import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { beforeAll } from 'vitest';

const CASHEWNUT_API_URL = process.env.CASHEWNUT_API_URL ?? 'http://localhost:3000';
const TEST_CONFIG_DIR = path.join(os.tmpdir(), '.cashewnut-sdk-test');

const assertServerIsReachable = async () => {
  let response: Response;

  try {
    response = await fetch(`${CASHEWNUT_API_URL}/healthz`);
  } catch {
    throw new Error(
      `Cashewnut server is not reachable at ${CASHEWNUT_API_URL}. ` +
        'Make sure the server is running before executing integration tests.',
    );
  }

  if (!response.ok) {
    throw new Error(`Server at ${CASHEWNUT_API_URL} returned ${response.status}`);
  }
};

beforeAll(async () => {
  await assertServerIsReachable();

  fs.mkdirSync(TEST_CONFIG_DIR, { recursive: true });

  const configFile = {
    profiles: {
      default: {
        apiUrl: process.env.CASHEWNUT_API_URL,
        apiKey: process.env.CASHEWNUT_API_KEY,
      },
    },
  };

  fs.writeFileSync(
    path.join(TEST_CONFIG_DIR, 'config.json'),
    JSON.stringify(configFile, null, 2),
  );
});
