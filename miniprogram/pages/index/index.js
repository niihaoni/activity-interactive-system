// pages/index/index.js
const app = getApp();

Page({
  data: {
    // 可以放置一些页面数据，例如活动名称等
    activityName: "大型活动实时互动与评分系统"
  },

  onLoad() {
    // 页面加载时连接WebSocket
    app.connectSocket();
  },

  onUnload() {
    // 页面卸载时断开WebSocket
    app.disconnectSocket();
  },

  // 跳转到弹幕提问页面
  goToBarrage() {
    wx.navigateTo({
      url: '/pages/barrage/barrage'
    });
  },

  // 跳转到投票页面
  goToVote() {
    wx.navigateTo({
      url: '/pages/vote/vote'
    });
  },

  // 跳转到评分页面
  goToScore() {
    wx.navigateTo({
      url: '/pages/score/score'
    });
  }
});