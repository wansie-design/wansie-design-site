import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PagePrimaryHeading } from "./page-primary-heading";

const meta = {
  title: "design-system/PagePrimaryHeading",
  component: PagePrimaryHeading,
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
    backgroundImgUrls: {
      "@1x": "/images/heading-bg-human-and-clothes.png",
      "@2x": "/images/heading-bg-human-and-clothes@2x.png",
    },
  },
};
