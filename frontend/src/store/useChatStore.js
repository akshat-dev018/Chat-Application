import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { useAuthStore } from "./useAuthAtore";

const SELECTED_USER_KEY = "chat-selected-user-id";

export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,
  isSelectedUserTyping: false,

  getUsers: async (options = {}) => {
    const { silent = false } = options;
    if (!silent) set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/users");
      const fetchedUsers = Array.isArray(res.data) ? res.data : [];

      const currentSelected = get().selectedUser;
      const savedUserId = localStorage.getItem(SELECTED_USER_KEY);
      const targetId = currentSelected?._id || savedUserId;
      const updatedSelected = targetId
        ? fetchedUsers.find((u) => u._id === targetId) || null
        : null;

      if (!updatedSelected && savedUserId) {
        localStorage.removeItem(SELECTED_USER_KEY);
      }

      set({ users: fetchedUsers, selectedUser: updatedSelected });
    } catch (error) {
      if (!silent) {
        toast.error(
          error.response?.data?.message ||
            error.response?.data?.error ||
            "Failed to load users"
        );
      }
    } finally {
      if (!silent) set({ isUsersLoading: false });
    }
  },

  getMessages: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ messages: Array.isArray(res.data) ? res.data : [] });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to load messages"
      );
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    if (!selectedUser) return false;
    try {
      const res = await axiosInstance.post(
        `/messages/send/${selectedUser._id}`,
        messageData
      );
      set({ messages: [...messages, res.data] });
      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to send message"
      );
      return false;
    }
  },

  setSelectedUser: (selectedUser) => {
    if (selectedUser?._id) {
      localStorage.setItem(SELECTED_USER_KEY, selectedUser._id);
    } else {
      localStorage.removeItem(SELECTED_USER_KEY);
    }
    set({ selectedUser, isSelectedUserTyping: false });
  },

  emitTyping: () => {
    const { selectedUser } = get();
    const socket = useAuthStore.getState().socket;
    if (!socket || !selectedUser) return;
    socket.emit("typing", { receiverId: selectedUser._id });
  },

  emitStopTyping: () => {
    const { selectedUser } = get();
    const socket = useAuthStore.getState().socket;
    if (!socket || !selectedUser) return;
    socket.emit("stopTyping", { receiverId: selectedUser._id });
  },

  subscribeToMessage: () => {
    const { selectedUser } = get();
    const socket = useAuthStore.getState().socket;
    if (!selectedUser || !socket) return;

    socket.off("newMessage");
    socket.off("typing");
    socket.off("stopTyping");

    socket.on("newMessage", (newMessage) => {
      const isMessageFromSelectedUser =
        String(newMessage.senderId) === String(selectedUser._id);
      if (!isMessageFromSelectedUser) return;

      const currentMessages = get().messages;
      if (currentMessages.some((m) => m._id === newMessage._id)) return;

      set({
        messages: [...currentMessages, newMessage],
        isSelectedUserTyping: false,
      });
    });

    socket.on("typing", ({ senderId }) => {
      if (String(senderId) === String(selectedUser._id)) {
        set({ isSelectedUserTyping: true });
      }
    });

    socket.on("stopTyping", ({ senderId }) => {
      if (String(senderId) === String(selectedUser._id)) {
        set({ isSelectedUserTyping: false });
      }
    });
  },

  unsubscribeToMessage: () => {
    const socket = useAuthStore.getState().socket;
    if (socket) {
      socket.off("newMessage");
      socket.off("typing");
      socket.off("stopTyping");
    }
    set({ isSelectedUserTyping: false });
  },

  clearChatState: () => {
    localStorage.removeItem(SELECTED_USER_KEY);
    set({
      messages: [],
      users: [],
      selectedUser: null,
      isSelectedUserTyping: false,
    });
  },
}));
