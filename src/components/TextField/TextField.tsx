import { useId, type ComponentProps, type ReactNode } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/cn'

const inputVariants = cva(
  'w-full rounded-md border bg-surface text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      size: {
        sm: 'h-8 px-2.5 text-sm',
        md: 'h-10 px-3 text-sm',
        lg: 'h-12 px-4 text-base',
      },
      invalid: {
        true: 'border-danger focus-visible:ring-danger',
        false: 'border-border',
      },
    },
    defaultVariants: { size: 'md', invalid: false },
  },
)

export interface TextFieldProps extends Omit<ComponentProps<'input'>, 'size'> {
  /** 입력창 위에 표시되는 라벨 */
  label?: ReactNode
  /** 입력창 아래 도움말 */
  helperText?: ReactNode
  /** 에러 메시지. 값이 있으면 에러 상태가 됩니다. */
  error?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export function TextField({
  id,
  label,
  helperText,
  error,
  size,
  className,
  required,
  ...props
}: TextFieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const descId = `${inputId}-desc`
  const invalid = Boolean(error)
  const description = error ?? helperText

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {label}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </label>
      )}
      <input
        id={inputId}
        required={required}
        aria-invalid={invalid || undefined}
        aria-describedby={description ? descId : undefined}
        className={inputVariants({ size, invalid })}
        {...props}
      />
      {description && (
        <p
          id={descId}
          className={cn('text-xs', invalid ? 'text-danger' : 'text-muted-foreground')}
        >
          {description}
        </p>
      )}
    </div>
  )
}
