// Survey Data
const surveyData = {
  sample: {
    total: 26,
    grade: { freshman: 22, sophomore: 1, junior: 2, senior: 1 },
    gender: { male: 15, female: 11 }
  },
  results: {
    majorSatisfaction: { label: '专业满意度', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [19.23, 7.69, 23.08, 23.08, 26.92], male: [20.00, 13.33, 26.67, 20.00, 20.00], female: [18.18, 0.00, 18.18, 27.27, 36.36], freshman: [18.18, 9.09, 22.73, 22.73, 27.27], colors: ['#B8D4C8', '#F4A896', '#E8C87D', '#E8E4E1', '#D4A5A5'] },
    coursePressure: { label: '课程压力程度', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [19.23, 23.08, 23.08, 15.38, 19.23], male: [20.00, 26.67, 20.00, 20.00, 13.33], female: [18.18, 18.18, 27.27, 9.09, 27.27], freshman: [18.18, 22.73, 22.73, 13.64, 22.73], colors: ['#B8D4C8', '#E8C87D', '#E8C87D', '#E8E4E1', '#D4A5A5'] },
    roommateRelation: { label: '室友相处关系', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [23.08, 30.77, 26.92, 15.38, 3.85], male: [26.67, 33.33, 26.67, 13.33, 0.00], female: [18.18, 27.27, 27.27, 18.18, 9.09], freshman: [22.73, 27.27, 27.27, 18.18, 4.55], colors: ['#B8D4C8', '#B8D4C8', '#B8D4C8', '#E8E4E1', '#D4A5A5'] },
    belonging: { label: '学校归属感', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [23.08, 23.08, 26.92, 23.08, 3.85], male: [26.67, 20.00, 26.67, 26.67, 0.00], female: [18.18, 27.27, 27.27, 18.18, 9.09], freshman: [22.73, 22.73, 27.27, 22.73, 4.55], colors: ['#E8C87D', '#E8C87D', '#E8C87D', '#E8E4E1', '#D4A5A5'] },
    diningSatisfaction: { label: '餐饮满意度', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [30.77, 11.54, 26.92, 11.54, 19.23], male: [33.33, 13.33, 26.67, 13.33, 13.33], female: [27.27, 9.09, 27.27, 9.09, 27.27], freshman: [31.82, 9.09, 27.27, 13.64, 18.18], colors: ['#B8D4C8', '#E8C87D', '#B8D4C8', '#E8E4E1', '#D4A5A5'] },
    infrastructure: { label: '基础设施满意度', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [30.77, 15.38, 19.23, 19.23, 15.38], male: [33.33, 20.00, 20.00, 13.33, 13.33], female: [27.27, 9.09, 18.18, 27.27, 18.18], freshman: [31.82, 13.64, 18.18, 18.18, 18.18], colors: ['#B8D4C8', '#E8C87D', '#E8C87D', '#E8E4E1', '#D4A5A5'] },
    anxietyFrequency: { label: '负面情绪频率', labels: ['几乎每天', '每周三四次', '每周一两次', '每月几次', '几乎没有'], overall: [26.92, 7.69, 23.08, 26.92, 15.38], male: [20.00, 6.67, 26.67, 26.67, 20.00], female: [36.36, 9.09, 18.18, 27.27, 9.09], freshman: [27.27, 9.09, 22.73, 27.27, 13.64], colors: ['#D4A5A5', '#E8C87D', '#E8C87D', '#E8C87D', '#B8D4C8'] },
    emotionalSupport: { label: '情绪支持可及性', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [38.46, 19.23, 23.08, 11.54, 7.69], male: [40.00, 20.00, 26.67, 13.33, 0.00], female: [36.36, 18.18, 18.18, 9.09, 18.18], freshman: [40.91, 18.18, 22.73, 9.09, 9.09], colors: ['#E8C87D', '#B8D4C8', '#B8D4C8', '#E8E4E1', '#D4A5A5'] },
    livingExpense: { label: '生活费压力', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [11.54, 11.54, 15.38, 42.31, 19.23], male: [13.33, 13.33, 13.33, 40.00, 20.00], female: [9.09, 9.09, 18.18, 45.45, 18.18], freshman: [13.64, 13.64, 13.64, 40.91, 18.18], colors: ['#B8D4C8', '#B8D4C8', '#E8C87D', '#E8C87D', '#D4A5A5'] },
    consumptionValue: { label: '日常消费性价比', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [30.77, 15.38, 15.38, 23.08, 15.38], male: [33.33, 20.00, 13.33, 20.00, 13.33], female: [27.27, 9.09, 18.18, 27.27, 18.18], freshman: [31.82, 13.64, 13.64, 22.73, 18.18], colors: ['#B8D4C8', '#E8C87D', '#E8C87D', '#E8E4E1', '#D4A5A5'] },
    sleepQuality: { label: '睡眠质量', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [15.38, 23.08, 30.77, 11.54, 19.23], male: [13.33, 26.67, 33.33, 13.33, 13.33], female: [18.18, 18.18, 27.27, 9.09, 27.27], freshman: [13.64, 22.73, 31.82, 13.64, 18.18], colors: ['#E8C87D', '#B8D4C8', '#B8D4C8', '#E8E4E1', '#D4A5A5'] },
    freeTime: { label: '自由支配时间', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [30.77, 23.08, 23.08, 11.54, 11.54], male: [33.33, 26.67, 20.00, 6.67, 13.33], female: [27.27, 18.18, 27.27, 18.18, 9.09], freshman: [31.82, 22.73, 22.73, 9.09, 13.64], colors: ['#B8D4C8', '#B8D4C8', '#B8D4C8', '#E8E4E1', '#D4A5A5'] },
    employmentAnxiety: { label: '就业焦虑程度', labels: ['夯 😊', '顶级 🌟', '人上人 💪', 'NPC 😐', '拉完了 😢'], overall: [34.62, 11.54, 11.54, 19.23, 23.08], male: [26.67, 13.33, 13.33, 26.67, 20.00], female: [45.45, 9.09, 9.09, 9.09, 27.27], freshman: [40.91, 9.09, 9.09, 18.18, 22.73], colors: ['#E8C87D', '#E8C87D', '#E8C87D', '#E8E4E1', '#D4A5A5'] }
  },
  insights: {
    majorSatisfaction: { title: '专业满意度洞察', text: '超过<span class="insight-highlight">四分之一</span>的学生对专业感到不满意，且<span class="insight-highlight">女性显著高于男性</span>（36.36% vs 20%）。' },
    sleepQuality: { title: '睡眠质量洞察', text: '睡眠质量呈现<span class="insight-highlight">"中间偏上"</span>特征，约70%的学生睡眠尚可。' },
    freeTime: { title: '自由时间洞察', text: '超过<span class="insight-highlight">76%</span>的学生认为有足够的自由支配时间，这是<span class="insight-highlight">积极信号</span>。' },
    belonging: { title: '归属感洞察', text: '仅有约<span class="insight-highlight">四分之一</span>的学生有强烈的集体归属感，<span class="insight-highlight">桥梁尚未建立</span>。' },
    anxietyFrequency: { title: '负面情绪洞察', text: '近<span class="insight-highlight">85%</span>的学生存在负面情绪，女性焦虑比例是男性的<span class="insight-highlight">两倍</span>。' },
    employmentAnxiety: { title: '就业焦虑洞察', text: '超过<span class="insight-highlight">57%</span>的学生存在就业焦虑，<span class="insight-highlight">前置化</span>现象值得警惕。' },
    coursePressure: { title: '课程压力洞察', text: '近<span class="insight-highlight">一半学生</span>感受到中高程度的课程压力。' },
    roommateRelation: { title: '室友关系洞察', text: '超过<span class="insight-highlight">80%</span>的学生评价积极，这是重要的<span class="insight-highlight">朋辈支持资源</span>。' },
    emotionalSupport: { title: '情绪支持洞察', text: '仍有<span class="insight-highlight">近8%</span>的学生表示完全无法获得情绪支持。' },
    livingExpense: { title: '生活费压力洞察', text: '超过<span class="insight-highlight">40%</span>的学生感受中等压力，呈现<span class="insight-highlight">"将就"状态</span>。' }
  },
  dimensionMeta: {
    roommateRelation: { icon: '🏠', title: '室友相处关系', category: 'positive', summary: '宿舍人际关系是最密切的社交场景', keyStat: { value: '80.77%', label: '积极评价' } },
    sleepQuality: { icon: '🛏️', title: '睡眠质量', category: 'positive', summary: '良好睡眠是幸福感的保障', keyStat: { value: '69.23%', label: '较好水平' } },
    freeTime: { icon: '⏰', title: '自由支配时间', category: 'positive', summary: '自由时间反映生活自主性', keyStat: { value: '76.93%', label: '时间充裕' } },
    majorSatisfaction: { icon: '📚', title: '专业满意度', category: 'challenge', summary: '专业满意度与职业发展密切相关', keyStat: { value: '26.92%', label: '不满意' } },
    belonging: { icon: '🎯', title: '学校归属感', category: 'challenge', summary: '归属感影响学习投入和心理健康', keyStat: { value: '26.92%', label: '强烈归属' } },
    anxietyFrequency: { icon: '😰', title: '负面情绪频率', category: 'challenge', summary: '焦虑、低落、疲惫是常见负面情绪', keyStat: { value: '84.62%', label: '存在负面情绪' } },
    employmentAnxiety: { icon: '💼', title: '就业焦虑程度', category: 'challenge', summary: '就业焦虑反映对未来的担忧', keyStat: { value: '57.70%', label: '存在焦虑' } },
    coursePressure: { icon: '📖', title: '课程压力程度', category: 'neutral', summary: '课程压力是学业负担的体现', keyStat: { value: '46.16%', label: '中高压力' } },
    diningSatisfaction: { icon: '🍽️', title: '餐饮满意度', category: 'neutral', summary: '餐饮满意度反映学生评价', keyStat: { value: '69.23%', label: '积极评价' } },
    infrastructure: { icon: '🏗️', title: '基础设施满意度', category: 'neutral', summary: '包括宿舍、网络、快递等设施', keyStat: { value: '65.38%', label: '积极评价' } },
    emotionalSupport: { icon: '🤝', title: '情绪支持可及性', category: 'neutral', summary: '反映获得帮助的难易程度', keyStat: { value: '80.77%', label: '可获得支持' } },
    livingExpense: { icon: '💰', title: '生活费压力', category: 'neutral', summary: '经济压力是常见的隐性负担', keyStat: { value: '42.31%', label: '中等压力' } },
    consumptionValue: { icon: '🛒', title: '日常消费性价比', category: 'neutral', summary: '消费性价比反映物价感知', keyStat: { value: '61.54%', label: '积极评价' } }
  }
};

