function getCrisis(){
  if(S.isEmperor||S.isEunuch||S.isBrothel||S.forcedEnd) return null;
  const rs=S.route, st=S.stats;
  if(isMale()){
    if(rs==='r_trade' && st.luck<=5){
      return {title:'劫 · 江上风浪',text:`<p>商队行至大江中流，天色骤暗。船工说这是几十年难遇的黑风。</p><p>浪头拍上甲板，货箱一个接一个滑进江里。你抓着缆绳，指节发白。</p><p class="npc">老船工嘶声道：“货是保不住了！人……人还来得及！”</p>`,rescue:'弃货保命，死死抓住缆绳',stat:'body',failKey:'ship'};
    }
    if((rs==='r_army'||rs==='r_wuzhi'||rs==='r_shubian') && st.luck<=4 && st.body<=6){
      return {title:'劫 · 孤城血战',text:`<p>敌军围城已是第九日。城头的旗被射落了三回，每一回都有人冒死竖起来。</p><p>你身边的兄弟一个个倒下去，热血流进砖缝里，很快冻住。</p><p class="npc">副将满身是血地笑：“撑到援军来……我们就能活。”</p>`,rescue:'拼死杀出一条血路，护住城门',stat:'body',failKey:'war'};
    }
    if((rs==='r_study'||rs==='r_keju'||rs==='r_mufu') && st.luck<=4){
      return {title:'劫 · 党争倾覆',text:`<p>御史台的弹劾折子一夜之间递了二十七道，上头列着你的名字，一条一条，措辞滴水不漏。</p><p>你想辩解，可那些罪名里，有几条是真的——你替人办过事，那些事，如今都成了刀。</p><p class="npc">同僚隔着牢门低声道：“认了吧。认了，兴许还能留条命。”</p>`,rescue:'咬死不认，暗中递出最后一封密信',stat:'intel',failKey:'clan'};
    }
  }else{
    if(rs==='r_xuanxiu' && st.luck<=4 && !S.flags.femaleEmperor && !S.flags.timeTravel){
      return {title:'劫 · 冷宫',text:`<p>有人在你宫里搜出了一包东西，说是麝香。</p><p>你没有做过，可这宫里，做没做过从来不要紧。</p><p class="npc">来传旨的太监低着头，声音很轻：“娘娘……认了吧。认了，还能留在这宫里。”</p>`,rescue:'冷静陈情，请陛下亲审',stat:'intel',failKey:'coldpalace'};
    }
    if(rs==='r_heqin' && st.luck<=5){
      return {title:'劫 · 塞外风雪',text:`<p>和亲三年，老汗王死了。按那边的规矩，你要嫁给他的儿子。</p><p>送信的使者立在帐外，风把他的袍子吹得猎猎作响，他不敢看你。</p><p class="npc">“这是草原的规矩。”他说，“公主……没有别的路。”</p>`,rescue:'借裴烈留下的铜哨，传信求援',stat:'looks',failKey:'heqin_hard'};
    }
    if((rs==='r_marry'||rs==='r_nvgu') && st.luck<=2){
      return {title:'劫 · 门庭倾覆',text:`<p>抄家的兵丁撞开大门时，天还没亮。</p><p>母亲把你往后门推，声音抖得不成样子：“走……别回头。”</p><p>后门外的巷子里，一顶青布小轿已经等在那里。</p>`,rescue:'躲进邻家柴房，赌他们不会细搜',stat:'intel',failKey:'brothel'};
    }
  }
  return null;
}

scenes.final_check={title:'命运劫数',text:()=>{const c=getCrisis();if(c&&!S.flags.resolved)return c.text;if(S.flags.saved){return `<p>你从这一场死局里，生生挣出了一条活路。</p><p>惊魂未定，可天光已经亮了。你摸了摸自己的心口，还热着。</p><p>岁月流转，你的故事迎来结局。</p>`;}if(isMale()&&S.stats.luck<=2&&!S.isEmperor&&!S.isEunuch&&!S.forcedEnd&&!S.flags.saved){return `<p>厄运终至。祸事轰然降临。${S.origin==='农家布衣'?'家遭横祸，无力偿债，你被净身送入宫中做内侍。':S.origin==='官宦士族'?'家族卷入大案，男丁受腐刑没入皇宫。':'夺嫡失败，不赐死，处以腐刑囚于宫闱。'}</p>`;}if(!isMale()&&S.stats.luck<=2&&!S.isBrothel&&!S.forcedEnd&&!S.flags.saved){return `<p>厄运终至。灾祸轰然降临。${S.origin==='农家布衣'?'家破欠债，你被人贩子卖入青楼。':S.origin==='官宦士族'?'家族抄家，女眷没入教坊司。':'国败受辱，皇室女子贬入风尘。'}</p>`;}return `<p>岁月流转，大半生的浮沉落定，你的故事迎来结局。</p>`;},opts:()=>{const c=getCrisis();if(c&&!S.flags.resolved){return [{t:`【拼死一搏】${c.rescue}`,act:()=>{S.flags.resolved=true;const chance=clamp(0.30+(S.stats[c.stat]||5)*0.05+S.stats.luck*0.02,0.15,0.85);if(Math.random()<chance){S.flags.saved=true;}else{if(c.failKey==='brothel')S.isBrothel=true;else S.forcedEnd=c.failKey;}},next:'final_check'},{t:'【认命】不再挣扎，静待天命',act:()=>{S.flags.resolved=true;if(c.failKey==='brothel')S.isBrothel=true;else S.forcedEnd=c.failKey;},next:'final_check'}];}if(isMale()&&S.stats.luck<=2&&!S.isEmperor&&!S.isEunuch&&!S.forcedEnd&&!S.flags.saved){S.isEunuch=true;return [{t:'接受残酷命运',next:'final'}];}if(!isMale()&&S.stats.luck<=2&&!S.isBrothel&&!S.forcedEnd&&!S.flags.saved){S.isBrothel=true;return [{t:'接受残酷命运',next:'final'}];}return [{t:'走向最终结局',next:'final'}];}};