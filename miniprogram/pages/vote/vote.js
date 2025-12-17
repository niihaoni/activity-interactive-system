const api = require('../../utils/api.js');

Page({
  data: {
    votes: [],
    selectedOptions: {}
  },

  onLoad() {
    this.loadVotes();
  },

  async loadVotes() {
    wx.showLoading({ title: '加载中...' });
    try {
      const res = await api.getVotes();
      if (res.success) {
        this.setData({
          votes: res.data
        });
      }
    } catch (error) {
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  selectOption(e) {
    const { voteId, optionIndex } = e.currentTarget.dataset;
    this.setData({
      [`selectedOptions[${voteId}]`]: optionIndex
    });
  },

  async submitVote(e) {
    const { voteId } = e.currentTarget.dataset;
    const optionIndex = this.data.selectedOptions[voteId];

    if (optionIndex === undefined) {
      wx.showToast({
        title: '请选择选项',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({ title: '提交中...' });
    
    try {
      const res = await api.submitVote(voteId, optionIndex);
      if (res.success) {
        wx.showToast({
          title: '投票成功',
          icon: 'success'
        });
        this.loadVotes();
      }
    } catch (error) {
      wx.showToast({
        title: '投票失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  }
});