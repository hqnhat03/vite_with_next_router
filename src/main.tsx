import { Routes } from '@generouted/react-router/lazy';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './components/theme-provider';
import { PageLoading } from './components/ui/page-loading';

import './index.css';
import './lib/i18n';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme" attribute="class">
    <QueryClientProvider client={queryClient}>
      <Suspense 
        fallback={<PageLoading fullScreen />}
      >
        <Routes />
      </Suspense>
    </QueryClientProvider>
  </ThemeProvider>
);
