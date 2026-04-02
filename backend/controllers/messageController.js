const Message = require("../models/Message");
const Conversation = require("../models/Conversation");

// ================= SEND MESSAGE =================

exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, text } = req.body;

    const senderId = req.user._id;

    // check if conversation exists

    let conversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });

    // create conversation if not exists

    if (!conversation) {
      conversation = await Conversation.create({
        members: [senderId, receiverId],
      });
    }

    // create message

    const newMessage = await Message.create({
      conversationId: conversation._id,
      sender: senderId,
      text,
    });

    // res.status(201).json(newMessage); // old version.

    const io = req.app.get("io"); // new version
    io.emit("newMessage", newMessage);
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= GET CHAT HISTORY =================

exports.getMessages = async (req, res) => {
  try {
    const { receiverId } = req.params;

    const senderId = req.user._id;

    const conversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      return res.json([]);
    }

    const messages = await Message.find({
      conversationId: conversation._id,
    });

    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
