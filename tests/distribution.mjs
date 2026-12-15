import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=p=>readFileSync(p,'utf8')
const json=p=>JSON.parse(read(p))
const server={grokdisk:{type:'http',url:'https://grokdisk.com/mcp'}}
assert.deepEqual(json('mcp.json').mcpServers,server)
assert.deepEqual(json('vscode/mcp.json').servers,server)
assert.deepEqual(json('plugins/grokdisk/.mcp.json').mcpServers,server)
for(const [client,market] of [['codex','.agents/plugins'],['claude','.claude-plugin']]){
 const m=json(market+'/marketplace.json')
 assert.equal(m.name,'joepro')
 const entry=m.plugins.find(x=>x.name==='grokdisk')
 const folder=entry.source.path||entry.source
 assert.equal(folder,'./plugins/grokdisk')
 assert.equal(json(folder+'/.'+client+'-plugin/plugin.json').name,entry.name)
}
const html=read('connect.html')
const url=new URL(html.match(/id="vscode" hidden href="([^"]+)"/)[1])
assert.equal(url.origin,'https://vscode.dev')
const uri=url.searchParams.get('url')
assert(uri.startsWith('vscode:mcp/install?'))
assert.deepEqual(JSON.parse(decodeURIComponent(uri.split('?')[1])),{name:'grokdisk',...server.grokdisk})
const nodes=Object.fromEntries(Array.from(html.matchAll(/id="(\w+)"/g),m=>[m[1],{selectedIndex:0}]))
runInNewContext(html.split('<script>')[1].split('</script>')[0],{crypto,document:{getElementById:id=>nodes[id],querySelectorAll:()=>[]}})
for(let i=0;i<4;i++){
 nodes.client.selectedIndex=i;nodes.client.onchange()
 assert(nodes.setup.textContent.includes(server.grokdisk.url))
}
const value=nodes.save.textContent.match(/ = ([A-F0-9]{8})/)[1]
assert(!nodes.recall.textContent.includes(value))
assert(nodes.recall.textContent.includes(nodes.save.textContent.match(/GrokDisk check \w+/)[0]))
nodes.answer.value='';nodes.check.onclick();assert(nodes.result.textContent.startsWith('No match'))
nodes.answer.value=value;nodes.check.onclick();assert(nodes.result.textContent.startsWith('Values match'))
nodes.reset.onclick();assert.equal(nodes.answer.value,'');assert.equal(nodes.result.textContent,'')
console.log('Client configurations, link decoding and local handoff checks passed.')
