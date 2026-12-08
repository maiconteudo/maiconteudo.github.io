/* atos extras do Ep.10 (mad/offer/offerL) para Shorts de famílias que não os têm */
if(!ACTS.mad){
ACTS.mad={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,lean:5,htilt:-5,uL:-34,fL:-70,uR:34,fR:70,mouth:'grit',ba:30,by:4,lid:.42,eo:.95,blush:.05,lookX:0,lookY:0})};
ACTS.offer={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:92,fR:98,lean:3,mouth:'smile'})};
ACTS.offerL={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uL:-92,fL:-98,lean:3,mouth:'smile'})};}
