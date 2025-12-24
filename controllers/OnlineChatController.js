const models = require("../models");
const OnlineChat = models.OnlineChat;
const Live = models.Live;

exports.add_OnlineChatUsers = async (userID, socket_id, liveID, chatRoomID) => {
  const OnlineUser = await OnlineChat.findOne({
    where: {
      online_userID: userID,
      liveID,
    },
    raw: true,
  });

  !OnlineUser &&
    (await OnlineChat.create({
      online_userID: userID,
      socketID: socket_id,
      liveID,
      chatRoomID,
      //categoryID,
    }));
};

exports.remove_OnlineChatUsers = async (userID, liveID) => {
  await OnlineChat.destroy({
    where: {
      online_userID: userID,
      liveID,
    },
    raw: true,
  });
};

