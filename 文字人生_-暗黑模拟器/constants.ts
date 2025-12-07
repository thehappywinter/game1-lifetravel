import { GameEvent, PlayerStats, Attribute } from './types';

export const INITIAL_POINTS = 20;
export const MAX_STATS = 100;
export const MIN_STATS = 0;

// Helper to constrain stats
export const clamp = (val: number) => Math.min(MAX_STATS, Math.max(MIN_STATS, val));

/* 
  Event Categories:
  - CYBER: Cyberpunk, tech, AI, dystopia
  - WEIRD: Cthulhu, glitches, surrealism
  - CULT: Cultivation (Xianxia), magic
  - META: Breaking the 4th wall
  - LIFE: Normal but interesting life events
*/

export const EVENTS: GameEvent[] = [
  // --- 0岁: 出生 (Origins) ---
  {
    id: 'born_vat',
    condition: (s) => s.age === 0 && Math.random() < 0.1,
    text: () => "你是在培育缸里醒来的。标签上写着‘实验体 734 号’。",
    effect: () => ({ [Attribute.STRENGTH]: 5, [Attribute.CHARM]: -5 }),
    logType: 'special'
  },
  {
    id: 'born_cursed',
    condition: (s) => s.age === 0 && s.Charm < 3,
    text: () => "你出生时，产房里的灯泡全部炸裂，护士们窃窃私语说你是‘不祥之子’。",
    effect: () => ({ [Attribute.INTELLECT]: 5, [Attribute.WEALTH]: -5 }),
    logType: 'special'
  },
  {
    id: 'born_heir',
    condition: (s) => s.age === 0 && s.Wealth > 8,
    text: () => "你是财团董事长的私生子，出生即获得了公司 0.01% 的股份。",
    effect: () => ({ [Attribute.WEALTH]: 5 })
  },
  {
    id: 'born_trash',
    condition: (s) => s.age === 0 && s.Wealth <= 2,
    text: () => "你被遗弃在辐射废料处理厂旁边的垃圾堆里，一只老鼠在啃你的脚趾。",
    effect: () => ({ [Attribute.STRENGTH]: -2, [Attribute.WEALTH]: -1 })
  },
  {
    id: 'reincarnated_hero',
    condition: (s) => s.age === 0 && s.Strength > 9 && Math.random() < 0.1,
    text: () => "你记得上一世你是魔王，被勇者杀死了。这辈子你想做个好人。",
    effect: () => ({ [Attribute.STRENGTH]: 5, [Attribute.INTELLECT]: 2 }),
    logType: 'special'
  },

  // --- 童年 (1-10) ---
  {
    id: 'see_ghosts',
    condition: (s) => s.age === 3 && Math.random() < 0.1,
    text: () => "你能看到死去的人在天花板上爬行，但妈妈说那是装饰画。",
    effect: () => ({ [Attribute.INTELLECT]: 3, [Attribute.CHARM]: -2 }),
    logType: 'special'
  },
  {
    id: 'kill_insect',
    condition: (s) => s.age === 5,
    text: () => "你残忍地肢解了一只昆虫，感到莫名的兴奋。",
    effect: () => ({ [Attribute.CHARM]: -2, [Attribute.INTELLECT]: 1 })
  },
  {
    id: 'genius_kindergarten',
    condition: (s) => s.age === 4 && s.Intellect > 8,
    text: () => "你在幼儿园用积木搭建了一个非欧几里得几何结构，吓坏了老师。",
    effect: () => ({ [Attribute.INTELLECT]: 4, [Attribute.CHARM]: -1 }),
    logType: 'special'
  },
  {
    id: 'stray_dog',
    condition: (s) => s.age === 7 && Math.random() < 0.3,
    text: () => "你收养了一只流浪狗，它竟然有三只眼睛。",
    effect: () => ({ [Attribute.CHARM]: 2, [Attribute.WEALTH]: -1 }),
    logType: 'special'
  },
  {
    id: 'piano_prodigy',
    condition: (s) => s.age === 8 && s.Charm > 8,
    text: () => "你的钢琴演奏让听众流泪，有人说你在琴声里加入了催眠指令。",
    effect: () => ({ [Attribute.WEALTH]: 3, [Attribute.CHARM]: 3 })
  },
  {
    id: 'bully_fight',
    condition: (s) => s.age === 9 && s.Strength > 10,
    text: () => "校霸欺负你，你一拳把他打飞了三米远。你的力量似乎有点不正常。",
    effect: () => ({ [Attribute.STRENGTH]: 2, [Attribute.CHARM]: -2 })
  },

  // --- 少年 (11-17) ---
  {
    id: 'hacker_start',
    condition: (s) => s.age === 12 && s.Intellect > 12,
    text: () => "你黑进了学校的教务系统，把自己的成绩改成了满分，顺便给自己发了奖学金。",
    effect: () => ({ [Attribute.WEALTH]: 2, [Attribute.INTELLECT]: 2 })
  },
  {
    id: 'strange_dream',
    condition: (s) => s.age === 13,
    text: () => "你梦见自己是一个漂浮在虚空中的大脑，连接着无数电缆。",
    effect: () => ({ [Attribute.INTELLECT]: 1 }),
    logType: 'special'
  },
  {
    id: 'first_crush_rejected',
    condition: (s) => s.age === 15 && s.Charm < 5,
    text: () => "你向暗恋对象表白，对方嘲笑你长得像个未渲染完的模型。",
    effect: () => ({ [Attribute.CHARM]: -2, [Attribute.STRENGTH]: 2 })
  },
  {
    id: 'secret_society',
    condition: (s) => s.age === 16 && s.Wealth > 15,
    text: () => "你被邀请加入‘共济会少年团’，聚会上大家戴着羊头面具。",
    effect: () => ({ [Attribute.WEALTH]: 5, [Attribute.INTELLECT]: 2 }),
    logType: 'special'
  },
  {
    id: 'internet_addict',
    condition: (s) => s.age === 14 && Math.random() < 0.2,
    text: () => "你沉迷于暗网，看到了一些不该看的东西，比如正在拍卖的人类灵魂。",
    effect: () => ({ [Attribute.INTELLECT]: 3, [Attribute.CHARM]: -3 }),
    logType: 'special'
  },

  // --- 青年 (18-35) - 职业与冒险 ---
  {
    id: 'college_major',
    condition: (s) => s.age === 18,
    text: () => "考大学选专业。你滑动手太快，误选了‘死灵法术应用’专业。",
    effect: () => ({ [Attribute.INTELLECT]: 5, [Attribute.WEALTH]: -2 }),
    logType: 'special'
  },
  {
    id: 'work_996',
    condition: (s) => s.age === 22 && s.Wealth < 10,
    text: () => "你入职了一家大厂。因为签署了‘自愿出卖灵魂协议’，加班不算工资。",
    effect: () => ({ [Attribute.WEALTH]: 2, [Attribute.STRENGTH]: -5 })
  },
  {
    id: 'start_cultivation',
    condition: (s) => s.age > 20 && s.age < 30 && Math.random() < 0.05,
    text: () => "你在旧书摊买了一本《引气入体》，照着练了一晚，居然真的感觉到了气感！",
    effect: () => ({ [Attribute.STRENGTH]: 10, [Attribute.INTELLECT]: 5 }),
    logType: 'special'
  },
  {
    id: 'cyber_arm',
    condition: (s) => s.age === 24 && s.Wealth > 20,
    text: () => "为了提升工作效率，你花重金把右手换成了‘泰坦工业’的机械臂。",
    effect: () => ({ [Attribute.STRENGTH]: 10, [Attribute.WEALTH]: -10 }),
    logType: 'special'
  },
  {
    id: 'plastic_surgery',
    condition: (s) => s.age === 26 && s.Charm < 10 && s.Wealth > 10,
    text: () => "你整容了。医生把你的脸换成了一张当红明星的脸，除了偶尔会抽搐外很完美。",
    effect: () => ({ [Attribute.CHARM]: 15, [Attribute.WEALTH]: -10 }),
    logType: 'special'
  },
  {
    id: 'marriage_rich',
    condition: (s) => s.age === 28 && s.Charm > 20,
    text: () => "一个富豪向你求婚。虽然他有三个头，但非常有钱。",
    effect: () => ({ [Attribute.WEALTH]: 30, [Attribute.CHARM]: 5 }),
    logType: 'special'
  },
  {
    id: 'stock_crash',
    condition: (s) => s.age === 30 && Math.random() < 0.3,
    text: () => "股市崩盘。据说是AI操盘手突然决定毁灭人类经济体系。",
    effect: () => ({ [Attribute.WEALTH]: -15 })
  },
  {
    id: 'lab_accident',
    condition: (s) => s.age > 25 && s.Intellect > 20 && Math.random() < 0.1,
    text: () => "实验室发生事故。你被高能粒子流击中，获得了听到别人心声的能力。",
    effect: () => ({ [Attribute.INTELLECT]: 10, [Attribute.STRENGTH]: -5 }),
    logType: 'special'
  },

  // --- 中年 (36-60) - 危机与异变 ---
  {
    id: 'midlife_crisis_cult',
    condition: (s) => s.age === 38 && Math.random() < 0.2,
    text: () => "遭遇中年危机。你加入了一个崇拜‘旧日支配者’的教团寻求心灵慰藉。",
    effect: () => ({ [Attribute.WEALTH]: -5, [Attribute.INTELLECT]: 5, [Attribute.CHARM]: -5 }),
    logType: 'special'
  },
  {
    id: 'kid_mutant',
    condition: (s) => s.age === 40 && Math.random() < 0.1,
    text: () => "你的孩子觉醒了超能力，把家里的房子夷为平地。",
    effect: () => ({ [Attribute.WEALTH]: -20, [Attribute.STRENGTH]: -2 }),
    logType: 'special'
  },
  {
    id: 'ai_uprising',
    condition: (s) => s.age === 45 && Math.random() < 0.1,
    text: () => "智械危机爆发。你家里的扫地机器人试图谋杀你。",
    effect: () => ({ [Attribute.STRENGTH]: -5 }),
    logType: 'special'
  },
  {
    id: 'discover_matrix',
    condition: (s) => s.age === 50 && s.Intellect > 30,
    text: () => "你发现世界的源代码。你尝试修改由于被系统防火墙反噬，吐了一口血。",
    effect: () => ({ [Attribute.STRENGTH]: -10, [Attribute.INTELLECT]: 5 }),
    logType: 'special'
  },
  {
    id: 'political_leader',
    condition: (s) => s.age === 55 && s.Charm > 30 && s.Wealth > 30,
    text: () => "你竞选成为了‘新地城’的市长。你颁布的第一条法令是禁止人类在周二呼吸。",
    effect: () => ({ [Attribute.WEALTH]: 20, [Attribute.CHARM]: 10 }),
    logType: 'special'
  },

  // --- 老年 (60+) - 终局与超脱 ---
  {
    id: 'body_fail',
    condition: (s) => s.age === 65,
    text: () => "由于年轻时过度植入义体，你的神经系统开始排异。这很痛。",
    effect: () => ({ [Attribute.STRENGTH]: -15 }),
    logType: 'loss'
  },
  {
    id: 'write_memoir',
    condition: (s) => s.age === 70 && s.Intellect > 20,
    text: () => "你开始写回忆录《我与外星人同居的日子》，虽然是瞎编的，但畅销了。",
    effect: () => ({ [Attribute.WEALTH]: 10, [Attribute.CHARM]: 5 })
  },
  {
    id: 'ascension',
    condition: (s) => s.age > 80 && s.Strength > 50 && Math.random() < 0.1,
    text: () => "渡劫！九天雷劫落下，你肉身抗雷，即将飞升仙界！",
    effect: () => ({ [Attribute.STRENGTH]: -50, [Attribute.INTELLECT]: 50 }),
    logType: 'special'
  },
  {
    id: 'brain_upload',
    condition: (s) => s.age > 75 && s.Wealth > 50,
    text: () => "你购买了‘永恒意识’套餐，准备在肉体死亡后将意识上传至月球服务器。",
    effect: () => ({ [Attribute.WEALTH]: -50 }),
    logType: 'special'
  },
  {
    id: 'meet_dev',
    condition: (s) => s.age > 90 && Math.random() < 0.1,
    text: () => "你老糊涂了，开始对着空气说话：“喂，开发这个游戏的程序员，能给我加点属性吗？”",
    effect: () => ({ [Attribute.INTELLECT]: 5 }),
    logType: 'special'
  },

  // --- 填充事件 (Filler Events) - High probability to avoid "Nothing happened" ---
  {
    id: 'pollution_rain',
    condition: (s) => Math.random() < 0.3, // 30% chance each year if no other event picked
    text: () => "今天下了酸雨，空气中弥漫着硫磺味。",
    effect: () => ({ [Attribute.STRENGTH]: -1 })
  },
  {
    id: 'neon_night',
    condition: (s) => Math.random() < 0.3,
    text: () => "夜晚的霓虹灯格外刺眼，全息广告牌在你窗外闪烁个不停。",
    effect: () => ({ [Attribute.CHARM]: 1 })
  },
  {
    id: 'news_war',
    condition: (s) => Math.random() < 0.2,
    text: () => "新闻报道说，火星殖民地又爆发了叛乱。",
    effect: () => ({ [Attribute.WEALTH]: -1 })
  },
  {
    id: 'strange_noise',
    condition: (s) => Math.random() < 0.2,
    text: () => "你听到墙壁里传来奇怪的抓挠声。",
    effect: () => ({ [Attribute.INTELLECT]: -1 })
  },
  {
    id: 'price_up',
    condition: (s) => Math.random() < 0.2,
    text: () => "合成营养膏又涨价了，生活越来越艰难。",
    effect: () => ({ [Attribute.WEALTH]: -2 })
  },
  {
    id: 'lucky_day',
    condition: (s) => Math.random() < 0.15,
    text: () => "你在路边捡到了一个还能用的电子元件。",
    effect: () => ({ [Attribute.WEALTH]: 2 })
  },
  {
    id: 'feeling_good',
    condition: (s) => Math.random() < 0.15,
    text: () => "今天天气不错，尽管天空是诡异的紫色。",
    effect: () => ({ [Attribute.STRENGTH]: 1 })
  },
  {
    id: 'viral_video',
    condition: (s) => Math.random() < 0.1,
    text: () => "你拍的猫咪视频在星际网络上火了。",
    effect: () => ({ [Attribute.CHARM]: 2, [Attribute.WEALTH]: 1 })
  },
   {
    id: 'glitch',
    condition: (s) => Math.random() < 0.05,
    text: () => "世界突然卡顿了一下，所有人的动作都停滞了0.5秒。",
    effect: () => ({ [Attribute.INTELLECT]: 1 }),
    logType: 'special'
  }
];

// Fallback event - rarely seen now
export const DEFAULT_EVENT: GameEvent = {
  id: 'nothing',
  condition: () => true,
  text: () => "这一年平淡无奇，你只是庞大机械世界中的一颗螺丝钉。",
  effect: () => ({})
};