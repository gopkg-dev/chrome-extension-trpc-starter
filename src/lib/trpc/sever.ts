import { initTRPC } from '@trpc/server'
import superJSON from 'superjson'

const trpc = initTRPC.create({
  isServer: false,
  allowOutsideOfServer: true,
  transformer: superJSON
})

export const router = trpc.router;
export const publicProcedure = trpc.procedure;