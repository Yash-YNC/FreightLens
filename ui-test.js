const vm=require('node:vm'),assert=require('node:assert/strict')
const source=require('node:fs').readFileSync('simulator.html','utf8')
const inputs=[500000,270000,10000,4,40].map(valueAsNumber=>({valueAsNumber}))
const form={querySelectorAll:()=>inputs}, section={}, list={replaceChildren(){this.items=[]},append(b){this.items.push(b)}}
const document={querySelector:s=>({form,section,'#options':list})[s],createElement:()=>({})}
vm.runInNewContext(source.split('<script>')[1].split('</script>')[0],{quote:require('./model'),document,setTimeout})
assert.match(section.innerHTML,/38.00%/)
inputs[3].valueAsNumber=3
form.oninput()
assert.match(section.innerHTML,/40.00%/)
console.log('Baseline passed')
assert.equal(list.items.length,5)
list.items[0].onclick()
assert.match(section.innerHTML,/46.00%/)
inputs[3].valueAsNumber=3650
form.oninput()
assert.match(list.items[4].textContent,/^3650/)
inputs[3].valueAsNumber=-1
form.oninput()
assert.equal(list.items.length,0)
console.log('Scenario checks passed')
