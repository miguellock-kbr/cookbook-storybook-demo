// .storybook/preview.tsx
import type { Preview } from '@storybook/nextjs-vite';
import React from 'react';
import { StyledEngineProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Your app providers
import { ThemeProvider as AppThemeProvider } from '../src/context/ThemeContext';
import ThemeProvider from '../src/theme/ThemeProvider';
import { FavoritesProvider } from '../src/context/FavoritesContext';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    a11y: { test: 'todo' },
    layout: 'centered',
    nextjs: { appDirectory: true },
  },
  decorators: [
    (Story) => (
      <StyledEngineProvider injectFirst>
        {/* Mirrors your app’s provider order */}
        <AppThemeProvider>
          <ThemeProvider>
            <FavoritesProvider>
              {/* ThemeProvider already includes CssBaseline in your app,
                  so keeping a single CssBaseline here is fine.
                  If you see double-reset side effects, remove this one. */}
              <CssBaseline />
              <div style={{ minWidth: 340 }}>
                <Story />
              </div>
            </FavoritesProvider>
          </ThemeProvider>
        </AppThemeProvider>
      </StyledEngineProvider>
    ),
  ],
};

export default preview;