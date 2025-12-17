const api = require('../../utils/api.js');

Page({
  data: {
    barrageContent: '',
    barrages: []
  },

  onLoad() {
    this.loadBarrages();
  },

  onInput(e) {
    this.setData({
      barrageContent: e.detail.value
    });
  },

  async sendBarrage() {
    if (!this.data.barrageContent.trim()) {
      wx.showToast({
        title: '请输入内容',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({ title: '发送中...' });
    
    try {
      const res = await api.sendBarrage(this.data.barrageContent);
      if (res.success) {
        wx.showToast({
          title: '发送成功',
          icon: 'success'
        });
        this.setData({
          barrageContent: ''
        });
        this.loadBarrages();
      }
    } catch (error) {
      wx.showToast({
        title: '发送失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  async loadBarrages() {
    try {
      const res = await api.getBarrages();
      if (res.success) {
        this.setData({
          barrages: res.data
        });
      }
    } catch (error) {
      console.error('加载弹幕失败', error);
    }
  },

  refreshBarrages() {
    wx.showLoading({ title: '刷新中...' });
    this.loadBarrages();
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '刷新成功',
        icon: 'success'
      });
    }, 500);
  }
});