import { WSClient } from "wsmini";

const ws = new WSClient('ws://localhost:8887');

await ws.connect();
console.log('connection successfull');

const speakers = await ws.rpc('getSpeakers');
console.log(speakers);

const result = await ws.rpc('ask');
console.log(result);

await ws.sub('speakers-list', (speakers) => {
  console.log(speakers);
});

