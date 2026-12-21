import { useChatStore } from "../store/useChatStore";
import { useEffect, useRef } from "react";

import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeletons/MessageSkeleton";
import { useAuthStore } from "../store/useAuthAtore";
import { DEFAULT_AVATAR, formatMessageTime } from "../lib/utils";

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    isSelectedUserTyping,
    subscribeToMessage,
    unsubscribeToMessage,
  } = useChatStore();
  const { authUser, socket } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (!selectedUser?._id) return;
    getMessages(selectedUser._id);
  }, [selectedUser?._id, getMessages]);

  useEffect(() => {
    if (!selectedUser?._id || !socket) return;
    subscribeToMessage();

    return () => unsubscribeToMessage();
  }, [selectedUser?._id, socket, subscribeToMessage, unsubscribeToMessage]);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isSelectedUserTyping]);

  if (isMessagesLoading) {
    return (
      <div className="flex-1 flex flex-col overflow-auto">
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-auto">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && !isSelectedUserTyping ? (
          <div className="flex items-center justify-center h-full text-base-content/50 text-sm">
            No messages yet. Say hello!
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={message._id}
              className={`chat ${
                message.senderId === authUser._id ? "chat-end" : "chat-start"
              }`}
              ref={
                !isSelectedUserTyping && index === messages.length - 1
                  ? messageEndRef
                  : null
              }
            >
              <div className="chat-image avatar">
                <div className="size-10 rounded-full border border-base-300">
                  <img
                    src={
                      message.senderId === authUser._id
                        ? authUser.profilePic || DEFAULT_AVATAR
                        : selectedUser.profilePic || DEFAULT_AVATAR
                    }
                    alt="profile pic"
                  />
                </div>
              </div>
              <div className="chat-header mb-1">
                <time className="text-xs opacity-50 ml-1">
                  {formatMessageTime(message.createdAt)}
                </time>
              </div>
              <div className="chat-bubble flex flex-col">
                {message.image && (
                  <img
                    src={message.image}
                    alt="Attachment"
                    className="sm:max-w-[200px] rounded-md mb-2"
                  />
                )}
                {message.text && <p>{message.text}</p>}
              </div>
            </div>
          ))
        )}

        {isSelectedUserTyping && (
          <div className="chat chat-start" ref={messageEndRef}>
            <div className="chat-image avatar">
              <div className="size-10 rounded-full border border-base-300">
                <img
                  src={selectedUser.profilePic || DEFAULT_AVATAR}
                  alt={selectedUser.fullName}
                />
              </div>
            </div>
            <div className="chat-bubble flex items-center gap-1.5 text-sm">
              <span className="loading loading-dots loading-xs" />
              <span className="opacity-70">Typing...</span>
            </div>
          </div>
        )}
      </div>

      <MessageInput />
    </div>
  );
};

export default ChatContainer;
