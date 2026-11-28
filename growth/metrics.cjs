'use strict';
function summarize(rows){
 const groups=new Map(),orders=new Map();
 for(const r of rows){
 if(!r||typeof r.campaign!=='string'||!r.campaign)throw Error('campaign required');
 if(!groups.has(r.campaign))groups.set(r.campaign,{campaign:r.campaign,spend:0,visits:0,trialStarts:0,trialCompletes:0,checkoutClicks:0,orders:0,gross:0,refunds:0});
 const g=groups.get(r.campaign);
 if(r.type==='metrics'){for(const k of ['spend','visits','trialStarts','trialCompletes','checkoutClicks']){if(!Number.isSafeInteger(r[k])||r[k]<0)throw Error('invalid '+k);g[k]+=r[k]}}
 else if(r.type==='verified_order'){if(!r.orderId||!Number.isSafeInteger(r.paid)||!Number.isSafeInteger(r.refunded)||r.paid<=0||r.refunded<0||r.refunded>r.paid)throw Error('invalid order');const old=orders.get(r.orderId);if(old&&(old.campaign!==r.campaign||old.paid!==r.paid||old.refunded!==r.refunded))throw Error('conflicting order snapshot');orders.set(r.orderId,r)}
 else throw Error('unsupported row type');
 }
 for(const r of orders.values()){const g=groups.get(r.campaign);g.orders++;g.gross+=r.paid;g.refunds+=r.refunded}
 return [...groups.values()].map(g=>({...g,net:g.gross-g.refunds,cpa:g.orders?g.spend/g.orders:null,roas:g.spend?(g.gross-g.refunds)/g.spend*100:null,conversion:g.visits?g.orders/g.visits*100:null}));
}
module.exports={summarize};
