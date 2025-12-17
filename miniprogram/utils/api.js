// API接口封装
const app = getApp();

// 模拟数据存储
let mockData = {
  barrages: [],
  votes: [
    { id: 1, title: '您最喜欢哪个节目？', options: ['节目A', '节目B', '节目C', '节目D'], votes: [45, 32, 28, 15] },
    { id: 2, title: '活动时间安排是否合理？', options: ['非常合理', '比较合理', '一般', '不合理'], votes: [60, 30, 8, 2] }
  ],
  scores: [
    { id: 1, name: '节目A - 舞蹈表演', score: 9.2, voters: 128 },
    { id: 2, name: '节目B - 歌曲演唱', score: 8.8, voters: 115 },
    { id: 3, name: '节目C - 小品表演', score: 9.5, voters: 142 },
    { id: 4, name: '节目D - 乐器演奏', score: 8.6, voters: 98 }
  ]
};

// 发送弹幕
function sendBarrage(content) {
  return new Promise((resolve) => {
    const barrage = {
      id: Date.now(),
      userId: app.globalData.userId,
      content: content,
      time: new Date().toLocaleTimeString(),
      avatar: '/images/avatar.png' // 假设有一个默认头像
    };
    
    mockData.barrages.unshift(barrage);
    
    // 模拟网络延迟
    setTimeout(() => {
      resolve({ success: true, data: barrage });
    }, 300);
  });
}

// 获取弹幕列表
function getBarrages() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: mockData.barrages });
    }, 200);
  });
}

// 获取投票列表
function getVotes() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: mockData.votes });
    }, 200);
  });
}

// 提交投票
function submitVote(voteId, optionIndex) {
  return new Promise((resolve) => {
    const vote = mockData.votes.find(v => v.id === voteId);
    if (vote) {
      vote.votes[optionIndex]++;
    }
    
    setTimeout(() => {
      resolve({ success: true, data: vote });
    }, 300);
  });
}

// 获取节目列表
function getPrograms() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: mockData.scores });
    }, 200);
  });
}

// 提交评分
function submitScore(programId, score) {
  return new Promise((resolve) => {
    const program = mockData.scores.find(p => p.id === programId);
    if (program) {
      // 重新计算平均分
      const totalScore = program.score * program.voters + score;
      program.voters++;
      program.score = Math.round((totalScore / program.voters) * 10) / 10;
    }
    
    setTimeout(() => {
      resolve({ success: true, data: program });
    }, 300);
  });
}

module.exports = {
  sendBarrage,
  getBarrages,
  getVotes,
  submitVote,
  getPrograms,
  submitScore
};