import { it } from 'react-native-harness';
import { Platform } from 'react-native';

type TestPlatform = 'native' | 'web' | 'mock';

// Jest runs these tests against the JS mock that `createMMKV()` returns in tests.
const currentPlatform: TestPlatform =
  typeof process !== 'undefined' && process.env?.JEST_WORKER_ID != null
    ? 'mock'
    : Platform.OS === 'web'
      ? 'web'
      : 'native';

/**
 * `it` for a test that only works on some platforms.
 * Everywhere else it is reported as skipped, with `reason` in its name.
 */
export const itOn =
  (platforms: TestPlatform[], reason: string) =>
  (name: string, fn: Parameters<typeof it>[1]) =>
    platforms.includes(currentPlatform)
      ? it(name, fn)
      : it.skip(`${name} (${reason})`, fn);
