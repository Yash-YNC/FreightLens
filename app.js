const $=id=>document.getElementById(id)
const money=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2})
const pct=n=>n.toFixed(1)+'%'
const delta=n=>'<span class="'+(n>0?'bad':'good')+'">'+(n>0?'+':'')+money(n)+'</span>'
let rows=parse(sample),target=40,selected,totals,source='Fictional demo',ordered
function table(head,body,foot){
 const line=(cells,tag='td')=>'<tr>'+cells.map(x=>'<'+tag+'>'+x+'</'+tag+'>').join('')+'</tr>'
 return '<table><thead>'+line(head,'th')+'</thead><tbody>'+body.map(x=>line(x)).join('')+'</tbody>'+(foot?'<tfoot>'+line(foot)+'</tfoot>':'')+'</table>'
}
function comparison(print=false){
 return table(['Project','Route','Revenue','Budget','Actual','Gross profit','Margin','Overruns'],ordered.map(j=>[print?j.id:'<button data-job="'+j.id+'">'+j.id+'</button>',j.route,money(j.revenue),money(j.budget),money(j.actual),money(j.profit),'<b class="'+(j.gap?'bad':'good')+'">'+pct(j.margin)+'</b>',money(j.excess)]))
}
function breakdown(j){
 const cells=x=>[money(x.commercial),money(x.budget),money(x.actual),delta(x.actual-x.budget)]
 const worst=j.list.slice().sort((a,b)=>(b.actual-b.budget)-(a.actual-a.budget))[0]
 const excess=worst.actual-worst.budget
 const advice=excess>0?'Review <b>'+worst.category+'</b> first. It accounts for '+money(excess)+' of '+money(j.excess)+' in overruns. '+(j.gap?'Reversing that variance alone would '+(j.gap>excess?'leave a '+money(j.gap-excess)+' cost gap.':'restore the target margin.'):'Check the invoice against the approved scope.'):'No category exceeds budget.'
 return '<h2>'+j.id+' · '+j.route+'</h2><small>'+money(j.revenue)+' revenue &nbsp; / &nbsp; '+pct(j.margin)+' gross margin</small><div class="scroll">'+table(['Cost','Commercial','Budget','Actual','vs budget'],j.list.map(x=>[x.category,...cells(x)]),['Total',...cells(j)])+'</div><div class="note"><b>'+(j.gap?'To reach '+target+'%':'Target met')+'</b> '+(j.gap?' · Cut costs by '+money(j.gap)+' or increase the quote by '+money(j.raise)+' at unchanged cost.':' · '+money(j.profit)+' gross profit.')+'<br>'+advice+'</div>'
}
function pick(id){
 selected=id
 const j=totals.jobs.find(x=>x.id===id)
 $('detail').innerHTML=breakdown(j)
 const slider=$('recovery')
 slider.disabled=!j.excess
 slider.value=j.excess?50:0
 slider.oninput=()=>{
  const saved=Math.round(j.excess*Number(slider.value)/100)
  const remaining=Math.max(0,j.gap-saved)
  $('chosen').textContent=j.id+' · What if you recover '+slider.value+'% of overruns?'
  $('impact').innerHTML=j.excess?'<b>'+money(saved)+' saved → '+pct((j.profit+saved)*100/j.revenue)+' margin</b> · '+(remaining?money(remaining)+' still needed':'Target met')+'<br>Portfolio margin would be '+pct((totals.profit+saved)*100/totals.revenue)+'. Actuals stay unchanged.':'No overruns to recover. Review pricing if below target.'
 }
 slider.oninput()
 document.querySelectorAll('.rank').forEach(b=>{b.classList.toggle('selected',b.dataset.job===id);b.setAttribute('aria-pressed',String(b.dataset.job===id))})
}
function render(){
 const s=totals=summary(rows,target)
 ordered=s.jobs.slice()
 const key=$('sort').value
 if(key!=='margin')ordered.sort((a,b)=>b[key]-a[key])
 $('source').textContent=source+'   /   '+s.jobs.length+' projects   /   INR · Session only'
 const card=(title,value,sub,cls='')=>'<article>'+title+'<b class="'+cls+'">'+value+'</b><small>'+sub+'</small></article>'
 $('kpis').innerHTML=card('Total revenue',money(s.revenue),s.jobs.length+' distinct projects')+card('Gross profit',money(s.profit),money(s.actual)+' actual cost')+card('Weighted margin',pct(s.margin),s.jobs.filter(j=>j.gap).length+' below '+target+'% target',s.gap?'bad':'good')+card('Potential leakage',money(s.excess),'Before category savings',s.excess?'bad':'good')
 const max=Math.max(target,...s.jobs.map(j=>j.margin),50)
 $('legend').textContent='Select a row to inspect costs. Dashed line = '+target+'% target. Losses show zero bar length.'
 $('bars').innerHTML=s.jobs.map(j=>'<button class="rank" data-job="'+j.id+'"><span>'+j.id+'<small>'+j.route+'</small></span><span class="track"><i class="'+(j.gap?'warn':'')+'" style="width:'+Math.max(0,j.margin)*100/max+'%"></i><em style="left:'+target*100/max+'%"></em></span><span class="'+(j.gap?'bad':'good')+'">'+pct(j.margin)+'</span></button>').join('')
 $('compare').innerHTML=comparison()
 $('bridge').innerHTML='<b>Cost reconciliation</b> · '+money(s.commercial)+' commercial estimate → '+money(s.budget)+' budget → '+money(s.actual)+' actual.<br>'+money(s.excess)+' overruns less '+money(s.savings)+' savings = '+money(Math.abs(s.variance))+(s.variance>0?' over budget.':s.variance<0?' under budget.':' net variance.')+' Validate scope changes before claiming savings.'
 pick(selected||s.jobs[0].id)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-job]')
 if(b){pick(b.dataset.job);if(!b.classList.contains('rank')||innerWidth<=900)$('detail').scrollIntoView({block:'center'})}
})
$('goal').onchange=()=>{target=parseInt($('goal').value);render()}
$('sort').onchange=render
$('load').onclick=()=>$('file').click()
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 try{
  if(f.size>2000000)throw Error('File exceeds 2 MB.')
  const next=parse(await f.text())
  rows=next;source='Imported CSV';selected=null;$('msg').textContent='';render()
 }catch(err){$('msg').textContent=err.message+' Current data retained.'}
 e.target.value=''
}
$('reset').onclick=()=>{rows=parse(sample);source='Fictional demo';selected=null;target=40;$('goal').value='40%';$('sort').value='margin';$('msg').textContent='';render()}
function download(name,content,type){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
$('save').onclick=()=>download('FreightLens.csv','\ufeff'+csv(rows),'text/csv;charset=utf-8')
$('template').onclick=()=>download('Template.csv','\ufeff'+sample,'text/csv;charset=utf-8')
$('report').onclick=()=>{
 const html='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FreightLens review</title><style>'+document.querySelector('style').textContent+'</style><main><h1>FreightLens · Management review</h1><p>'+source+' · '+new Date().toLocaleDateString('en-IN')+' · Target '+target+'%</p><div class="cards">'+$('kpis').innerHTML+'</div><article><h2>Project comparison</h2><div class="scroll">'+comparison(true)+'</div><div class="note">'+$('bridge').innerHTML+'</div></article>'+ordered.map(j=>'<article>'+breakdown(j)+'</article>').join('')+'<p>Margin = gross profit / revenue. Potential leakage sums category overruns before savings. Recovery figures assume unchanged scope and are alternatives. Reports exclude costs absent from the data.</p></main>'
 download('FreightLens-review.html',html,'text/html;charset=utf-8')
}
$('sim').onclick=()=>{document.querySelector('iframe').srcdoc=simulator;$('modal').showModal()}
$('closeSim').onclick=()=>$('modal').close()
render()
