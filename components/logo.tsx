import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  width = 150,
  height = 150,
  priority = false,
}: {
  className?: string
  width?: number
  height?: number
  priority?: boolean
}) {
  return (
    <Image
      src="/butterly-bakes-logo.svg"
      alt="Butterly Bakes"
      width={width}
      height={height}
      priority={priority}
      className={cn('h-auto w-auto select-none', className)}
    />
  )
}
