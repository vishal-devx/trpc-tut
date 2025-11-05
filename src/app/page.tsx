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


  return (
   <div>
     <h2>Hi There</h2>
     <p>Updated to test pr review agent</p>
   </div>
  );
}
