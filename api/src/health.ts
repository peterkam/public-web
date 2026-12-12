import type { AzureFunction, Context, HttpRequest } from '@azure/functions';
const health: AzureFunction = async (context: Context, _request: HttpRequest): Promise<void> => {
  context.res = {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
    body: { status: 'ok', service: 'peterkam-api' },
  };
};
export default health;
