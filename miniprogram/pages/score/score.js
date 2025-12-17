const api = require('../../utils/api.js');

Page({
  data: {
    programs: [],
    selectedScores: {}
  },

  onLoad() {
    this.loadPrograms();
  },

  async loadPrograms() {
    wx.showLoading({ title: '加载中...' });
    try {
      const res = await api.getPrograms();
      if (res.success) {
        this.setData({
          programs: res.data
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

  selectScore(e) {
    const { programId, score } = e.currentTarget.dataset;
    this.setData({
      [`selectedScores[${programId}]`]: score
    });
  },

  async submitScore(e) {
    const { programId } = e.currentTarget.dataset;
    const score = this.data.selectedScores[programId];

    if (!score) {
      wx.showToast({
        title: '请选择评分',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({ title: '提交中...' });
    
    try {
      const res = await api.submitScore(programId, score);
      if (res.success) {
        wx.showToast({
          title: '评分成功',
          icon: 'success'
        });
        // 清除该节目的评分选择
        this.setData({
          [`selectedScores[${programId}]`]: null
        });
        this.loadPrograms();
      }
    } catch (error) {
      wx.showToast({
        title: '评分失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  }
});