// Quiz Questions
const quizQuestions = [
  { id: 'major', question: '你对自己目前所学的专业满意吗？', dimension: 'majorSatisfaction', options: [{ text: '非常满意', score: 5 }, { text: '比较满意', score: 4 }, { text: '一般', score: 3 }, { text: '不太满意', score: 2 }, { text: '很不满意', score: 1 }] },
  { id: 'roommate', question: '你和室友的相处关系如何？', dimension: 'roommateRelation', options: [{ text: '非常融洽', score: 5 }, { text: '比较融洽', score: 4 }, { text: '一般', score: 3 }, { text: '偶尔有矛盾', score: 2 }, { text: '关系紧张', score: 1 }] },
  { id: 'belonging', question: '你觉得自己在学校有归属感吗？', dimension: 'belonging', options: [{ text: '非常有归属感', score: 5 }, { text: '比较有归属感', score: 4 }, { text: '一般', score: 3 }, { text: '偶尔感到孤独', score: 2 }, { text: '完全没有归属感', score: 1 }] },
  { id: 'sleep', question: '你近期睡眠质量如何？', dimension: 'sleepQuality', options: [{ text: '非常好', score: 5 }, { text: '比较好', score: 4 }, { text: '一般', score: 3 }, { text: '不太好', score: 2 }, { text: '很差', score: 1 }] },
  { id: 'anxiety', question: '你近期感到焦虑、低落或疲惫的频率？', dimension: 'anxietyFrequency', options: [{ text: '几乎没有', score: 5 }, { text: '每月几次', score: 4 }, { text: '每周一两次', score: 3 }, { text: '每周三四次', score: 2 }, { text: '几乎每天', score: 1 }] },
  { id: 'freeTime', question: '你每周有足够的时间做自己喜欢的事吗？', dimension: 'freeTime', options: [{ text: '时间非常充裕', score: 5 }, { text: '时间比较充裕', score: 4 }, { text: '时间刚好够用', score: 3 }, { text: '时间不太够', score: 2 }, { text: '完全没有时间', score: 1 }] },
  { id: 'emotion', question: '当你遇到心理困扰时，能方便获得支持吗？', dimension: 'emotionalSupport', options: [{ text: '完全可以', score: 5 }, { text: '基本可以', score: 4 }, { text: '一般', score: 3 }, { text: '比较困难', score: 2 }, { text: '完全无法获得', score: 1 }] },
  { id: 'employment', question: '你对未来就业或发展方向感到焦虑吗？', dimension: 'employmentAnxiety', options: [{ text: '完全不焦虑', score: 5 }, { text: '有点焦虑', score: 4 }, { text: '一般', score: 3 }, { text: '比较焦虑', score: 2 }, { text: '非常焦虑', score: 1 }] },
  { id: 'pressure', question: '你觉得目前课程量和难度带来的压力如何？', dimension: 'coursePressure', options: [{ text: '压力很小，我很轻松', score: 5 }, { text: '压力较小', score: 4 }, { text: '压力适中', score: 3 }, { text: '压力较大', score: 2 }, { text: '压力很大，难以承受', score: 1 }] },
  { id: 'life', question: '你觉得目前的生活费够用吗？', dimension: 'livingExpense', options: [{ text: '非常充足，可以自由支配', score: 5 }, { text: '比较充足', score: 4 }, { text: '刚好够用', score: 3 }, { text: '有点紧张', score: 2 }, { text: '完全不够用', score: 1 }] }
];

