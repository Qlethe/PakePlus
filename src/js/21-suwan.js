//=====【新增CG视频场景：田埂初遇CG】=====
scenes.cg_suwan_tiangeng = {
  title: 'CG · 田埂初见',
  text: () => `
<div id="cgWrap" style="width:100%;">
  <video id="cgSuwanVid" muted playsinline style="max-width:100%;border-radius:8px;display:block;">
    <source src="videos/suwan_tiangeng.mp4" type="video/mp4">
    <p>视频加载失败，请检查videos文件夹与视频文件名</p>
  </video>
  <p class="dim" id="cgTip">点击画面播放CG</p>
</div>
  `,
  opts: () => {
    const wrap = document.getElementById("cgWrap");
    const vid = document.getElementById("cgSuwanVid");
    const tip = document.getElementById("cgTip");
    if (!vid || !wrap || !tip) return [];

    wrap.onclick = async () => {
      try {
        await vid.play();
        tip.textContent = "CG播放中，请等待视频播放完毕……";
        wrap.onclick = null;
      } catch (err) {
        console.log("CG播放异常：", err);
        tip.textContent = "播放失败，请检查视频文件路径";
      }
    };

    vid.onended = () => {
      const box = document.getElementById("opts");
      box.innerHTML = `<button class="opt">继续观看剧情</button>`;
      box.querySelector(".opt").onclick = () => {
        render("meet_suwan");
      };
    };
    return [];
  }
};

scenes.meet_suwan = {
  title: '三 · 田埂初遇｜14岁',
  text: () => `<p>初夏正午，日头毒辣，稻田绿浪翻滚，田埂泥土晒得发烫。蝉鸣吵得人耳朵发沉。你干完半晌农活，裤脚卷到膝盖，小腿糊满黄泥，正坐在田埂石头上擦汗。</p><p>坡上茅草茂密，苏挽月抱着一大捆稻草，背上还挎竹背篓，要割草回去垫牛圈、喂猪。脚下踩到一块滑腻泥块，身子猛地一踉跄。</p><p>怀里稻草哗啦啦四散滚落，背篓翻倒，猪草撒得满地，几根尖锐草叶刮到她手背，划出细细几道红印子。</p><img class="npc-img" src="images/suwan.png" alt="苏挽月" onerror="this.style.display='none'"><p>她慌忙蹲下身，双手慌乱去搂稻草，额角汗珠顺着脸颊往下淌，几缕黑发黏在鬓边。抬头一眼撞见歇在此处的你，整个人瞬间僵住，窘迫得手足无措。</p><p class="npc">苏挽月（慌忙低下头，手不停扒拉地上干草，声音又轻又窘）：“哎呀……怎么偏偏叫你看见了，实在太狼狈。我想着趁日头还没有最毒，多割些回去。哪知道脚下一滑，全都弄撒了。这下子，不知道要拾到什么时候。你……你干完活了？坐在这里歇息？”</p>`,
  opts: () => [
    { t: '【温柔共情】走上前蹲下帮她收拢稻草，递出粗布包扎手上伤口', act: () => { aff('苏挽月', 12); }, next: 'river_summer' },
    { t: '【主动撩拨】上前，脚掌轻压住几根稻草，笑着打趣她', act: () => { aff('苏挽月', 6); }, next: 'river_summer' },
    { t: '【淡漠疏离】坐在原地淡淡提醒，转头望向稻田不再多看', act: () => { aff('苏挽月', 1); }, next: 'river_summer' }
  ]
};

