import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PagePrimaryHeading } from "./page-primary-heading";

const meta = {
  title: "design-system/PagePrimaryHeading",
  component: PagePrimaryHeading,
  // parameters: { layout: "centered" },
  argTypes: {
    style: { control: "object" },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof PagePrimaryHeading>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "LOREM IPSUM",
  },
};

export const WithBackgroundImage: Story = {
  args: {
    children: "LOREM IPSUM",
    backgroundImgUrl: "/images/example-human.png",
  },
};
