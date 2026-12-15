// node checks.cjs
const fs = require('node:fs'), assert = require('node:assert/strict'), vm = require('node:vm')
const ctx = vm.createContext({})
const read = path => fs.readFileSync(path,'utf8')
const html = read('index.html')
const entries = [...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])
assert.equal(entries.length,8)
for (const path of entries) {
  assert(path.startsWith('lessons/v4/'))
  const script = new vm.Script(read(path), {filename:path})
  if (!path.endsWith('reader.js')) script.runInContext(ctx)
}
const {outline,lessons,refs,labs,challenge,projectIds,projects} = vm.runInContext('({outline,lessons,refs,labs,challenge,projectIds,projects})',ctx)
assert.equal(outline.length,30)
assert.equal(challenge.length,30)
assert.equal(new Set(outline.flat()).size,150)
assert.equal(lessons.length,150)
assert.equal(new Set(lessons.map(x=>x[0])).size,150)
for (let [body,map,q,a,k] of lessons) {
 assert(body && map.split('>').length>=3 && q && a && refs[k]?.[1].startsWith('https://'),q)
}
assert.equal(labs.length,30)
for(let [d,lab] of labs.entries()){
 assert.equal(outline[d].length,5)
 assert(projects[projectIds[d]] && challenge[d])
 for (const x of [0,1,2,3,5,10,100]) assert(JSON.stringify(lab(x)))
}
assert.equal(labs[1](3).stop,'完成')
assert.equal(labs[9](3).A,2)
assert.equal(labs[11](14).length,1)
assert.equal(labs[21](9).总体,0.17)
console.log('PASS: 150 lessons, 30 challenges, 210 lab executions and 4 boundary checks')
