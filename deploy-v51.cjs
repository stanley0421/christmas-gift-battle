'use strict';
const fs=require('node:fs'),path=require('node:path');
const patches={
  "server.js": [
    [
      "check(r.players.length===N,'須9人全部加入');stage(r,'draw',0,now)",
      "check(r.players.length>=2&&r.players.length<=N,'至少2位玩家才能開始');if(d.count!=null)check(d.count===r.players.length,'玩家人數已變更，請重新確認');r.held=Array(r.players.length).fill(null);stage(r,'draw',0,now)"
    ],
    [
      "r.opened.length===N?'end':'reveal'",
      "r.opened.length===r.players.length?'end':'reveal'"
    ]
  ],
  "public/app.js": [
    [
      "九人聖誕派對",
      "多人聖誕派對"
    ],
    [
      "主辦人・建立九人房間",
      "主辦人・建立遊戲房間"
    ],
    [
      "${9-pending().length} / 9",
      "${state.players.length-pending().length} / ${state.players.length}"
    ],
    [
      "'九人遊戲房間','請將邀請連結傳給朋友，九人到齊後由主辦人開始。'",
      "'多人遊戲房間','2～9 人皆可遊玩。主辦人確認實際到場人數後即可開始；開始後不再接受新玩家。'"
    ],
    [
      "${s.players.length} / 9 人",
      "目前 ${s.players.length} 人加入（上限 9 人）"
    ],
    [
      "button('lockLobby','九人到齊・開始抽卡',false,s.players.length!==9)",
      "button('lockLobby','以目前 '+s.players.length+' 人開始抽卡',false,s.players.length<2)"
    ],
    [
      "${s.players.filter(p=>p.drawn).length} / 9",
      "${s.players.filter(p=>p.drawn).length} / ${s.players.length}"
    ],
    [
      "${9-list.length} / 9",
      "${s.players.length-list.length} / ${s.players.length}"
    ],
    [
      "(s.opened.length+1)+' / 9'",
      "(s.opened.length+1)+' / '+s.players.length"
    ],
    [
      "s.opened.length+' / 9'",
      "s.opened.length+' / '+s.players.length"
    ],
    [
      "'九份禮物・九份驚喜'",
      "s.players.length+' 份禮物・'+s.players.length+' 份驚喜'"
    ],
    [
      "${state.players.filter(p=>p.registered).length} / 9",
      "${state.players.filter(p=>p.registered).length} / ${state.players.length}"
    ],
    [
      "switch(a){case'copyShare'",
      "switch(a){case'lockLobby':{let count=state.players.length;if(!window.confirm('確定以目前 '+count+' 位玩家開始？開始後房間將鎖定，其他人不能再加入。'))return;return act('lockLobby',{count})}case'copyShare'"
    ]
  ],
  "public/index.html": [
    [
      "V5.0",
      "V5.1"
    ]
  ]
};
for(const [file,changes] of Object.entries(patches)){const p=path.join(__dirname,'release',file);let s=fs.readFileSync(p,'utf8');for(const [from,to] of changes){if(!s.includes(from)){if(s.includes(to))continue;throw new Error('Patch source missing: '+file+' '+from)}s=s.split(from).join(to)}fs.writeFileSync(p,s)}
console.log('V5.1 flexible player count applied');
