export const toastMessages = {
  add: [
    '新任务已就位，加油！💪',
    '好的，已记录！冲冲冲！🚀',
    '任务添加成功，你真棒！✨',
    '又多了一个目标，离成功更近了！🎯',
    '已添加！保持专注！🔥'
  ],
  remove: [
    '任务已移除！轻装上阵～',
    '再见啦，不需要的任务！👋',
    '清理完毕，清爽！🧹',
    '已删除！保持精简！✂️'
  ],
  move: [
    '任务状态已更新！📈',
    '移动成功！继续前进！🏃',
    '很好，状态变了！🔄',
    '任务流转中，越来越棒！🌊'
  ],
  star: [
    '星标已点亮！⭐',
    '重要任务标记成功！🌟',
    '已加星，别忘记哦！💫'
  ],
  unstar: [
    '星标已取消',
    '不再重点关注啦',
    '星标已移除'
  ],
  urgent: [
    '紧急标记已添加！🔴',
    '这个很急，优先处理！⚡',
    '已标记为紧急！🚨'
  ],
  unurgent: [
    '紧急标记已取消',
    '不再紧急了～',
    '已取消紧急'
  ],
  reset: [
    '看板已重置！重新开始！🌈',
    '清空完毕！新的开始！✨',
    '已重置！从零出发！🆕'
  ],
  done: [
    '恭喜完成！太棒了！🎉',
    '又完成一个！继续加油！🎊',
    '任务完成！你是最棒的！🏆',
    '搞定！成就感满满！💪'
  ]
}

export function getRandomMessage(type) {
  const messages = toastMessages[type]
  if (!messages || messages.length === 0) return '操作成功！'
  return messages[Math.floor(Math.random() * messages.length)]
}