import axios from 'axios';

type Stack = 'frontend' | 'backend';
type Level = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
type Package =
  | 'api'
  | 'component'
  | 'hook'
  | 'page'
  | 'state'
  | 'style'
  | 'auth'
  | 'config'
  | 'middleware'
  | 'utils';

// Browser-compatible wrapper around the Log function
// Reads token from Vite env instead of process.env
export const Log = async (
  stack: Stack,
  level: Level,
  pkg: Package | string,
  message: string
): Promise<void> => {
  try {
    const token = import.meta.env.VITE_ACCESS_TOKEN;

    if (!token) {
      console.error('Log failed: No VITE_ACCESS_TOKEN found in environment.');
      return;
    }

    const response = await axios.post(
      '/api/logs',
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (response.data && response.data.logID) {
      console.info(`[Logger Success] logID: ${response.data.logID}`);
    }
  } catch (error: any) {
    // Don't crash the app if logging fails
    console.error(
      'Log failed: Could not send log to server.',
      error.response?.data || error.message
    );
  }
};
