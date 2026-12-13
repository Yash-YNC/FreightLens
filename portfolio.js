const header='Project,Route,Revenue,Category,Commercial,Budget,Actual'
function parse(raw){
 const lines=raw.replace(/^\ufeff/,'').trimEnd().split(/\r?\n/)
 if(lines.shift()!==header||!lines.length||lines.length>3000) throw Error('Use the template header and 1–3,000 data rows.')
 const jobs=new Map()
 return lines.map((line,i)=>{
  const fail=reason=>{throw Error('Row '+(i+2)+' · '+reason)}
  const fields=[]
  for(let pos=0;pos<=line.length;){
   const match=/^(?:"((?:[^"]|"")*)"|([^",]*))(,|$)/.exec(line.slice(pos))
   if(!match) fail('Check quotes and commas.')
   fields.push((match[1]??match[2]).replaceAll('""','"').trim())
   if(!match[3]) break
   pos+=match[0].length
  }
  if(fields.length!==7) fail('Expected seven fields.')
  const [id,route,r,category,...costs]=fields
  if(![id,route,category].every(x=>/^[\p{L}\p{N}][\p{L}\p{N}\p{M} .,()/–_-]{0,55}$/u.test(x)))fail('Start each label with a letter or digit. Use simple names up to 56 characters.')
  if(![r,...costs].every(x=>/^\d{1,9}$/.test(x))||!+r)fail('Use positive revenue and nonnegative costs in whole rupees, up to 9 digits.')
  const key=id.toLowerCase()
  if(!jobs.has(key))jobs.set(key,{id,route,r:+r,seen:new Set()})
  const j=jobs.get(key)
  if(j.id!==id||j.route!==route||j.r!==+r)fail('Route, project spelling and revenue must agree within a project.')
  if(j.seen.has(category.toLowerCase()))fail('Duplicate project and category.')
  j.seen.add(category.toLowerCase())
  const [commercial,budget,actual]=costs.map(Number)
  return {id,route,revenue:+r,category,commercial,budget,actual}
 })
}
function csv(rows){
 return [header,...rows.map(x=>[x.id,x.route,x.revenue,x.category,x.commercial,x.budget,x.actual].map(v=>typeof v==='string'?'"'+v+'"':v).join(','))].join('\r\n')
}
function summary(rows,target=40){
 const groups=new Map()
 for(const row of rows){
  if(!groups.has(row.id))groups.set(row.id,[])
  groups.get(row.id).push(row)
 }
 const sum=(list,key)=>list.reduce((n,x)=>n+x[key],0)
 function metrics(list,revenue){
  const commercial=sum(list,'commercial'),budget=sum(list,'budget'),actual=sum(list,'actual')
  const profit=revenue-actual,variance=actual-budget
  const excess=list.reduce((n,x)=>n+Math.max(0,x.actual-x.budget),0)
  const short=Math.max(0,actual*100-revenue*(100-target))
  return {commercial,budget,actual,revenue,profit,variance,excess,savings:excess-variance,margin:profit*100/revenue,gap:short/100,raise:Math.ceil(short/(100-target))}
 }
 const jobs=Array.from(groups.values(),list=>({...metrics(list,list[0].revenue),id:list[0].id,route:list[0].route,list})).sort((a,b)=>a.margin-b.margin)
 return {...metrics(rows,sum(jobs,'revenue')),jobs}
}
if(typeof module!=='undefined')module.exports={parse,csv,summary}
