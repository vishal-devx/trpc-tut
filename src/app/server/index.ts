import z from "zod";
import prisma from "../utils/db";
import { publicProcedure, router } from "./trpc";
import { createHTTPServer } from "@trpc/server/adapters/standalone";

export const appRouter = router({
    userList: publicProcedure
        .query(async () => {
            const users = await prisma.user.findMany({});
            return users;
        }),
    userById: publicProcedure
        .input(z.number())
        .query(async (opts) => {
            const { input } = opts;
            const user = await prisma.user.findFirst({ where: { id: input }})

            return user;
        }),

    userCreate: publicProcedure
        .input(z.object({ name: z.string(), email: z.string() }))
        .mutation(async (opts) => {
            const { input } = opts;
            const user = await prisma.user.create({ data: input });

            return user;
        })
})

export type AppRouter = typeof appRouter;

const server = createHTTPServer({
    router: appRouter,
});

server.listen(3000);