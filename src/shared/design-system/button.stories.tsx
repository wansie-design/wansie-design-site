import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/shared/design-system/button";

const meta = {
  title: "design-system/Button",
  component: Button,
  parameters: { layout: "centered" },
  argTypes: {
    style: { control: "object" },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: "button",
    children: "ボタンのテキスト",
  },
};

export const Disabled: Story = {
  args: {
    type: "button",
    children: "ボタンのテキスト",
    disabled: true,
  },
};
