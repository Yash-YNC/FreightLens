function quote(revenue,base,delay,daily,target){
  if (![revenue,base,delay,daily,target].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1e8)||!revenue||target>=100||delay>3650) throw Error('Check inputs')
  const cost=base+delay*daily, profit=revenue-cost
  const headroom=revenue*(100-target)-base*100
  return {profit,margin:profit*100/revenue,price:Math.ceil(cost*100/(100-target)),
    days:headroom<0?-1:daily?Math.floor(headroom/(100*daily)):Infinity,
    gap:Math.max(0,(cost*100-revenue*(100-target))/100)}
}
if(typeof module!='undefined') module.exports=quote
