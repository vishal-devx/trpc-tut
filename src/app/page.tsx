import { createTRPCClient, httpBatchLink } from '@trpc/client';
import { AppRouter } from "./server";

export default async function Home() {
  const trpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: 'http://localhost:3000',
    }),
  ],
});

const users = await trpc.userList.query();

// console.log("Users: ", users)
  console.log("THis is dummy log");


  return (
   <div>
    Hi there, hello
   </div>
  );
}
