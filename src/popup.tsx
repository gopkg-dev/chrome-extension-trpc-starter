import { chromeLink } from "trpc-browser/link";
import { trpc } from "~lib/trpc/client";
import superJSON from "superjson";

import "~style.css"
import { withTRPC } from "~hooks/useTRPCPage";
import { Button } from "~components/ui/button";

const port = chrome.runtime.connect();
const trpcClient = trpc.createClient({
    links: [chromeLink({ port })],
    transformer: superJSON
});

function IndexPopup() {
    const { data } = trpc.greeting.useQuery()
    const { mutate: openNewTab, error: errorMessage } = trpc.openNewTab.useMutation();
    const { mutate: openTabsPage, error: errorMessageTabs } = trpc.openTabsPage.useMutation();
    trpc.subscribeToAnything.useSubscription(undefined, {
        onData(data) {
            console.log('data', data);
        },
        onError(error) {
            console.error('error', error);
        },
    });
    return (
        <div className="flex w-[400px] h-[400px] flex-col items-center justify-center">
            <h2>Extension using tRPC & Plasmo</h2>
            <p>{data?.message}</p>
            {errorMessage && <p style={{ color: 'red' }}>{errorMessage?.message}</p>}
            {errorMessageTabs && <p style={{ color: 'red' }}>{errorMessageTabs?.message}</p>}
            <Button variant="outline" onClick={() => openNewTab({ url: "https://www.google.com" })}>Open new tab</Button>
            <Button variant="outline" onClick={() => openTabsPage({ url: "./tabs/index.html" })}>Open Tabs</Button>
        </div >
    )
}

export default withTRPC(IndexPopup, trpcClient);