scenes.river_summer = {
  title: '四 · 河畔晚风｜14岁夏末',
  text: () => {
    const lv = affLevel(S.aff['苏挽月'] || 0);
    let dial = '';
    if (lv === '初识') {
      dial = `<p class="npc">苏挽月（眼神躲闪，手上捶衣动作不停，不敢长久看向你）：“你也来河边洗身子？天快要黑透，入夜之后河水寒气重，不要在水边逗留太久。……家里晚饭应该快要做好，洗完早些回去吧。”</p>`;
    } else if (lv === '心生好感') {
      dial = `<p class="npc">苏挽月（捶衣的木槌节奏慢下来，偷偷飞快瞟你一眼立刻低头）：“看你满身泥土，今日田里活计想必十分熬人吧。这几日天热，干重活最耗力气，吃饭可不能糊弄过去。”</p>`;
    } else {
      dial = `<p class="npc">苏挽月（耳尖泛红，手指攥紧篮边，声音轻得几乎被流水盖住）：“……真巧，竟会在这里遇见你。我篮子里面带了点吃的。”</p>`;
    }
    return `<p>黄昏，村外小河。落日把河面染成橘红，芦苇随风摇摆，蛙声此起彼伏。村里妇人大多已经归家，岸边只剩零星人影。</p><p>你干完农活，来河边清洗腿脚，冲掉小腿黄泥。远远就看见苏挽月蹲在水边捶洗衣物，木盆堆着一大盆家里换下来的粗布衣裳。脚边摆一只蓝印花布盖着的竹提篮。听见脚步声，她回头看见是你，下意识身体挪动，把提篮死死挡在身后。篮子缝隙飘出淡淡的杂粮烘烤香气。</p>${dial}<img class="npc-img" src="images/suwan.png" alt="苏挽月" onerror="this.style.display='none'">`;
  },
  opts: () => [
    { t: '【温柔共情】看穿小动作，温和询问篮子里是什么', act: () => { aff('苏挽月', 12); }, next: 'qixi_peng' },
    { t: '【主动撩拨】笑着打趣，莫不是专门在此等我', act: () => { aff('苏挽月', 7); }, next: 'qixi_peng' },
    { t: '【淡漠疏离】简单洗完手脚便打算离开', act: () => { aff('苏挽月', -4); }, next: 'qixi_peng' }
  ]
};

scenes.qixi_peng = {
  title: '五 · 七夕瓜棚｜15岁',
  text: () => {
    const happy = (S.aff['苏挽月'] || 0) >= 55;
    let hideTip = '';
    if (happy) {
      hideTip = `<p class="npc">苏挽月（沉默片刻，飞快编好一枚狗尾巴草指环塞到你手心，转身跑开，远远飘来声音）：“随便编的玩意儿，你拿去玩玩就好，千万不要当真！”</p>`;
    }
    return `<p>七月初七七夕夜晚。乡下没有花灯，只有漫天密密麻麻的星辰。村西老瓜棚，藤蔓爬满木架，地上落满卷曲枯黄瓜叶。乡间老话：七夕夜躲进瓜棚，能够听见牛郎织女私语。</p><p>家中长辈全都串门闲聊去了。你独自来瓜棚乘凉。走近才发现，苏挽月已经站在棚下，仰着头望向漫天星河，手里捏着一小把刚摘的狗尾巴草。听见脚步声，她猛地回头。</p><img class="npc-img" src="images/suwan.png" alt="苏挽月" onerror="this.style.display='none'"><p class="npc">苏挽月（受惊后退半步，看清是你才稍稍放松）：“原来是你……我趁着家里人无暇管我，偷偷跑过来瞧星星。村里老人都说，今夜趴在瓜棚底下，可以听见天上神仙说话。你怎么也会来此处？难道，你也想听天上人说话？”</p>${hideTip}`;
  },
  opts: () => [
    { t: '【温柔共情】走到她身侧，并肩仰望星空', act: () => { aff('苏挽月', 13); }, next: 'winter_chai' },
    { t: '【主动撩拨】凑近半步，拿乡间习俗说笑', act: () => { aff('苏挽月', 8); }, next: 'winter_chai' },
    { t: '【淡漠疏离】站远几步，淡淡应答', act: () => { aff('苏挽月', 2); }, next: 'winter_chai' }
  ]
};

scenes.winter_chai = {
  title: '六 · 冬夜柴门闲话｜15岁深冬',
  text: () => `<p>深冬傍晚，寒风呼啸，天上飘细碎小雪。农家院落柴门边，柴火垛堆得老高。家家户户门窗紧闭，到处冷飕飕。</p><p>你出门捡拾枯枝柴火，打算抱回家烧炕。路过苏家院墙，看见苏挽月独自站在柴门边，抱着一捆干柴，鼻尖冻得通红，双手冻得发紫。风太大，柴捆散开，木柴滚落一地。</p><img class="npc-img" src="images/suwan.png" alt="苏挽月" onerror="this.style.display='none'"><p class="npc">苏挽月（呵出一团白雾，不停揉搓冻僵的手掌，望着满地散落木柴轻轻叹气）：“这北风真是不讲道理，好好一捆柴火，又被吹散开。天太冷，柴火又冰，摸一会儿，手指就快要失去知觉。这么冷的天，你怎么还出来拾柴？外面风雪这么大，怎么不待在家中取暖？”</p>`,
  opts: () => [
    { t: '【温柔共情】放下枯枝，上前帮她收拢木柴', act: () => { aff('苏挽月', 11); }, next: 'fate_cross' },
    { t: '【主动撩拨】靠在柴垛边，笑着同她讲话', act: () => { aff('苏挽月', 5); }, next: 'fate_cross' },
    { t: '【淡漠疏离】简单叮嘱，抱着柴火继续赶路', act: () => { aff('苏挽月', -3); }, next: 'fate_cross' }
  ]
};

