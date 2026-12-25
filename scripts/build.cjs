const fs=require('fs'),path=require('path'),crypto=require('crypto');
(async()=>{
 const root=path.resolve(__dirname,'..');process.chdir(root);
 fs.mkdirSync('vendor',{recursive:true});
 if(!process.argv.includes('--use-vendor')){
 fs.writeFileSync('vendor/supabase.js',fs.readFileSync('node_modules/@supabase/supabase-js/dist/umd/supabase.js','utf8')+'\nwindow.forgeSupabase=window.supabase;\n');
 fs.copyFileSync('node_modules/chart.js/dist/chart.umd.js','vendor/chart.umd.js');
 }
 const files=['index.html','manifest.webmanifest'];
 function list(dir){for(const f of fs.readdirSync(dir,{withFileTypes:true})){const p=dir+'/'+f.name;if(f.isDirectory())list(p);else files.push(p);}}
 for(const d of ['css','js','vendor','assets'])list(d);
 files.sort();
 const hash=crypto.createHash('sha256');
 for(const f of files)hash.update(f).update(fs.readFileSync(f));
 const revision=hash.digest('hex').slice(0,16);
 fs.writeFileSync('sw.js',`const CACHE='forge-shell-${revision}';\nconst ASSETS=${JSON.stringify(files.map(f=>'./'+f))};\nself.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(path=>new Request(new URL(path,self.location.href),{cache:'reload'})))).then(()=>self.skipWaiting())));\nself.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('forge-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));\nself.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;const known=ASSETS.some(p=>new URL(p,self.location.href).pathname===new URL(e.request.url).pathname);if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-store'}).then(response=>{if(response.ok){const copy=response.clone();e.waitUntil(caches.open(CACHE).then(cache=>cache.put('./index.html',copy)));}return response;}).catch(()=>caches.match('./index.html')));return;}if(known)e.respondWith(fetch(e.request,{cache:'no-store'}).then(response=>{if(response.ok){const copy=response.clone();e.waitUntil(caches.open(CACHE).then(cache=>cache.put(e.request,copy)));}return response;}).catch(()=>caches.match(e.request)));});\n`);
 fs.mkdirSync('dist',{recursive:true});
 for(const file of [...files,'sw.js']){fs.mkdirSync(path.dirname('dist/'+file),{recursive:true});fs.copyFileSync(file,'dist/'+file);}
 console.log('Built offline shell '+revision+' ('+files.length+' assets).');
})();
