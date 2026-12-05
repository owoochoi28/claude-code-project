import type { Meta, StoryObj } from '@storybook/react'
import { TextField } from './TextField'

const meta = {
  title: 'Components/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: { label: '이메일', placeholder: 'name@example.com' },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/LKQ4FJ4bTnCSjedbRpk931/Sample-File',
    },
  },
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithHelperText: Story = { args: { helperText: '로그인에 사용할 이메일입니다.' } }
export const Required: Story = { args: { required: true } }
export const Error: Story = {
  args: { defaultValue: 'wrong-email', error: '올바른 이메일 형식이 아닙니다.' },
}
export const Disabled: Story = { args: { disabled: true, defaultValue: 'name@example.com' } }

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <TextField {...args} size="sm" label="Small" />
      <TextField {...args} size="md" label="Medium" />
      <TextField {...args} size="lg" label="Large" />
    </div>
  ),
}
