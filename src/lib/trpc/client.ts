import { createTRPCReact } from '@trpc/react-query'
import type { AppRouter } from '~background'

export const trpc = createTRPCReact<AppRouter>();