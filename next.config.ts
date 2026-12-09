import type { NextConfig } from 'next';

import './src/env/env.client';
import './src/env/env.server';

const nextConfig: NextConfig = {
  typedRoutes: true,
  reactCompiler: true,
  logging: { fetches: { fullUrl: true, hmrRefreshes: true }, browserToTerminal: true },
  experimental: {
    inlineCss: true,
    mcpServer: true,
    requestInsights: true,
    turbopackRustReactCompiler: true,
    turbopackGc: true,
    turbopackLazyDynamicImports: true,
    turbopackPluginRuntimeStrategy: 'forceWorkerThreads',
    useTypeScriptCli: true,
  },
};

export default nextConfig;
