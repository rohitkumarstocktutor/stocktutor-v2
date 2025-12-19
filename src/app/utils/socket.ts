import { io } from "socket.io-client";
import { url } from "../services/url";


const server_url = `${url}`

export const socket = io(`https://api.stocktutor.com`, {
    autoConnect: false,

});

export const connectToServerSocket = () => {
    socket.connect();
};

export const onSocketConnect = (callBackFn: any) => {
    socket.on("connect", callBackFn);
};

export const forceReconnectToServerSocket = () => {
    socket.disconnect().connect();
};

export const disconnectToServerSocket = () => {
    socket.disconnect();
};

export const joinRoom = (roomId: any) => {
    socket.emit("joinRoom", { id: roomId });
};
export const leaveRoom = (roomId: any) => {
    socket.emit("leaveRoom", { id: roomId });
};

export const getSocketId = () => {
    return socket.id;
};

export const listenToAnyEvent = (callBackFn: any) => {
    socket.onAny(callBackFn);
   
}

export const listenToMessages = (callBackFn: any) => {
    socket.on("message", callBackFn);
   
};
export const sendMessage = async (obj: any) => {
    socket.emit("message", obj);
};