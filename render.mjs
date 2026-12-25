// node render.mjs still cini,ebru [0.5,2.5,4.5]  -> out/<style>.jpg (strip)
// node render.mjs video cini,ebru               -> out/<style>.mp4   (SIZE=720x1280 FPS=30)
import http from'http';import fs from'fs';import path from'path';import{execFileSync,spawn}from'child_process';import puppeteer from'puppeteer-core';
const[is,ad,zaman]=process.argv.slice(2),K=path.resolve('.'),tip={'.html':'text/html','.js':'text/javascript'},[w,h]=(process.env.SIZE||'720x1280').split('x'),FPS=+process.env.FPS||30;
if(!['still','video'].includes(is)||!ad){console.log('usage: node render.mjs still|video <style,style> [times]');process.exit(1)}
const sv=http.createServer((q,r)=>{const f=path.join(K,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(K+path.sep)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':tip[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1');await new Promise(r=>sv.on('listening',r));
const br=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox',...(process.env.VK_ICD_FILENAMES?['--use-angle=vulkan','--enable-features=Vulkan']:['--use-angle=swiftshader','--enable-unsafe-swiftshader']),'--ignore-gpu-blocklist'],protocolTimeout:600000});let hata=0;fs.mkdirSync('out',{recursive:true});
for(const s of ad.split(',')){const p=await br.newPage(),t0=Date.now();let n=0;
p.on('console',m=>{if(['error','warn'].includes(m.type())&&!/favicon|404|GPU stall|CLAMP|X4122/.test(m.text())){if(m.type()=='error')hata=1;console.log(s,m.type(),m.text().slice(0,700))}});p.on('pageerror',e=>{hata=1;console.log(s,e.message)});
await p.goto(`http://127.0.0.1:${sv.address().port}/scene.html?s=${s}&w=${w}&h=${h}`);await p.waitForFunction('window.ready||window.hata',{timeout:180000});
if(await p.evaluate('window.hata')){hata=1;await p.close();continue}
const sure=await p.evaluate('sure'),al=async t=>Buffer.from((await p.evaluate(`seek(${t})`)).split(',')[1],'base64');
if(is=='still'){const L=(zaman||'0.5,2.5,4.5').split(',');for(const[i,t]of L.entries()){fs.writeFileSync(`out/_${s}${i}.jpg`,await al(+t));n++}execFileSync('ffmpeg',['-loglevel','error','-y','-i',`out/_${s}%d.jpg`,'-vf',`tile=${L.length}x1`,'-frames:v','1','-update','1',`out/${s}.jpg`]);for(const i of L.keys())fs.unlinkSync(`out/_${s}${i}.jpg`)}
else{const f=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','20','-preset','slow','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',`out/${s}.mp4`],{stdio:['pipe','inherit','inherit']}),son=new Promise(r=>f.on('close',r));for(let i=0;i<Math.round(sure*FPS);i++){if(!f.stdin.write(await al(i/FPS)))await new Promise(r=>f.stdin.once('drain',r));n++}f.stdin.end();if(await son)hata=1}
console.log(s,n+' frames',((Date.now()-t0)/1000/n).toFixed(2)+' s/frame');await p.close()}
await br.close();sv.close();process.exit(hata);
