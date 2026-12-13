const fs=require('node:fs'),read=p=>fs.readFileSync(p,'utf8')
const sim=read('simulator.html').replace('<script src=model.js></script>',()=>'<script>'+read('model.js')+'</script>')
const app='const sample='+JSON.stringify(read('sample.csv'))+', simulator='+JSON.stringify(sim).replaceAll('<','\\u003c')+';\n'+read('app.js')
fs.writeFileSync('index.html',read('dashboard.html').replace('/*MODEL*/',()=>read('portfolio.js')).replace('/*APP*/',()=>app))
