import { RefreshCw, X } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { DEFAULT_AVATAR, formatLastSeen } from "../lib/utils";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser, getMessages, isMessagesLoading } =
    useChatStore();

  if (!selectedUser) return null;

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
                  selectedUser.isOnline ? "bg-green-500" : "bg-zinc-500"
                }`}
              />
            </div>
          </div>

          {/* User info */}
          <div>
            <h3 className="font-medium">{selectedUser.fullName}</h3>
            <p className="text-sm text-base-content/70">
              {selectedUser.isOnline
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
