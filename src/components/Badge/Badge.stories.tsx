import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './Badge'

const variants = ['neutral', 'primary', 'success', 'warning', 'danger'] as const

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Badge' },
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/LKQ4FJ4bTnCSjedbRpk931/Sample-File',
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Subtle: Story = {
  render: (args) => (
    <div className="flex gap-2">
      {variants.map((v) => (
        <Badge key={v} {...args} variant={v} appearance="subtle">{v}</Badge>
      ))}
    </div>
  ),
}

export const Solid: Story = {
  render: (args) => (
    <div className="flex gap-2">
      {variants.map((v) => (
        <Badge key={v} {...args} variant={v} appearance="solid">{v}</Badge>
      ))}
    </div>
  ),
}