// Suggestions Database
const suggestionsDB = {
  major: {
    low: { title: '专业探索计划', icon: '📚', actions: ['参加专业导论讲座，了解专业前景', '联系学长学姐，了解实际工作内容', '尝试用专业知识点解决生活中的小问题', '考虑辅修或选修感兴趣的方向课程'] },
    medium: { title: '专业深耕计划', icon: '🎯', actions: ['找到专业中你最感兴趣的细分方向', '参与相关项目或比赛，提升实践能力', '与专业课老师深入交流，获取指导'] },
    high: { title: '专业领航计划', icon: '🚀', actions: ['考虑考研深造或出国交流', '寻找实习机会，提前体验职场', '建立专业人脉，为未来发展做准备'] }
  },
  roommate: {
    low: { title: '宿舍关系改善', icon: '🏠', actions: ['主动与室友沟通，表达善意', '制定宿舍公约，明确共同规则', '组织宿舍活动，增进感情', '如无法改善，寻求辅导员帮助换宿舍'] },
    medium: { title: '宿舍关系优化', icon: '🤝', actions: ['保持适度距离，尊重彼此习惯', '偶尔一起吃饭或活动', '遇到问题及时沟通解决'] },
    high: { title: '宿舍关系升华', icon: '💕', actions: ['珍惜室友友谊，互相支持鼓励', '一起学习、共同进步', '毕业后保持联系，成为一生的朋友'] }
  },
  belonging: {
    low: { title: '归属感提升计划', icon: '🎯', actions: ['加入1-2个感兴趣的社团', '主动参与班级活动，认识更多同学', '与辅导员或信任的老师建立联系', '寻找志同道合的学习伙伴'] },
    medium: { title: '融入校园生活', icon: '🌟', actions: ['尝试担任班级或社团职务', '参加校园志愿服务活动', '多利用学校资源，如图书馆、体育馆等'] },
    high: { title: '成为校园达人', icon: '🏆', actions: ['参与学校大型活动策划', '建立自己的学习或兴趣小组', '影响和带动身边同学'] }
  },
  sleep: {
    low: { title: '睡眠改善计划', icon: '🛏️', actions: ['制定固定作息时间表', '睡前1小时远离手机', '中午小睡20-30分钟', '睡前泡脚或喝热牛奶'] },
    medium: { title: '睡眠优化计划', icon: '✨', actions: ['营造舒适的睡眠环境', '避免睡前摄入咖啡因', '适度运动提升睡眠质量'] },
    high: { title: '睡眠保持计划', icon: '🌙', actions: ['继续保持良好的作息习惯', '分享睡眠经验帮助他人', '关注睡眠质量变化，及时调整'] }
  },
  anxiety: {
    low: { title: '情绪管理计划', icon: '😌', actions: ['继续保持积极心态', '规律运动释放压力', '与朋友分享生活点滴'] },
    medium: { title: '情绪调适计划', icon: '🌈', actions: ['学习冥想或深呼吸放松技巧', '每天记录3件感恩的事', '必要时寻求心理咨询帮助'] },
    high: { title: '心理健康护航计划', icon: '💪', actions: ['立即预约学校心理咨询中心', '与信任的人倾诉压力', '学习系统性情绪管理方法', '必要时寻求专业心理治疗'] }
  },
  freeTime: {
    low: { title: '时间管理计划', icon: '⏰', actions: ['使用时间管理APP记录时间花销', '每天预留2小时"自由时间"', '减少无意义的刷手机时间', '学会对不重要的事说"不"'] },
    medium: { title: '时间优化计划', icon: '🎯', actions: ['尝试番茄工作法提升效率', '将自由时间用于发展兴趣爱好', '定期复盘时间使用情况'] },
    high: { title: '时间增值计划', icon: '📈', actions: ['利用自由时间学习新技能', '尝试兼职或创业实践', '发展副业或志愿者活动'] }
  },
  emotion: {
    low: { title: '支持网络建设', icon: '🤝', actions: ['主动与家人保持联系', '寻找1-2个知心朋友', '加入同乡会或兴趣群', '了解学校心理援助资源'] },
    medium: { title: '支持系统扩展', icon: '💕', actions: ['参加社交活动拓展朋友圈', '加入学生会或社团担任职务', '建立自己的"后援团"'] },
    high: { title: '成为他人支持者', icon: '🌟', actions: ['主动关心身边需要帮助的同学', '学习朋辈辅导技巧', '参与心理援助志愿者活动'] }
  },
  employment: {
    low: { title: '职业探索计划', icon: '💼', actions: ['了解行业发展和职业路径', '参加职业规划讲座', '进行职业兴趣测评', '尝试 shadowing 职场人士'] },
    medium: { title: '职业准备计划', icon: '📋', actions: ['开始准备简历和求职信', '关注招聘信息，提早投递', '提升面试技巧'] },
    high: { title: '职业加速计划', icon: '🚀', actions: ['争取名企实习机会', '建立职业人脉网络', '准备考研或出国材料'] }
  },
  pressure: {
    low: { title: '压力应对计划', icon: '🌟', actions: ['保持现有良好状态', '预防性学习，避免拖延', '帮助压力大的同学'] },
    medium: { title: '压力调节计划', icon: '⚖️', actions: ['分析压力来源，制定应对策略', '合理安排学习和休息时间', '寻求老师或学霸的学习建议'] },
    high: { title: '压力疏导计划', icon: '🆘', actions: ['与专业课老师沟通学习困难', '寻求学业辅导资源', '必要时考虑休学或转专业', '咨询心理老师进行压力疏导'] }
  },
  life: {
    low: { title: '理财规划计划', icon: '💰', actions: ['学习基础理财知识', '记录每日开支，分析消费结构', '寻找兼职或校内外实习机会', '申请奖学金或助学金'] },
    medium: { title: '消费优化计划', icon: '📊', actions: ['制定月度预算计划', '区分"需要"和"想要"', '善用学生优惠和折扣'] },
    high: { title: '财务自由计划', icon: '🎉', actions: ['开始储蓄和投资实践', '尝试理财规划', '经济独立为未来做准备'] }
  }
};

