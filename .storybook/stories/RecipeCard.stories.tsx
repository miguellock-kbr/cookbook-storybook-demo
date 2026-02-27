// stories/RecipeCard.stories.tsx
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { RecipeCard } from '../../src/components/RecipeCard';
import { fn } from 'storybook/test';

// IMPORTANT: We'll mock modules that RecipeCard depends on
// to keep Storybook happy and interactive.


// ---- Sample data ------------------------------------------------------------

type Recipe = {
  id: number;
  name: string;
  prep_time: string;
  category: string;
  ingredients: string[];
  dietary: string[];
  season: string;
  cuisine: string;
  difficulty: string;
  images: string[];
  steps: string[];
  story: string;
};

const sampleRecipe: Recipe = {
  id: 101,
  name: 'Lemon Herb Chicken',
  prep_time: '30 min',
  category: 'Dinner',
  ingredients: ['Chicken', 'Lemon', 'Garlic', 'Thyme', 'Olive Oil'],
  dietary: ['High-Protein', 'Gluten-Free'],
  season: 'Spring',
  cuisine: 'American',
  difficulty: 'moderate',
  images: ['../../public/bkup_img/DALL·E 2024-12-04 22.03.14 - A vibrant arrangement of fresh ingredients for Bruschetta with Tomato and Basil_ diced tomatoes, fresh basil leaves, whole garlic cloves, a sliced bag.webp'], // Put a file at: public/image_files/placeholder.jpg
  steps: [
    'Marinate chicken with lemon, garlic, thyme, olive oil, salt, pepper.',
    'Sear in pan until golden.',
    'Finish in oven until cooked through.',
  ],
  story:
    'A bright, zesty chicken dish perfect for weeknights. The lemon and herbs keep it fresh while the sear adds depth. Serve with roasted veggies or a crisp salad.',
};

// ---- Meta -------------------------------------------------------------------

const meta = {
  title: 'Components/RecipeCard',
  component: RecipeCard,
  parameters: {
    layout: 'centered',
    // Enable Next.js app router helpers (storybook/nextjs-vite understands this)
    nextjs: { appDirectory: true },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        {/* Constrain width so the card looks like a grid item */}
        <Story />
      </div>
    ),
  ],
  args: {
    // We only pass the required prop here; favorites and router are mocked
    recipe: sampleRecipe,
  },
} satisfies Meta<typeof RecipeCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---- Stories ----------------------------------------------------------------

export const Default: Story = {
  name: 'Default',
};

export const LongStoryText: Story = {
  name: 'Long Story Text',
  args: {
    recipe: {
      ...sampleRecipe,
      story:
        'This is a longer backstory for the recipe, explaining origins, techniques, and serving suggestions. ' +
        'You can see how it truncates within the card to maintain a tidy layout while still being informative. ' +
        'Try toggling favorites and clicking the card to see router actions.',
    },
  },
};
