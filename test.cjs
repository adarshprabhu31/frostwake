const el={getContext:()=>new Proxy({createLinearGradient:()=>({addColorStop(){}}),createImageData:()=>({data:new Uint8Array(3240000)})},{get:(o,k)=>o[k]||(()=>{})})},document={querySelector:()=>el,querySelectorAll:()=>[],createElement:()=>el},innerWidth=390,innerHeight=844,devicePixelRatio=1,requestAnimationFrame=()=>{},localStorage={}
eval(require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
launch();frame(10);pause();pause()
for(let n=0;n<7000&&mode==='fly';n++){
let [q,h]=goal(gate);keys.clear()
if(Math.abs(q-x-v/7)>1)keys.add(q>x?'ArrowRight':'ArrowLeft')
if(Math.abs(h-y-u/7)>1)keys.add(h>y?'ArrowUp':'ArrowDown')
step(1/60);if(n%300===0)frame(10)}
console.log(mode,hits,best);if(hits!==7)throw Error()
launch();for(let n=0;n<6500;n++)if(mode==='fly')step(1/60)
if(mode!=='result'||time>0)throw Error()
console.log('timeout OK')
`)

