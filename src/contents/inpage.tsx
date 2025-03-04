import type { PlasmoCSConfig } from 'plasmo';
import { type FC } from 'react';
import { windowLink } from 'trpc-browser/link';
import cssText from "data-text:~style.css"
import { trpc } from '~lib/trpc/client';
import superJSON from 'superjson'
import { withTRPC } from '~hooks/useTRPCPage';
import { Button } from '~components/ui/button';

console.log('inpage script loaded');

export const config: PlasmoCSConfig = {
  matches: ['https://www.google.com/*'],
  world: 'MAIN',
};

const trpcClient = trpc.createClient({
  links: [/* 👉 */ windowLink({ window })],
  transformer: superJSON
})

// This function is used to get the CSS style of the extension
export const getStyle = () => {
  const baseFontSize = 14
  let updatedCssText = cssText.replaceAll(":root", ":host(plasmo-csui)")
  const remRegex = /([\d.]+)rem/g
  updatedCssText = updatedCssText.replace(remRegex, (_match, remValue) => {
    const pixels = parseFloat(remValue) * baseFontSize
    return `${pixels}px`
  })
  const style = document.createElement("style")
  style.textContent = updatedCssText
  return style
}

const ExtensionInpageUi: FC = () => {
  console.log("ExtensionInpageUi");
  console.log('trpcClient:', trpcClient);
  const { data } = trpc.greeting.useQuery()
  const { mutate: openNewTab, error: errorMessage, isLoading } = trpc.openNewTab.useMutation();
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
      {isLoading && <p>Loading...</p>}
      <Button variant="outline" onClick={() => openNewTab({ url: "https://www.google.com" })}>Open new tab</Button>
    </div >
  )
};

export default withTRPC(ExtensionInpageUi, trpcClient);