// Animation Stories
const animationSlides = [
  { title: '研究背景', icon: '📊', content: '基于26份有效问卷，我们调研了当代大学生的幸福指数。样本中84.6%为大一学生，57.7%为男生，42.3%为女生。', highlight: '26份问卷，84.6%大一' },
  { title: '享乐有余', icon: '😊', content: '在享乐维度上，数据表现亮眼：80.77%的学生室友关系良好，76.93%有充足自由时间，69.23%睡眠质量尚可。', highlight: '室友关系 80.77% 良好' },
  { title: '实现不足', icon: '😔', content: '然而在实现维度，挑战明显：76.92%存在负面情绪，57.70%有就业焦虑，仅26.92%对专业满意，归属感"人上人"仅26.92%。', highlight: '76.92% 存在负面情绪' },
  { title: '性别差异', icon: '👩', content: '女性在多个维度表现更差：专业满意度"拉完了"36.36%（vs 男20%），焦虑"几乎每天"36.36%（vs 男20%）。', highlight: '女性焦虑是男性2倍' },
  { title: '结构困境', icon: '🏗️', content: '这揭示了"享乐有余、实现不足"的结构性困境：基本生活舒适，但意义感、自主性、成长感严重缺失。', highlight: '享乐 ≠ 幸福' },
  { title: '理论解释', icon: '🧠', content: '自我决定理论揭示：自主感、胜任感、关联感、慈善感四大需求未同步满足，导致"享乐"无法走向"实现"。', highlight: '四大心理需求失衡' },
  { title: '教育策略', icon: '🎓', content: '提出三大目标（提升自主性、胜任感、归属感）和四条路径（课程改革、心理支持、情感教育、慈善培育）。', highlight: '三大目标，四条路径' },
  { title: '核心结论', icon: '✨', content: '拒绝优绩主义，从"横向比较"转向"纵向成长"，从"害怕失败"转向"拥抱试错"，帮助学生从"活着"走向"活出意义"。', highlight: '从享乐走向实现' }
];

// State Management
let chartInstances = {};
let currentFilter = { gender: 'overall', grade: 'freshman' };
let quizState = { currentQuestion: 0, answers: {}, scores: {} };
let animationState = { currentSlide: 0, isPlaying: false, interval: null };
let suggestionState = { mode: null, selections: {} };

// Initialize Reading Progress
function initReadingProgress() {
  const progressBar = document.querySelector('.reading-progress');
  if (!progressBar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
  });
}

// Animate Numbers
function animateNumber(element, target, duration = 2000, suffix = '') {
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = target * easeOutQuart;
    element.textContent = suffix === '%' ? current.toFixed(1) + suffix : (suffix === '' ? Math.round(current) : current.toFixed(2) + suffix);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function initNumberAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        entry.target.classList.add('animated');
        entry.target.querySelectorAll('[data-animate-number]').forEach(el => {
          animateNumber(el, parseFloat(el.dataset.animateNumber), 2000, el.dataset.suffix || '');
        });
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.hero-stats, .sample-stats').forEach(el => observer.observe(el));
}

// Data Filters
function initDataFilters() {
  document.querySelectorAll('[data-gender-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-gender-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter.gender = btn.dataset.genderFilter;
      updateCharts();
    });
  });
  document.querySelectorAll('[data-grade-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-grade-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter.grade = btn.dataset.gradeFilter;
      updateCharts();
    });
  });
}

function updateCharts() {
  Object.keys(surveyData.results).forEach(key => {
    const chart = chartInstances[`chart-${key}`];
    if (chart) {
      const newData = currentFilter.gender !== 'overall' ? surveyData.results[key][currentFilter.gender] : surveyData.results[key].overall;
      chart.data.datasets[0].data = newData;
      chart.update('active');
    }
  });
}

