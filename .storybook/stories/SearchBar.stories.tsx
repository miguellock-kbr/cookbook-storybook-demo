import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { fn } from 'storybook/test';

import { SearchBar } from '../../src/components/SearchBar';

import React from 'react';

// A handy base query for most stories
const defaultQuery = {
  target: '',
  maxTime: 30,
  maxDifficulty: 'moderate' as const,
  filters: [] as string[],
};

const meta: Meta<typeof SearchBar> = {
  title: 'Components/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div style={{ padding: 24, maxWidth: 720 }}>
        <Story />
      </div>
    ),
  ],
  // Provide default fns for callbacks (you'll still see actions in the panel)
  args: {
    search: fn(),
    toggleDisplayFavorites: fn(),
  },
  argTypes: {
    search: { action: 'search' },
    toggleDisplayFavorites: { action: 'toggleDisplayFavorites' },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Reusable stateful render so the SearchBar works interactively in stories.
 * - Manages `query` and `displayFavorites` locally
 * - Wires up setSearchQuery and toggleDisplayFavorites
 */
const StatefulRender: Story['render'] = (args) => {
  const [query, setQuery] = React.useState(args.query ?? defaultQuery);
  const [displayFavorites, setDisplayFavorites] = React.useState(
    args.displayFavorites ?? false
  );

  return (
    <SearchBar
      {...args}
      query={query}
      setSearchQuery={(q) => {
        setQuery(q);
        // Optional: mirror in Actions panel
        args.search?.();
      }}
      displayFavorites={displayFavorites}
      // ToggleButtonGroup passes (event, value); this prop expects () => void,
      // so we ignore the args and just flip state.
      toggleDisplayFavorites={() => {
        setDisplayFavorites((v) => !v);
        args.toggleDisplayFavorites?.();
      }}
    />
  );
};

export const Default: Story = {
  name: 'Default',
  args: {
    query: defaultQuery,
    displayFavorites: false,
  },
  render: StatefulRender,
};

export const FavoritesView: Story = {
  name: 'Favorites View',
  args: {
    query: defaultQuery,
    displayFavorites: true,
  },
  render: StatefulRender,
};

export const WithInitialFilters: Story = {
  name: 'With Initial Filters',
  args: {
    query: {
      target: 'pasta',
      maxTime: 45,
      maxDifficulty: 'moderate',
      filters: ['Dinner', 'Italian'],
    },
    displayFavorites: false,
  },
  render: StatefulRender,
};

export const LongQuery: Story = {
  name: 'Long Query',
  args: {
    query: {
      target:
        'chicken with lemon garlic herb sauce and roasted vegetables',
      maxTime: 60,
      maxDifficulty: 'hard',
      filters: ['Dinner', 'High-Protein'],
    },
    displayFavorites: false,
  },
  render: StatefulRender,
};