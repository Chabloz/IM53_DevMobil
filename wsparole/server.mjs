import { WSServerPubSub } from 'wsmini';

const wsServer = new WSServerPubSub({
  port: 8887,
  origins: '*',
});

const speakers = ['test'];

wsServer.addRpc('getSpeakers', () => {
  return speakers;
});

wsServer.addRpc('ask', (_, clientMeta) => {
  const id = clientMeta.id;
  if (speakers.find(((cid) => cid === id)))  {
    throw WSServerError('error ....');
  }
  speakers.push(id);
  wsServer.pub('speakers-list', speakers);
  return speakers;
})

wsServer.addChannel('speakers-list', { usersCanPub: false});

wsServer.start();

