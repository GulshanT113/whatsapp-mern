export const isUserOnline = (onlineUsers, id) =>
  onlineUsers.some((u) => u.userId === id);

export const isSeen = (onlineUsers, selectedUser) =>
  onlineUsers.some((u) => u.userId === selectedUser?._id);