// Initialize Charts
function initCharts() {
  Object.keys(surveyData.results).forEach(key => {
    const canvas = document.getElementById(`chart-${key}`);
    if (canvas) createHorizontalBarChart(canvas, surveyData.results[key].labels, surveyData.results[key].overall, surveyData.results[key].colors);
  });
  createGradeChart();
  createGenderChart();
}

function createHorizontalBarChart(canvasId, labels, data, colors) {
  const ctx = canvasId.getContext('2d');
  chartInstances[canvasId.id] = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets: [{ data, backgroundColor: colors, borderRadius: 8, barThickness: 28 }] },
    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${ctx.parsed.x.toFixed(2)}%` } } }, scales: { x: { beginAtZero: true, max: 50, grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { callback: v => v + '%' } }, y: { grid: { display: false } } }, animation: { duration: 1500 } }
  });
}

function createGradeChart() {
  const canvas = document.getElementById('chart-grade');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const gradeData = surveyData.sample.grade;
  chartInstances['chart-grade'] = new Chart(ctx, {
    type: 'doughnut',
    data: { labels: ['大一 84.62%', '大二 3.85%', '大三 7.69%', '大四 3.85%'], datasets: [{ data: [gradeData.freshman, gradeData.sophomore, gradeData.junior, gradeData.senior], backgroundColor: ['#F4A896', '#A8C5D9', '#B8D4C8', '#E8C87D'], borderWidth: 0 }] },
    options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { padding: 15, usePointStyle: true } } }, animation: { animateRotate: true, animateScale: true } }
  });
}

function createGenderChart() {
  const canvas = document.getElementById('chart-gender');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const genderData = surveyData.sample.gender;
  chartInstances['chart-gender'] = new Chart(ctx, {
    type: 'pie',
    data: { labels: ['男性 57.69%', '女性 42.31%'], datasets: [{ data: [genderData.male, genderData.female], backgroundColor: ['#A8C5D9', '#F4A896'], borderWidth: 0 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { padding: 15, usePointStyle: true } } }, animation: { animateRotate: true, animateScale: true } }
  });
}

// Scroll Animations
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); const chartCanvas = entry.target.querySelector('.chart-container canvas'); if (chartCanvas && chartInstances[chartCanvas.id]) chartInstances[chartCanvas.id].update(); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// Smooth Scroll
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.getElementById(this.getAttribute('href').substring(1));
      if (target) window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    });
  });
}

// Navigation
function initNavigation() {
  const nav = document.querySelector('.navigation');
  window.addEventListener('scroll', () => { nav.style.boxShadow = window.pageYOffset > 100 ? '0 2px 20px rgba(0,0,0,0.1)' : 'none'; });
}

// Modal System
function initModalSystem() {
  const modal = document.getElementById('dimensionModal');
  if (!modal) return;
  document.querySelector('.modal-close')?.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('active')) closeModal(); });
  document.querySelectorAll('.dimension-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.dimension));
  });
}

let modalChartInstance = null;
function openModal(dimensionKey) {
  const modal = document.getElementById('dimensionModal');
  const data = surveyData.results[dimensionKey];
  const meta = surveyData.dimensionMeta[dimensionKey];
  const insight = surveyData.insights[dimensionKey];
  if (!modal || !data) return;
  document.getElementById('modalTitle').textContent = meta.title;
  document.getElementById('modalTitleIcon').textContent = meta.icon;
  document.getElementById('modalInsightText').innerHTML = insight.text;
  document.getElementById('modalStatsGrid').innerHTML = `
    <div class="modal-stat-item"><div class="modal-stat-number">${meta.keyStat.value}</div><div class="modal-stat-label">${meta.keyStat.label}</div></div>
    <div class="modal-stat-item"><div class="modal-stat-number">${surveyData.sample.total}</div><div class="modal-stat-label">有效样本</div></div>
  `;
  const canvas = document.getElementById('modalChart');
  if (canvas) {
    if (modalChartInstance) modalChartInstance.destroy();
    const ctx = canvas.getContext('2d');
    modalChartInstance = new Chart(ctx, {
      type: 'bar', data: { labels: data.labels, datasets: [{ data: data.overall, backgroundColor: data.colors, borderRadius: 8, barThickness: 32 }] },
      options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${ctx.parsed.x.toFixed(2)}%` } } }, scales: { x: { beginAtZero: true, max: 50, ticks: { callback: v => v + '%' } } }, animation: { duration: 1000 } }
    });
  }
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('dimensionModal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
  if (modalChartInstance) { setTimeout(() => { modalChartInstance.destroy(); modalChartInstance = null; }, 300); }
}

