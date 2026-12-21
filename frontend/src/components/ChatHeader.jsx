import { RefreshCw, X } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthAtore";
import { DEFAULT_AVATAR, formatLastSeen } from "../lib/utils";

const ChatHeader = () => {
  const {
    selectedUser,
    setSelectedUser,
    getMessages,
    isMessagesLoading,
    isSelectedUserTyping,
  } = useChatStore();
  const { onlineUsers } = useAuthStore();

  if (!selectedUser) return null;

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className="p-2.5 border-b border-base-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="avatar">
            <div className="size-10 rounded-full relative">
              <img
                src={selectedUser.profilePic || DEFAULT_AVATAR}
                alt={selectedUser.fullName}
              />
              <span
                className={`absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-base-100 ${
                  isOnline ? "bg-green-500" : "bg-zinc-500"
                }`}
              />
            </div>
          </div>

          {/* User info */}
          <div>
            <h3 className="font-medium">{selectedUser.fullName}</h3>
            <p
              className={`text-sm ${
                isSelectedUserTyping
                  ? "text-primary font-medium"
                  : isOnline
                  ? "text-green-500"
                  : "text-base-content/70"
              }`}
            >
              {isSelectedUserTyping
                ? "Typing..."
                : isOnline
                ? "Online"
                : formatLastSeen(selectedUser.lastSeen)}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn btn-ghost btn-sm btn-circle"
            title="Reload messages"
            onClick={() => getMessages(selectedUser._id)}
            disabled={isMessagesLoading}
          >
            <RefreshCw
              className={`size-4 ${isMessagesLoading ? "animate-spin" : ""}`}
            />
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm btn-circle"
            title="Close chat"
            onClick={() => setSelectedUser(null)}
          >
            <X className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
