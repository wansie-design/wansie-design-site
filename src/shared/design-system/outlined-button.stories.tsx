import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { OutlinedButton } from "./outlined-button";

const meta = {
  title: "design-system/OutlinedButton",
  component: OutlinedButton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof OutlinedButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ArrowRightAlignLeft: Story = {
  args: {
    rightIcon: "arrow-right",
    children: "View More",
    alignType: "left",
  },
};

export const ArrowDownAlignLeft: Story = {
  args: {
    rightIcon: "arrow-down",
    children: "View More",
    alignType: "left",
  },
};

export const ArrowRightAlignCenter: Story = {
  args: {
    rightIcon: "arrow-right",
    children: "Back",
    alignType: "center",
    className: "w-[100px]",
  },
};