scenes.fate_cross = {
  title: '七 · 十六岁命运岔路口｜16岁',
  text: () => {
    const badLuck = S.stats.luck <= 3;
    let badOptText = '';
    if (badLuck) {
      badOptText = `<p class="dim">【凶兆】灾年收成惨淡，人牙子正在村中游走，暗藏祸路。</p>`;
    }
    return `<p>自家小院黄昏，低矮土墙，院中散落锄头镰刀。天色灰蒙蒙。你年满十六，正式成人。</p><p class="npc">父亲（把锄头重重顿在石阶地面，神色严肃）：“咱们农家人的根就在这片泥土。守好家里几亩田地，娶妻生子，安安稳稳度过一生，便是普通人最好的本分。”</p><p class="npc">母亲（压低声音，眼眶微微泛红，掏出打满补丁的青布小包）：“娘知晓日日种地有多苦。这包银子你收好，去镇上求学赶考。一朝考取功名，你便不用困在泥土之中。万万不要叫你爹爹得知这件事。”</p><p>院外传来喧嚣声响。边关募兵差役敲锣打鼓走过村口，高声呼喊，从军立军功，可以搏出一身前程。与此同时，南下路过此地的商队正在村口歇脚，领队高声招揽愿意远行的年轻人，可以走遍大江南北。</p>${badOptText}<p>院墙外面，有一道浅浅人影。苏挽月悄悄扒着土墙缝隙，把院内的对话听了大半。她攥着衣角，指尖绞得布面起皱。</p><p class="npc">苏挽月（墙外声音压得极轻）：“……他要往哪里去。”</p>`;
  },
  opts: () => {
    const badLuck = S.stats.luck <= 3;
    const arr = [
      { t: '【分支A】留乡务农，接过锄头守故土', next: 'branch_a_farm' },
      { t: '【分支B】收下银两，赴镇上赶考', next: 'branch_b_study' },
      { t: '【分支C】报名投军，奔赴边关', next: 'branch_c_army' },
      { t: '【分支D】跟随商队远行闯荡', next: 'branch_d_trade' }
    ];
    if (badLuck) {
      arr.push({ t: '【厄运祸路】灾年歉收，被人牙子哄骗离开家乡', next: 'branch_e_badend' });
      arr.push({ t: '【祸路】灾年断炊，被人牙子以“入宫当差”为名骗走', next: 'eunuch_sell' });
    }
    return arr;
  }
};

scenes.branch_a_farm = {
  title: '分支A · 留乡务农',
  text: () => {
    const lv = affLevel(S.aff['苏挽月'] || 0);
    let dial = '';
    if (lv === '初识') {
      dial = `<p class="npc">苏挽月（语气客气疏离）：“留下来也好，在外漂泊风霜劳苦。守着家中田地，起码衣食有着落。我就是过来随口问一声，天色不早，我该回家帮我娘烧晚饭了。”</p>`;
    } else if (lv === '心生好感') {
      dial = `<p class="npc">苏挽月（抬眼飞快望你一眼又低下头，脸颊微微发烫）：“若是留在家乡，日子虽平淡，却也安稳。……若是日后托媒人说亲，你心里，可曾有半分属意之人？”</p>`;
    } else {
      dial = `<p class="npc">苏挽月（指尖捏得布包边角起褶皱，声音微微发颤，递过布鞋布包）：“我听见你父亲说，要托媒人给你说亲。这里面是我前些日子缝的一双布鞋。若是你愿意……我盼着，来提亲的媒人，能够走到我苏家的院门。”</p>`;
    }
    return `<p>小院，你伸手接过父亲递过来的锄头，木柄粗糙磨手。</p><p class="npc">父亲（长舒一口气，神色缓和下来）：“好，这才是农家孩儿该有的样子。好好侍弄田地，过些日子，我便托媒人，给你相看一门好亲事。”</p><p>等到天色完全暗下，院门外传来轻轻叩门声。苏挽月站在门槛外，手里提着一个小小的布包。晚风撩动她的粗布衣裙。</p><img class="npc-img" src="images/suwan.png" alt="苏挽月" onerror="this.style.display='none'"><p class="npc">苏挽月（垂着眼，不敢直视你的眼睛，双手紧紧攥住布包）：“我听村里人说，你决定留下来种地，不往外走了。我……我是过来问问你。往后，你就真的一直留在此地了吗？”</p>${dial}`;
  },
  opts: () => [
    { t: '【温柔共情】接过布鞋，坦白心中属意是她，答应登门提亲', act: () => { aff('苏挽月', 10); }, next: 'end_a_he' },
    { t: '【主动撩拨】接过布包笑着逗她', act: () => { aff('苏挽月', 5); }, next: 'end_a_he' },
    { t: '【淡漠疏离】淡淡收下，推说亲事父母做主', act: () => { aff('苏挽月', -8); }, next: 'end_a_be' }
  ]
};