// ========== QUIZ SYSTEM ==========
function initQuizSystem() {
  const startBtn = document.getElementById('quiz-start-btn');
  const modal = document.getElementById('quiz-modal');
  if (!startBtn || !modal) return;
  
  startBtn.addEventListener('click', () => {
    quizState = { currentQuestion: 0, answers: {}, scores: {} };
    showQuestion(0);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
  
  document.getElementById('quiz-close')?.addEventListener('click', closeQuizModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeQuizModal(); });
}

function showQuestion(index) {
  const question = quizQuestions[index];
  const container = document.getElementById('quiz-questions');
  const progress = document.getElementById('quiz-progress');
  const prevBtn = document.getElementById('quiz-prev');
  const nextBtn = document.getElementById('quiz-next');
  const submitBtn = document.getElementById('quiz-submit');
  const resultSection = document.getElementById('quiz-result');
  
  if (!container) return;
  
  progress.innerHTML = `<div class="quiz-progress-bar" style="width: ${((index + 1) / quizQuestions.length) * 100}%"></div><span>${index + 1} / ${quizQuestions.length}</span>`;
  
  container.innerHTML = `
    <div class="quiz-question animate-question">
      <h3 class="quiz-question-text">${index + 1}. ${question.question}</h3>
      <div class="quiz-options">
        ${question.options.map((opt, i) => `
          <label class="quiz-option ${quizState.answers[question.id] === i ? 'selected' : ''}">
            <input type="radio" name="quiz-${question.id}" value="${i}" ${quizState.answers[question.id] === i ? 'checked' : ''}>
            <span class="quiz-option-text">${opt.text}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `;
  
  container.querySelectorAll('input[type="radio"]').forEach(input => {
    input.addEventListener('change', (e) => {
      quizState.answers[question.id] = parseInt(e.target.value);
      quizState.scores[question.id] = question.options[parseInt(e.target.value)].score;
      document.querySelectorAll('.quiz-option').forEach((opt, i) => {
        opt.classList.toggle('selected', i === parseInt(e.target.value));
      });
    });
  });
  
  prevBtn.style.display = index > 0 ? 'flex' : 'none';
  nextBtn.style.display = index < quizQuestions.length - 1 ? 'flex' : 'none';
  submitBtn.style.display = index === quizQuestions.length - 1 ? 'flex' : 'none';
  
  prevBtn.onclick = () => { if (index > 0) showQuestion(index - 1); };
  nextBtn.onclick = () => { if (index < quizQuestions.length - 1 && quizState.answers[question.id] !== undefined) showQuestion(index + 1); else alert('请先选择答案'); };
  submitBtn.onclick = () => { if (quizState.answers[question.id] !== undefined) showQuizResult(); else alert('请先选择答案'); };
}

function showQuizResult() {
  const container = document.getElementById('quiz-questions');
  const progress = document.getElementById('quiz-progress');
  const navBtns = document.getElementById('quiz-nav-btns');
  const resultSection = document.getElementById('quiz-result');
  
  const totalScore = Object.values(quizState.scores).reduce((sum, s) => sum + s, 0);
  const maxScore = quizQuestions.length * 5;
  const percentage = Math.round((totalScore / maxScore) * 100);
  
  // Calculate dimension scores
  const dimensionScores = {};
  quizQuestions.forEach(q => {
    if (!dimensionScores[q.dimension]) dimensionScores[q.dimension] = { total: 0, count: 0 };
    dimensionScores[q.dimension].total += quizState.scores[q.id];
    dimensionScores[q.dimension].count++;
  });
  
  const dimensionAverages = {};
  Object.keys(dimensionScores).forEach(key => {
    dimensionAverages[key] = Math.round((dimensionScores[key].total / dimensionScores[key].count) * 20);
  });
  
  let resultTitle, resultIcon, resultDesc;
  if (percentage >= 80) { resultTitle = '幸福感满满 🌟'; resultIcon = '🎉'; resultDesc = '你对自己的大学生活感到满意，能够在享乐与实现之间找到平衡。继续保持！'; }
  else if (percentage >= 60) { resultTitle = '幸福指数中等 📊'; resultIcon = '🤔'; resultDesc = '你的幸福感处于中等水平，有一些方面满意，也有需要改进的地方。'; }
  else if (percentage >= 40) { resultTitle = '幸福感待提升 📈'; resultIcon = '💪'; resultDesc = '你感到有些不满意，这很正常。建议关注报告中提到的改进方向。'; }
  else { resultTitle = '需要关注 🌈'; resultIcon = '🤝'; resultDesc = '你可能正面临一些挑战。不要独自承受，可以寻求帮助，记住你并不孤单。'; }
  
  // Survey averages for comparison
  const surveyAverages = { majorSatisfaction: 42, sleepQuality: 55, freeTime: 72, belonging: 48, anxietyFrequency: 38, employmentAnxiety: 45, coursePressure: 52, roommateRelation: 78, emotionalSupport: 65, livingExpense: 48 };
  
  container.style.display = 'none';
  progress.style.display = 'none';
  navBtns.style.display = 'none';
  resultSection.style.display = 'block';
  
  resultSection.innerHTML = `
    <div class="quiz-result-card animate-question">
      <div class="result-header">
        <span class="result-icon">${resultIcon}</span>
        <h3 class="result-title">${resultTitle}</h3>
      </div>
      <div class="result-score">
        <div class="score-circle">
          <span class="score-number">${percentage}</span>
          <span class="score-label">分</span>
        </div>
        <div class="score-detail">你的幸福指数</div>
      </div>
      <p class="result-description">${resultDesc}</p>
      
      <h4 class="result-section-title">📊 各维度得分</h4>
      <div class="result-dimensions">
        ${Object.keys(dimensionAverages).map(key => {
          const meta = surveyData.dimensionMeta[key];
          const score = dimensionAverages[key];
          const surveyAvg = surveyAverages[key] || 50;
          const diff = score - surveyAvg;
          const diffClass = diff > 10 ? 'above' : (diff < -10 ? 'below' : 'average');
          return `
            <div class="result-dimension-item">
              <span class="dimension-icon">${meta.icon}</span>
              <span class="dimension-name">${meta.title}</span>
              <div class="dimension-bar-container">
                <div class="dimension-bar" style="width: ${score}%; background: ${score >= 60 ? '#B8D4C8' : (score >= 40 ? '#E8C87D' : '#D4A5A5')}"></div>
              </div>
              <span class="dimension-score">${score}分</span>
              <span class="dimension-compare ${diffClass}">${diff > 0 ? '+' : ''}${diff} vs 平均</span>
            </div>
          `;
        }).join('')}
      </div>
      
      <button class="quiz-action-btn" onclick="goToSuggestions('quiz')">
        <span>🎯</span> 获取个性化幸福建议
      </button>
      <button class="quiz-restart-btn" onclick="restartQuiz()">
        🔄 重新测试
      </button>
    </div>
  `;
  
  // Store result for suggestions
  window.quizResult = { percentage, dimensionScores: dimensionAverages, totalScore, maxScore };
}

function closeQuizModal() {
  const modal = document.getElementById('quiz-modal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
  document.getElementById('quiz-questions').style.display = 'block';
  document.getElementById('quiz-progress').style.display = 'flex';
  document.getElementById('quiz-nav-btns').style.display = 'flex';
  document.getElementById('quiz-result').style.display = 'none';
}

function restartQuiz() {
  quizState = { currentQuestion: 0, answers: {}, scores: {} };
  showQuestion(0);
}

// ========== ANIMATION PLAYER ==========
function initAnimationPlayer() {
  const playBtn = document.getElementById('animation-play-btn');
  const heroBtn = document.getElementById('hero-animation-btn');
  const modal = document.getElementById('animation-modal');
  if (!modal) return;

  const openModal = () => {
    animationState.currentSlide = 0;
    animationState.isPlaying = true;
    if (animationState.interval) clearInterval(animationState.interval);
    showSlide(0);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => startAutoPlay(), 500);
  };

  if (playBtn) {
    playBtn.addEventListener('click', openModal);
  }

  if (heroBtn) {
    heroBtn.addEventListener('click', openModal);
  }

  document.getElementById('animation-close')?.addEventListener('click', closeAnimationModal);
  document.getElementById('animation-prev')?.addEventListener('click', () => {
    animationState.isPlaying = false;
    if (animationState.interval) clearInterval(animationState.interval);
    changeSlide(-1);
  });
  document.getElementById('animation-next')?.addEventListener('click', () => {
    animationState.isPlaying = false;
    if (animationState.interval) clearInterval(animationState.interval);
    changeSlide(1);
  });
  document.getElementById('animation-play-pause')?.addEventListener('click', togglePlayPause);
  document.getElementById('animation-restart')?.addEventListener('click', () => {
    animationState.currentSlide = 0;
    animationState.isPlaying = true;
    if (animationState.interval) clearInterval(animationState.interval);
    showSlide(0);
    setTimeout(() => startAutoPlay(), 500);
  });

  modal.addEventListener('click', e => { if (e.target === modal) closeAnimationModal(); });
}

function startAutoPlay() {
  animationState.isPlaying = true;
  if (animationState.interval) clearInterval(animationState.interval);
  animationState.interval = setInterval(() => {
    if (animationState.currentSlide < animationSlides.length - 1) {
      changeSlide(1);
    } else {
      animationState.isPlaying = false;
      clearInterval(animationState.interval);
      updateNavButtons();
    }
  }, 4000);
  updateNavButtons();
}

function showSlide(index) {
  const slide = animationSlides[index];
  const container = document.getElementById('animation-content');
  const progress = document.getElementById('animation-progress');
  const title = document.getElementById('animation-title');
  const highlight = document.getElementById('animation-highlight');
  
  if (!container) return;
  
  progress.innerHTML = `<div class="animation-progress-bar" style="width: ${((index + 1) / animationSlides.length) * 100}%"></div><span>${index + 1} / ${animationSlides.length}</span>`;
  
  container.classList.remove('animate-slide');
  void container.offsetWidth;
  container.classList.add('animate-slide');
  
  container.innerHTML = `
    <div class="animation-slide-content">
      <div class="animation-icon-large">${slide.icon}</div>
      <h2 class="animation-slide-title">${slide.title}</h2>
      <p class="animation-slide-text">${slide.content}</p>
      <div class="animation-highlight-box">${slide.highlight}</div>
    </div>
  `;
  
  updateNavButtons();
}

function updateNavButtons() {
  const prevBtn = document.getElementById('animation-prev');
  const nextBtn = document.getElementById('animation-next');
  const playPauseBtn = document.getElementById('animation-play-pause');
  
  if (prevBtn) prevBtn.style.opacity = animationState.currentSlide === 0 ? '0.3' : '1';
  if (nextBtn) nextBtn.style.opacity = animationState.currentSlide === animationSlides.length - 1 ? '0.3' : '1';
  if (playPauseBtn) playPauseBtn.innerHTML = animationState.isPlaying ? '⏸️' : '▶️';
}

function changeSlide(direction) {
  const newIndex = animationState.currentSlide + direction;
  if (newIndex >= 0 && newIndex < animationSlides.length) {
    animationState.currentSlide = newIndex;
    showSlide(newIndex);
  }
}

function togglePlayPause() {
  animationState.isPlaying = !animationState.isPlaying;

  if (animationState.isPlaying) {
    startAutoPlay();
  } else {
    clearInterval(animationState.interval);
  }

  updateNavButtons();
}

function closeAnimationModal() {
  const modal = document.getElementById('animation-modal');
  if (!modal) return;
  animationState.isPlaying = false;
  if (animationState.interval) clearInterval(animationState.interval);
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// ========== SUGGESTIONS GENERATOR ==========
function initSuggestionsGenerator() {
  const startBtn = document.getElementById('suggestions-start-btn');
  const modal = document.getElementById('suggestions-modal');
  if (!startBtn || !modal) return;
  
  startBtn.addEventListener('click', () => {
    showSuggestionsModeSelection();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
  
  document.getElementById('suggestions-close')?.addEventListener('click', closeSuggestionsModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeSuggestionsModal(); });
}

function showSuggestionsModeSelection() {
  const container = document.getElementById('suggestions-content');
  if (!container) return;
  
  container.innerHTML = `
    <div class="suggestions-mode-selection animate-suggestions">
      <h3 class="suggestions-mode-title">选择获取建议的方式</h3>
      <div class="suggestions-mode-options">
        <div class="suggestions-mode-card" onclick="startQuizBasedSuggestions()">
          <div class="mode-icon">📋</div>
          <h4>基于测评结果</h4>
          <p>使用你刚才完成的幸福指数测评结果，生成针对性建议</p>
          ${window.quizResult ? '<span class="mode-available">✓ 已完成测评</span>' : '<span class="mode-unavailable">需先完成测评</span>'}
        </div>
        <div class="suggestions-mode-card" onclick="startSelfSelectedSuggestions()">
          <div class="mode-icon">🎯</div>
          <h4>自主选择维度</h4>
          <p>选择你想要改善的生活维度，获取定制化建议</p>
          <span class="mode-available">立即开始</span>
        </div>
      </div>
    </div>
  `;
}

function startQuizBasedSuggestions() {
  if (!window.quizResult) {
    alert('请先完成幸福指数测评');
    return;
  }
  
  const container = document.getElementById('suggestions-content');
  const dimensionAverages = window.quizResult.dimensionScores;
  
  // Find lowest scoring dimensions
  const sortedDimensions = Object.keys(dimensionAverages).sort((a, b) => dimensionAverages[a] - dimensionAverages[b]);
  const focusDimensions = sortedDimensions.slice(0, 3);
  
  container.innerHTML = `
    <div class="suggestions-result animate-suggestions">
      <h3 class="suggestions-result-title">🎯 基于你的测评结果</h3>
      <p class="suggestions-result-subtitle">我们为你识别了最需要关注的3个维度：</p>
      ${focusDimensions.map((key, i) => {
        const meta = surveyData.dimensionMeta[key];
        const score = dimensionAverages[key];
        const level = score < 40 ? 'low' : (score < 60 ? 'medium' : 'high');
        const suggestion = suggestionsDB[key]?.[level] || suggestionsDB[key]?.medium;
        return `
          <div class="suggestion-section">
            <div class="suggestion-header">
              <span class="suggestion-icon">${meta.icon}</span>
              <span class="suggestion-title">${meta.title}</span>
              <span class="suggestion-score ${score < 50 ? 'low' : 'medium'}">${score}分</span>
            </div>
            <h4 class="suggestion-plan-title">${suggestion.title}</h4>
            <ul class="suggestion-actions">
              ${suggestion.actions.map(action => `<li>${action}</li>`).join('')}
            </ul>
          </div>
        `;
      }).join('')}
      <button class="suggestions-action-btn" onclick="showSuggestionsModeSelection()">← 返回选择</button>
    </div>
  `;
}

function startSelfSelectedSuggestions() {
  const container = document.getElementById('suggestions-content');
  const allDimensions = Object.keys(surveyData.dimensionMeta);
  
  container.innerHTML = `
    <div class="suggestions-selection animate-suggestions">
      <h3 class="suggestions-selection-title">🎯 选择你想要改善的维度</h3>
      <p class="suggestions-selection-hint">选择1-3个最想改善的方面（可多选）</p>
      <div class="suggestions-dimension-grid">
        ${allDimensions.map(key => {
          const meta = surveyData.dimensionMeta[key];
          return `
            <label class="suggestion-dimension-option" data-dimension="${key}">
              <input type="checkbox" name="selected-dimensions" value="${key}">
              <span class="option-checkbox"></span>
              <span class="option-icon">${meta.icon}</span>
              <span class="option-name">${meta.title}</span>
            </label>
          `;
        }).join('')}
      </div>
      <div class="suggestions-level-selection" style="display: none;">
        <h4>请评估你在这些维度的表现：</h4>
        <p class="level-hint">选择"一般"或"不太满意"将获得更有针对性的建议</p>
      </div>
      <button class="suggestions-generate-btn" onclick="generateSelfSelectedSuggestions()">生成建议</button>
    </div>
  `;
  
  container.querySelectorAll('input[type="checkbox"]').forEach(input => {
    input.addEventListener('change', () => {
      const selected = container.querySelectorAll('input[type="checkbox"]:checked').length;
      const btn = container.querySelector('.suggestions-generate-btn');
      if (btn) {
        btn.disabled = selected === 0 || selected > 3;
        btn.textContent = selected === 0 ? '请选择维度' : (selected > 3 ? '最多选择3个' : `生成建议 (已选${selected}个)`);
      }
    });
  });
}

function generateSelfSelectedSuggestions() {
  const container = document.getElementById('suggestions-content');
  const selected = Array.from(container.querySelectorAll('input[type="checkbox"]:checked')).map(input => input.value);
  
  if (selected.length === 0) {
    alert('请至少选择一个维度');
    return;
  }
  
  container.innerHTML = `
    <div class="suggestions-result animate-suggestions">
      <h3 class="suggestions-result-title">🎯 为你定制的幸福优化方案</h3>
      ${selected.map(key => {
        const meta = surveyData.dimensionMeta[key];
        const suggestion = suggestionsDB[key]?.medium;
        return `
          <div class="suggestion-section">
            <div class="suggestion-header">
              <span class="suggestion-icon">${meta.icon}</span>
              <span class="suggestion-title">${meta.title}</span>
            </div>
            <h4 class="suggestion-plan-title">${suggestion.title}</h4>
            <ul class="suggestion-actions">
              ${suggestion.actions.map(action => `<li>${action}</li>`).join('')}
            </ul>
          </div>
        `;
      }).join('')}
      <div class="suggestions-tip">
        <h4>💡 小贴士</h4>
        <p>改变需要时间，建议先选择1-2个小目标开始行动，每周回顾一次进展。记住，幸福是一个过程，而非终点。</p>
      </div>
      <button class="suggestions-action-btn" onclick="showSuggestionsModeSelection()">← 重新选择</button>
    </div>
  `;
}

function goToSuggestions(source) {
  closeQuizModal();
  const btn = document.getElementById('suggestions-start-btn');
  if (btn) {
    setTimeout(() => {
      btn.click();
      setTimeout(() => {
        if (source === 'quiz' && window.quizResult) {
          startQuizBasedSuggestions();
        }
      }, 100);
    }, 300);
  }
}

function closeSuggestionsModal() {
  const modal = document.getElementById('suggestions-modal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
  initReadingProgress();
  initNumberAnimations();
  initCharts();
  initDataFilters();
  initScrollAnimations();
  initSmoothScroll();
  initNavigation();
  initModalSystem();
  initQuizSystem();
  initAnimationPlayer();
  initSuggestionsGenerator();
  document.body.classList.add('loaded');
});

window.addEventListener('resize', () => {
  Object.values(chartInstances).forEach(chart => { if (chart && typeof chart.resize === 'function') chart.resize(); });
});

// Expose functions to window for inline onclick
window.goToSuggestions = goToSuggestions;
window.restartQuiz = restartQuiz;
window.showSuggestionsModeSelection = showSuggestionsModeSelection;
window.startQuizBasedSuggestions = startQuizBasedSuggestions;
window.startSelfSelectedSuggestions = startSelfSelectedSuggestions;
window.generateSelfSelectedSuggestions = generateSelfSelectedSuggestions;
