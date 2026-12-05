import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from '../Badge/Badge'
import { Button } from '../Button/Button'
import { TextField } from '../TextField/TextField'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './Card'

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/LKQ4FJ4bTnCSjedbRpk931/Sample-File',
    },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="w-96">
      <CardHeader>
        <CardTitle>카드 제목</CardTitle>
        <CardDescription>카드에 대한 짧은 설명입니다.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">본문 콘텐츠가 들어가는 영역입니다.</p>
      </CardContent>
      <CardFooter className="justify-end">
        <Button variant="ghost">취소</Button>
        <Button>확인</Button>
      </CardFooter>
    </Card>
  ),
}

export const FormExample: Story = {
  render: (args) => (
    <Card {...args} className="w-96">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>계정 만들기</CardTitle>
          <Badge variant="primary">Beta</Badge>
        </div>
        <CardDescription>이메일과 비밀번호를 입력하세요.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <TextField label="이메일" type="email" placeholder="name@example.com" required />
        <TextField label="비밀번호" type="password" helperText="8자 이상 입력하세요." required />
      </CardContent>
      <CardFooter>
        <Button className="w-full">가입하기</Button>
      </CardFooter>
    </Card>
  ),
}