scenes.end_a_he = {
  title: '结局｜粗茶淡饭，一世安稳',
  text: () => `<div class="card"><div class="crow"><span>圆满结局</span><b>粗茶淡饭，一世安稳</b></div></div><p>两年之后，锣鼓简单，红布简朴。你迎娶苏挽月。往后数十载，春种秋收。白日一同下地，夜里一盏油灯，她做饭，你编竹筐。日子清贫却少有争执。儿女绕膝，到老白头。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.end_a_be = {
  title: '结局｜擦肩而过，一生遗憾',
  text: () => `<div class="card"><div class="crow"><span>遗憾结局</span><b>擦肩而过，一生遗憾</b></div></div><p>苏挽月听从家中安排嫁去邻村。迎亲那日，花轿从村口老槐树经过，轿帘掀开一角，她远远望一眼你站立的田埂，随即帘子落下。往后岁岁相逢只是邻里，再无儿女情长。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.branch_b_study = {
  title: '分支B · 赴镇上赶考',
  text: () => {
    const lv = affLevel(S.aff['苏挽月'] || 0);
    let dial = '';
    if (lv === '初识') {
      dial = `<p class="npc">苏挽月（语气客气克制）：“读书是好事，祝你能够学有所成。前路遥远，在外好好照料自己。我该回去了。”</p>`;
    } else if (lv === '心生好感') {
      dial = `<p class="npc">苏挽月（嘴唇微微颤抖，藏住不舍）：“寒窗苦读十分熬人。你在外，切莫太过苛待自己。只是……你这一走，归期遥遥，我不知道，我们还能不能再有如今这般相见的时候。”</p>`;
    } else {
      dial = `<p class="npc">苏挽月（眼眶泛红，强忍着不让眼泪掉下来）：“我夜夜睡不着，一想到你要走远，心里就空落落的。我可以等。可我怕，怕你高中之后，眼界开阔，便再也不愿回到这小小的乡野村落。”</p>`;
    }
    return `<p>深夜小院。你把沉甸甸的铜钱小包揣进怀中。夜色漆黑，远处几声狗吠。离家就在第二日清晨。</p><p>天还未亮，鸡鸣刚响。你收拾简单行囊。院门外，苏挽月已经等了许久。天边只有一点蒙蒙鱼肚白。她手里拿着一个缝制细密的荷包，眼底带着淡淡的青黑，指尖还有针扎出来的细小针孔。</p><img class="npc-img" src="images/suwan.png" alt="苏挽月" onerror="this.style.display='none'"><p class="npc">苏挽月：“我听说，天亮之后，你就要动身去往镇上读书。连夜赶做的一个荷包，你带在身上。路上风霜大，盼它能护你一路平安。”</p>${dial}`;
  },
  opts: () => [
    { t: '【温柔共情】接过荷包，郑重许下归期之约', act: () => { aff('苏挽月', 12); }, next: () => (S.stats.intel >= 7 && S.stats.luck >= 5) ? 'end_b_he' : 'end_b_be1' },
    { t: '【主动撩拨】把荷包系腰间，半开玩笑离别', act: () => { aff('苏挽月', 6); }, next: 'end_b_be2' },
    { t: '【淡漠疏离】拱手道谢，不谈将来', act: () => { aff('苏挽月', -10); }, next: 'end_b_be3' }
  ]
};

scenes.end_b_he = {
  title: '结局｜锦衣归乡，不负青梅',
  text: () => `<div class="card"><div class="crow"><span>圆满结局</span><b>锦衣归乡，不负青梅</b></div></div><p>数年寒窗，你金榜题名。骑着马回到村口老槐树。苏挽月站在树下等你。你兑现诺言，三媒六聘把她娶过门。虽你身在官场公务繁忙，但只要得空便会陪她闲话乡间旧事。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.end_b_be1 = {
  title: '结局｜空守归约，旧梦成空',
  text: () => `<div class="card"><div class="crow"><span>遗憾结局</span><b>空守归约，旧梦成空</b></div></div><p>一次次落榜，囊中羞涩，无颜还乡。苏挽月苦苦等候三年，父母不断施压。花轿起行那一日，她把当年你收下的荷包，埋在老槐树树根底下。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.end_b_be2 = {
  title: '结局｜诺言模糊，因缘错过',
  text: () => `<div class="card"><div class="crow"><span>遗憾结局</span><b>诺言模糊，因缘错过</b></div></div><p>当年离别只是玩笑，没有郑重许下婚约。纵然你后来考中，朝中权贵拉拢，安排世家联姻。你再没有回到村子迎娶苏挽月。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.end_b_be3 = {
  title: '结局｜山水两隔，不复相见',
  text: () => `<div class="card"><div class="crow"><span>遗憾结局</span><b>山水两隔，不复相见</b></div></div><p>一句未来难料，斩断所有念想。你奔赴学海，她早早嫁作他人妇。往后江湖路远，此生很难再有相逢。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.branch_c_army = {
  title: '分支C · 报名投军奔赴边关',
  text: () => {
    const lv = affLevel(S.aff['苏挽月'] || 0);
    let dial = '';
    if (lv === '初识') {
      dial = `<p class="npc">苏挽月（克制住情绪）：“男儿有志报国，我不该多言。只是沙场凶险，盼望你能够平安归来。”</p>`;
    } else if (lv === '心生好感') {
      dial = `<p class="npc">苏挽月（攥紧护腕，指尖发白）：“功名固然诱人，可性命才是最要紧的。刀箭不长眼睛。我不知道此去，你能不能活着回到家乡。”</p>`;
    } else {
      dial = `<p class="npc">苏挽月（眼泪顺着脸颊往下淌，顾不得旁人围观）：“我不想什么将军夫人的荣耀。我只想要你平平安安活着回来。我会在家中等你。年年春日，我都会来这棵老槐树下望一望大路。”</p>`;
    }
    return `<p>村口大槐树下。募兵的旗帜迎风哗啦啦作响。锣鼓喧天。你登记姓名，换上粗布征衣。就要跟着队伍即日开拔。</p><p>苏挽月听闻消息，狂奔到村口。鬓发散乱，手里捧着一副熬夜缝出来的布护腕。风吹得她衣裙猎猎抖动。</p><img class="npc-img" src="images/suwan.png" alt="苏挽月" onerror="this.style.display='none'"><p class="npc">苏挽月（大口喘着气，跑到你面前，眼眶通红，声音带着哭腔）：“你真的要去边关打仗吗？那里刀枪无眼，是要拿性命去拼的地方啊！”</p>${dial}`;
  },
  opts: () => [
    { t: '【温柔共情】收好护腕，郑重许诺若活着便回来寻她', act: () => { aff('苏挽月', 12); }, next: () => (S.stats.body >= 7 && S.stats.luck >= 5) ? 'end_c_he' : 'end_c_be1' },
    { t: '【主动撩拨】绑上护腕，开玩笑说挣功名回来', act: () => { aff('苏挽月', 7); }, next: 'end_c_be2' },
    { t: '【淡漠疏离】道谢，把儿女情长放在身后', act: () => { aff('苏挽月', -9); }, next: 'end_c_be2' }
  ]
};

scenes.end_c_he = {
  title: '结局｜百战归乡，槐下相逢',
  text: () => `<div class="card"><div class="crow"><span>圆满结局</span><b>百战归乡，槐下相逢</b></div></div><p>边关数载，满身风霜伤痕，你活着回到村口老槐树。苏挽月依旧在此处等你。历经生死，你们格外珍惜得来不易的相守。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.end_c_be1 = {
  title: '结局｜槐下空等，一世孤影',
  text: () => `<div class="card"><div class="crow"><span>悲剧结局</span><b>槐下空等，一世孤影</b></div></div><p>阵亡消息送回村子。苏挽月不肯接受现实。岁岁春日，老槐树下总能看见她的身影，直至白发苍苍，终身未嫁。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.end_c_be2 = {
  title: '结局｜誓言轻许，终究错过',
  text: () => `<div class="card"><div class="crow"><span>遗憾结局</span><b>誓言轻许，终究错过</b></div></div><p>沙场侥幸存活，但军功在身，被调往别处任职。旧日约定淡忘，苏挽月熬不过年岁，听从家里安排出嫁。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.branch_d_trade = {
  title: '分支D · 跟随商队远行闯荡',
  text: () => {
    const lv = affLevel(S.aff['苏挽月'] || 0);
    let dial = '';
    if (lv === '初识') {
      dial = `<p class="npc">苏挽月：“闯荡江湖是你的志向。我只愿你路途平安。”</p>`;
    } else if (lv === '心生好感') {
      dial = `<p class="npc">苏挽月（眉头紧锁，满心忧虑）：“这一去，山高水远，书信都未必能够顺利送回村子。外面的世界很大，见过繁华之后，你还会不会记得这个小小的村庄？”</p>`;
    } else {
      dial = `<p class="npc">苏挽月（双手紧紧攥住包袱，声音发颤）：“我舍不得你走。可我拦不住你的心意。我可以等你的书信。可我怕路途遥远，连信都递不回来。”</p>`;
    }
    return `<p>村口空地，骡马成群，货箱堆叠。商队号角即将吹响，马上就要启程南下。</p><p>苏挽月匆匆赶来，手里提着一个包袱，里面是干粮、晒干的腌菜，还有几双她亲手纳的布鞋。</p><img class="npc-img" src="images/suwan.png" alt="苏挽月" onerror="this.style.display='none'"><p class="npc">苏挽月（望着驮满货物的骡马，神色不安）：“商队远行千里，路上有山匪、有瘴气，江河风浪也凶险万分。你当真决意要走？”</p>${dial}`;
  },
  opts: () => [
    { t: '【温柔共情】接过包袱，许诺会寄书信，攒够钱财便归来', act: () => { aff('苏挽月', 12); }, next: () => (S.stats.luck >= 6) ? 'end_d_he' : 'end_d_be1' },
    { t: '【主动撩拨】掂掂包袱，说笑挣大钱回来娶她', act: () => { aff('苏挽月', 6); }, next: 'end_d_be2' },
    { t: '【淡漠疏离】收下包袱，言明归期未定不必盼我', act: () => { aff('苏挽月', -10); }, next: 'end_d_be2' }
  ]
};

scenes.end_d_he = {
  title: '结局｜归舟故里，不负相思',
  text: () => `<div class="card"><div class="crow"><span>圆满结局</span><b>归舟故里，不负相思</b></div></div><p>数年漂泊经商，你积攒钱财回到故土。兑现旧日约定，迎娶苏挽月。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.end_d_be1 = {
  title: '结局｜鸿雁难寄，旧约成空',
  text: () => `<div class="card"><div class="crow"><span>遗憾结局</span><b>鸿雁难寄，旧约成空</b></div></div><p>路途凶险，书信时断时续。年复一年没有归期。苏挽月熬不过家族压力，最终嫁作他人。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.end_d_be2 = {
  title: '结局｜江湖漂泊，故人远去',
  text: () => `<div class="card"><div class="crow"><span>遗憾结局</span><b>江湖漂泊，故人远去</b></div></div><p>在外浮沉辗转，渐渐与家乡断了音讯。苏挽月听从家中安排出嫁，你们此生再无缘相守。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};

scenes.branch_e_badend = {
  title: '厄运 · 灾年祸路',
  text: () => `<p>大灾之年，田地歉收，家中粮食见底。人牙子来到村中，花言巧语，说外头有活计，管饭给工钱。你被哄骗，跟着人牙子离开村庄。</p><p>临走之前，苏挽月听说消息，疯一样冲到村口。</p><img class="npc-img" src="images/suwan.png" alt="苏挽月" onerror="this.style.display='none'"><p class="npc">苏挽月（泪流满面，死死拉住你的衣袖不肯放手）：“不要跟他走！我听村里老人说，这人牙子哄骗乡人，好多人出去就再也回不来了！你若是走了，我还能再见到你吗？！”</p><div class="card"><div class="crow"><span>悲剧结局</span><b>一别永绝，故里故人</b></div></div><p>你被辗转贩卖，远离故土。从此山海隔绝。你漂泊异乡挣扎求生，再也回不到那座小村落。苏挽月守着念想，却此生再也见不到你。</p>`,
  opts: () => [{ t: '【重新抽签，另起一生】', act: () => { S = newState(); }, next: 'ritual' }]
};
