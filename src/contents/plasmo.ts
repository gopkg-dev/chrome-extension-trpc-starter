import type { PlasmoCSConfig } from 'plasmo';
import { relay } from 'trpc-browser/relay';
import { autoConnect } from 'trpc-browser/shared/chrome';

export const config: PlasmoCSConfig = {
  matches: ['https://www.google.com/*'],
};

void autoConnect(
  () => chrome.runtime.connect(),
  (port) => {
    return relay(window, port); // return so it has the cleanup function for disconnect
  },
).then(() => {
  return console.log('Content script loaded - bridge initialized');
});