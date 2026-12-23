// Exercises the collection in a minimal local runner without making API calls.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const load = name => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'));
const collection = load('GeoVerio.postman_collection.json');
const env = load('GeoVerio.postman_environment.json');
assert.equal(env.values.length, 1);
assert.equal(env.values[0].value, '');
assert.equal(collection.auth.bearer[0].value, '{{GEOVERIO_API_KEY}}');
assert.equal(collection.item.length, 6);

function execute(event, pm) {
  vm.runInNewContext(event.script.exec.join('\n'), {pm}, {timeout: 500});
}
for (const value of ['', '   ', ' local-fixture ']) {
  let skipped = false;
  let key;
  execute(collection.event[0], {
    environment: {get: k => k === env.values[0].key ? value : undefined},
    variables: {set: (k,v) => {assert.equal(k, env.values[0].key); key = v;}},
    execution: {skipRequest: () => skipped = true},
  });
  assert.equal(skipped, !value.trim());
  assert.equal(key, value.trim() || undefined);
}
const ip = {ip:'8.8.8.8',version:4,network:{}};
const valid = [
  ip, {ip:'2001:db8::1', version:6},
  {count:2,results:[ip,{ip:'1.1.1.1',version:4}]},
  {count:1,suggestions:[{label:'Example'}]},
  {rate:{status:'resolved',total_rate:0}},
  {gross:2000,net_pay:1600,taxes:[{amount:400}]}
];
const invalid = [{...ip,ip:'0.0.0.0'}, {...ip,version:5},
  {count:2,results:[ip,{ip:'1.1.1.1',error:'unknown'}]},
  {count:2,suggestions:[]}, {rate:{status:'resolved',total_rate:null}},
  {gross:2000,net_pay:1600,taxes:[{}]}];
const allowed = ['ip','ip','ip','autocomplete','tax','payroll'];
for(const [i,item] of collection.item.entries()){
  assert.equal(item.protocolProfileBehavior.followRedirects,false);
  const url = new URL(item.request.url);
  assert.equal(url.origin, 'https://'+allowed[i]+'.geoverio.com');
  assert.equal(item.request.method, i === 2 ? 'POST' : 'GET');
  function run(json, status=200){
    let n=0;
    execute(item.event[0],{
      request:item.request, test:(_name,fn)=>{ n++; fn(); },
      response:{json:()=>json,to:{have:{status:v=>assert.equal(v,status)}}}
    });
    assert.equal(n,2);
  }
  run(valid[i]);
  assert.throws(()=>run(invalid[i]));
  assert.throws(()=>run(valid[i],429));
  console.log('PASS',item.name);
}
