/** 对白归属独立于原文字串。没有可靠署名的引语只划分镜头。 */
const utterances = {
  '1.1': [
    ['“哎呀你孩子就是聪明', 'parent'], ['“哪里哪里，他就是', 'parent'],
    ['“我家的就不行', 'parent'], ['“比起专业，还是学校', 'teacher'],
    ['“你好。”', 'dexter'], ['“您…您好。”', 'shao_yang'],
    ['“对我们学校有兴趣吗？”', 'dexter'],
    ['“密斯卡托尼克大学，常春藤', 'dexter'], ['“抱歉，我没有留学的意向。', 'shao_yang'],
    ['“密斯卡托尼克…密斯卡托尼克…', 'shao_yang', null, 'shock'],
    ['“反正…反正我就是想去', 'shao_yang'], ['“儿子，就这么定了', 'shao_father'],
  ],
  '1.2': [
    ['“先生？先生？”', 'flight_attendant'],
    ['“先生，我们到纽约了。”', 'flight_attendant'],
  ],
  '1.3': [
    ['“恶物不可侵——”', 'dyer', 'chant'], ['“你醒了。”', 'dyer'],
    ['“这是改良版的旧印。', 'dyer'], ['“这个旧印你收好。”', 'dyer'],
    ['“戴在脖子上就可以', 'dyer'], ['“你最好看下这个。”', 'dyer'],
    ['“旧印，护身符？”', 'shao_yang'], ['“我想你可能是受到了', 'dyer'],
    ['“奈亚拉托提普…是谁', 'shao_yang', null, 'uneasy'],
  ],
  '1.4': [
    ['“恶物不可侵！”', 'shao_yang', 'chant'],
    ['“足够了，邵先生。”', 'stewart'], ['“爱手艺在上！', 'dyer'],
  ],
  '1.5': [
    ['“什么…原初之水？', 'shao_yang'], ['“原初之水，一种可以恢复', 'dyer'],
    ['“有感觉吗？比如听到', 'dyer'], ['“从现在起，您就是', 'stewart'],
    ['“这是赔礼，邵先生', 'stewart'], ['“教授，这么贵重的东西', 'shao_yang'],
    ['“拿着吧，孩子', 'dyer'], ['“当然，我不是说他吝啬', 'dyer'],
  ],
  '1.6': [
    ['“这都什么乱七八糟的。', 'shao_yang'],
    ['“卧——”', 'shao_yang', null, 'shock'], ['“——槽！”', 'shao_yang', null, 'shock'],
  ],
  '1.8': [
    ['“我在找旧印', 'shao_yang'], ['“旧印…？”', 'charlie'],
    ['“咦？真的啊', 'shao_yang'], ['“这就是旧印吗', 'charlie'],
    ['“魔力，你感应到了魔力。', 'grace'],
    ['“好了，不要紧张，把手放上去', 'piloson'], ['“奈亚拉托提普，”', 'piloson'],
    ['“蠕行之混沌，阿撒托斯之使者', 'piloson'],
    ['“这是一个小赠品', 'piloson'], ['“下一位，查理.皮克曼。', 'piloson'],
  ],
  '1.9': [
    ['“对于小时候的事情', 'charlie', null, 'uneasy'],
    ['“还记得皮洛森教授上课讲的', 'charlie', null, 'uneasy'],
    ['“我就是在这种情况下长大的', 'charlie', null, 'uneasy'],
    ['“后来，阿卡姆当局决定', 'charlie', null, 'uneasy'],
    ['“后来皮克曼先生发现了我', 'charlie', null, 'uneasy'],
    ['“食尸鬼和人类的关系还没有定论', 'charlie', null, 'uneasy'],
    ['“邵杨，我知道你不愿意伤害', 'charlie', null, 'uneasy'],
    ['“别难过了，查理', 'shao_yang'],
    ['“你真的…不介意吗', 'charlie', null, 'uneasy'],
    ['“当然不介意啦', 'shao_yang'],
    ['“…谢谢你，邵杨。', 'charlie', null, 'happy'],
  ],
  '1.10': [
    ['“我的说法并不奇怪', 'grace'], ['“没错，就是你想的那样。', 'grace'],
  ],
  '1.11': [
    ['“每个同学的测试内容都不一样', 'will'],
    ['“下一位同学。”', 'will'],
  ],
  '1.12': [
    ['“寻龙法？这是什么？', 'shao_yang'], ['“约书亚.沃特雷？！', 'shao_yang', null, 'shock'],
    ['“邵杨，你是完成了吗？', 'will'],
  ],
  '1.13': [
    ['“你是奈亚拉托提普的信徒吗？', 'joshua'], ['“我是。”', 'joshua'],
    ['“我已经找到了魔力最强的矿物。', 'joshua'],
    ['“邵杨，如果你不是奈亚的信徒', 'joshua', 'omen', 'uneasy'],
    ['“你身上有奈亚留下的力量', 'joshua', 'omen', 'uneasy'],
    ['“…什么…怎么突然说这个', 'shao_yang', null, 'shock'],
    ['“啊…忘拿了，谢谢。', 'shao_yang'], ['“时间是两周后', 'shao_yang'],
  ],
};

function storyDialogue(source, id) {
  if (!window.volumeSpeakers?.[id]) return [];
  const personal = utterances[id] || [];
  const spans = [];
  let matched = 0;
  // 第二卷远程手机简讯 [...]、第三卷昆扬眼神交流术/系统提示 [...] 与第四卷昆扬交流术/低语 [...] 均需绑定说话人并保留中括号
  const pattern = (id.startsWith('2.') || id.startsWith('3.') || id.startsWith('4.'))
    ? /\[[^\[\]]+\]|[“"][^“”]*(?:”|(?=“)|$)/g
    : /[“"][^“”]*(?:”|(?=“)|$)/g;
  for (const match of source.matchAll(pattern)) {
    const start = match.index;
    const end = start + match[0].trimEnd().length;
    const explicit = personal.find(([line]) => match[0].startsWith(line));
    const speaker = window.volumeSpeakers[id].get(start);
    if (!speaker) continue;
    matched++;
    if (speaker === 'narrator_quote') continue;
    spans.push({ start, end, speaker, effect: explicit?.[2], emotion: explicit?.[3] });
  }
  if (matched !== window.volumeSpeakers[id].size) {
    throw new Error(id + ' 对白位置与原文不一致');
  }
  return spans;
}

window.storyDialogue = storyDialogue;
