(function(root){
"use strict";
const bands={
 individual:[[600000,500,.01],[1000000,4500,.0165],[3000000,37500,.0125],[5000000,62500,.0175],[10000000,150000,.0225]],
 company:[[350000,1450,.017],[2250000,33750,.015],[5000000,75000,.0225],[10000000,187500,.0275]],
 absentee:[[350000,1450,.017],[2250000,33750,.015],[5000000,75000,.02],[10000000,175000,.025]]
};
const round=n=>Math.round((n+Number.EPSILON)*100)/100;
function calculate(type,value,relief=false){
 if(!["individual","company","foreign","absentee"].includes(type)||!Number.isFinite(value)||value<0)throw Error("Invalid inputs");
 const table=bands[type==="foreign"?"company":type], threshold=table[0][0];
 const band=[...table].reverse().find(b=>value>=b[0]);
 const baseRaw=band?band[1]+(value-band[0])*band[2]:0;
 const foreign=(type==="foreign"||type==="absentee")&&!(type==="foreign"&&relief);
 const surchargeRaw=foreign&&value>=350000?(value-349999)*.03:0;
 const qroSurcharge=foreign&&value>=350000?(value-350000)*.03:0;
 return {value:round(value),threshold,band,base:round(baseRaw),surcharge:round(surchargeRaw),total:round(baseRaw+surchargeRaw),qroEstimate:round(baseRaw+qroSurcharge),qroSurcharge:round(qroSurcharge),floor5:Math.floor((baseRaw+surchargeRaw+1e-8)*20)/20};
}
function taxableValue(current,previous1,previous2){
 if(![current,previous1,previous2].every(v=>Number.isFinite(v)&&v>=0))throw Error("Invalid valuation");
 return Math.min(current,(current+previous1+previous2)/3);
}
function taxableValueMissingHistory(current){
 if(!Number.isFinite(current)||current<0)throw Error("Invalid valuation");
 return round(Math.min(current,current*.91));
}
function sumProperties(rows){
 return round(rows.reduce((total,r)=>{
 const {value,share,exemption}=r;
 if(![value,share,exemption].every(Number.isFinite)||value<0||share<=0||share>100||exemption<0||exemption>value*share/100+1e-7)throw Error("Invalid property or exemption");
 return total+value*share/100-exemption;
 },0));
}
const api={calculate,taxableValue,taxableValueMissingHistory,sumProperties,bands};
if(typeof module!=="undefined")module.exports=api; else root.LandTax=api;
})(typeof window!=="undefined"?window:globalThis);
