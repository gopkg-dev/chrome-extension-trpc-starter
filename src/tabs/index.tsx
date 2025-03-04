import { chromeLink } from "trpc-browser/link";
import { LoginForm } from "~components/login-form"
import { trpc } from "~lib/trpc/client";
import { withTRPC } from "~hooks/useTRPCPage";
import superJSON from "superjson";
import "~style.css"

const port = chrome.runtime.connect();
const trpcClient = trpc.createClient({
  links: [chromeLink({ port })],
  transformer: superJSON
});

function IndexPopup() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  )
}

export default withTRPC(IndexPopup, trpcClient);
