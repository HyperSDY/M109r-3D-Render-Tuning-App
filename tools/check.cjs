const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const root = path.join(__dirname,'..','dist')
const read = file => fs.readFileSync(path.join(root,file),'utf8')
const html = read('index.html')
const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1])
assert.equal(scripts.length,2)
assert.equal(require(path.join(root,scripts[0])).REVISION,'160')
const js = read(scripts[1])
new vm.Script(js)
const begin = js.indexOf('const wheels10=')
const end = js.indexOf('const white29=',begin)
assert(begin>=0 && end>begin)
const wheels = vm.runInNewContext(js.slice(begin,end)+'\nwheels10')
const diameters = [639.2,667.2,649.2,655.2,689.4,713.4]
assert.equal(wheels.length,diameters.length)
const buttons = html.split('id="wheels">')[1].split('</div>')[0].split('<button>').slice(1)
assert.equal(buttons.length,wheels.length)
for (const [i,w] of wheels.entries()){
  assert(Math.abs(w.radius*2-diameters[i])<.001)
  assert.equal(w.rake,i===5?3:0)
  assert.equal(w.avon,i===1)
  assert(buttons[i].includes(w.size))
}
const assets = ['station.webp','desert.webp','cpu1.jpg','cpu2.jpg','intruder-360.jpg','jade-sumi.webp']
for (const suffix of ['','-m']){
  for(const name of ['asphalt','concrete','wallA','wallB','wallC','wallD']) assets.push(name+suffix+'.webp')
  for(let i=0;i<3;i++) assets.push('light'+i+suffix+'.jpg')
}
for(const prefix of ['','candy-','jade-']){
  for(const name of ['kabuto','koi','nami','ryu','tsubaki']) assets.push(prefix+name+'.webp')
}
for(const name of assets){
  const buf=fs.readFileSync(path.join(root,name))
  assert(buf.length>100 && (name.endsWith('.jpg')?buf.readUInt16BE()===0xffd8:buf.toString('ascii',8,12)==='WEBP'),name)
}
for (const [i,id] of ['black30','irezumi30','candy31','jade32','boss33','gold35'].entries()){
  assert(html.includes('id="'+id+'"'))
  assert(js.includes("$('"+id+"').onclick=()=>finish30("+[false,true,2,3,4,5][i]+")"))
}
const pressed = id => html.split('id="'+id+'"')[1].split('>')[0].includes('aria-pressed="true"')
assert(js.includes('let active30=5') && pressed('gold35') && !pressed('black30'))
const bikes = html.split('id="bikes35">')[1].split('</div>')[0].split('<button ').slice(1)
assert.equal(bikes.length,2)
assert(bikes[0].startsWith('aria-pressed="true">Motocicleta reală') && bikes[1].startsWith('aria-pressed="false">Proiect'))
assert(js.includes('bikes35[0]=build35(true)'))
console.log('OK', scripts, assets.length,'assets, 6 wheels, 6 paint selectors, 2 bikes')
