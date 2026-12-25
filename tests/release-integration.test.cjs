const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('the published HTML uses the real cloud client and profile gate',()=>{
 const html=read('index.html'),css=read('css/forge.css');
 for(const id of ['accountGate','authForm','authEmail','authPassword','authSubmit','guestButton','accountButton','accountModal','syncButton','logoutButton','friendInviteGate'])
   assert.equal([...html.matchAll(new RegExp('id="'+id+'"','g'))].length,1,id);
 assert.match(html,/<div id="accountGate" class="account-gate">/);
 assert.doesNotMatch(css,/[^{}]*#accountGate[^{}]*\{[^}]*display\s*:\s*none/);
 assert.match(html,/<script src="vendor\/supabase.js"><\/script>/);
 assert.doesNotMatch(html,/js\/demo\.js|demoModal|Lokale Demo/);
 const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 for(const file of scripts)assert.ok(fs.existsSync(path.join(__dirname,'..',file)),file);
 assert.ok(scripts.indexOf('js/journey.js')<scripts.indexOf('js/app.js'));
});
test('production uses the original session, guest and account storage keys',()=>{
 const cloud=read('js/cloud.js'),storage=read('js/storage.js'),manifest=JSON.parse(read('manifest.webmanifest'));
 assert.match(cloud,/storageKey:'forgeAuth'/);
 assert.match(storage,/forgeData:account:/);
 assert.match(storage,/'forgeData'|`forgeData`/);
 assert.equal(manifest.id,'./');assert.equal(manifest.scope,'./');
 assert.doesNotMatch(read('js/config.js'),/demo:true/);
 assert.doesNotMatch(cloud,/ForgeDemo|FORGE_CONFIG.demo/);
 assert.match(read('js/journey.js'),/forgeIntro2:seen:/);
});
test('production CSP permits the configured Supabase API without opening arbitrary external connections',()=>{
 const html=read('index.html'),config=read('js/config.js');
 const url=config.match(/supabaseUrl:\s*'([^']+)'/)[1];
 const csp=html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i)[1];
 const directives=Object.fromEntries(csp.split(';').map(d=>d.trim().split(/\s+/)).map(([name,...sources])=>[name,sources]));
 assert.deepEqual(directives['connect-src'],["'self'",new URL(url).origin]);
 assert.equal(new URL(url).protocol,'https:');
 assert.deepEqual(directives['object-src'],["'none'"]);
 assert.deepEqual(directives['form-action'],["'none'"]);
 assert.deepEqual(directives['default-src'],["'self'"]);
});
