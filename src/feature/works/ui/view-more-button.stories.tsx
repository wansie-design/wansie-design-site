import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ViewMoreButton } from "./view-more-button";

const meta = {
  title: "works/ViewMoreButton",
  component: ViewMoreButton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof ViewMoreButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ArrowRight: Story = {
  args: {
    rightIcon: "arrow-right",
  },
};

export const ArrowDown: Story = {
  args: {
    rightIcon: "arrow-down",
  },
};
