App({
  globalData: {
    serverUrl: 'ws://localhost:8080',
    activityId: '001',
    userId: '',
    socketTask: null
  },
  
  onLaunch() {
    this.globalData.userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    console.log('用户ID:', this.globalData.userId);
  },
  
  connectSocket() {
    if (this.globalData.socketTask) return;
    console.log('连接WebSocket服务器...');
    this.globalData.socketTask = {
      send: (data) => console.log('发送数据:', data),
      close: () => console.log('关闭连接')
    };
  },
  
  disconnectSocket() {
    if (this.globalData.socketTask) {
      this.globalData.socketTask.close();
      this.globalData.socketTask = null;
    }
  }
});
