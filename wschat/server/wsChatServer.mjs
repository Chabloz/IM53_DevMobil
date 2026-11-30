import { WSServerRoomManager, WSServerRoom, WSServerError } from 'wsmini';

const wsServer = new WSServerRoomManager({
  port: 8889,
  origins: '*',
  maxUsersByRoom: 1000,
  usersCanCreateRoom: false,
  usersCanNameRoom: false,
  usersCanListRooms: false,
  roomClass: class extends WSServerRoom {
    onMsg(msg, clientMeta, client) {
      return {
        time: Date.now(),
        user: 'User-' + clientMeta.id.slice(0, 4),
        message: msg
      };
    }
  }
});

wsServer.addRpc('hello', () => 'world');

wsServer.start();