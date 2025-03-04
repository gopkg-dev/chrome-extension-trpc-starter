import { z } from "zod";
import { createChromeHandler } from 'trpc-browser/adapter';
import { observable } from "@trpc/server/observable";
import { publicProcedure, router } from "~lib/trpc/sever";

console.log("HELLO WORLD FROM BGSCRIPTS")

const appRouter = router({
    greeting: publicProcedure.query(async () => ({ message: 'Hello World 🎉' })),
    openNewTab: publicProcedure.input(z.object({ url: z.string().url() })).mutation(async ({ input }) => {
        await chrome.tabs.create({ url: input.url, active: true });
    }),
    openTabsPage: publicProcedure.input(z.object({ url: z.string().startsWith('./') })).mutation(async ({ input }) => {
        await chrome.tabs.create({ url: input.url, active: true });
    }),
    login: publicProcedure.input(z.object({ username: z.string(), password: z.string() })).mutation(async ({ input }) => {
        // mock login
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (input.username === "admin" && input.password === "admin") {
            return {
                success: true,
                message: "Login successful"
            }
        } else {
            return {
                success: false,
                message: "Login failed"
            }
        }
    }),
    subscribeToAnything: publicProcedure.subscription(() => {
        return observable<string | undefined>((emit) => {
            const interval = setInterval(() => {
                emit.next(new Date().toISOString());
            }, 1000);
            return () => clearInterval(interval);
        });
    }),
});

export type AppRouter = typeof appRouter;

createChromeHandler({ router: appRouter });

export { }