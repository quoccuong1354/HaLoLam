// Optional. Produce a portable page without a build service or npm packages.
const fs=require('node:fs')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
const out=path.resolve(process.argv[2]||path.join(root,'dist','index.html'))
if(out===path.join(root,'index.html'))throw Error('Chọn đường dẫn khác với tệp index.html gốc.')
const buffer=f=>fs.readFileSync(path.resolve(root,f))
const read=f=>buffer(f).toString('utf8')
const formats={'.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.mp3':'audio/mpeg'}
const url=f=>'data:'+formats[path.extname(f)]+';base64,'+buffer(f).toString('base64')
const assets={}
for(const folder of ['audio','images']){
 const dir='assets/'+folder+'/'
 for(const f of fs.readdirSync(path.join(root,dir)).sort()){
  if(!formats[path.extname(f)])continue
  assets[dir+f]=url(dir+f)
 }
}
const credits=['assets/fonts/be-vietnam-pro-license.txt','assets/fonts/lora-license.txt','assets/fonts/han-license.txt','assets/lucide-license.txt'].map(read).join('\n\n')
let html=read('index.html')
 .replace(/<link\s+rel="stylesheet"\s+href="([^"]+)"\s*\/?>/g,(_,f)=>{
  const css=read(f).replace(/url\(["']?\.\/([^"'()]+)["']?\)/g,(_,font)=>'url('+url(path.join(path.dirname(f),font))+')')
  return '<style>\n'+css+'\n</style>'
 })
 .replace(/<script\s+defer\s+src="([^"]+)"\s*><\/script>/g,'')
 .replace(/<script\s+src="([^"]+)"\s+defer\s*><\/script>/g,'')
const js=Array.from(read('index.html').matchAll(/<script\s[^>]*src="(js\/[^"]+)"[^>]*>/g),m=>read(m[1])).map(code=>'<script>\n'+code.replace(/<\/script/gi,'<\\/script')+'\n</script>').join('\n')
if(!js.includes('function render(')||html.match(/<script\s[^>]*src=/))throw Error('Kiểm tra danh sách script trong index.html.')
html=html.replace('</body>',()=>'<script type="text/plain" id="licenses">\n'+credits+'\n</script>\n<script>globalThis.HaLoLamAssets='+JSON.stringify(assets)+'</script>\n'+js+'\n</body>')
html=html.replaceAll('assets/mark.svg',url('assets/mark.svg'))
fs.mkdirSync(path.dirname(out),{recursive:true})
fs.writeFileSync(out,html)
console.log(out,fs.statSync(out).size,'bytes')

