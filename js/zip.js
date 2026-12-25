
// Build an uncompressed ZIP in the browser. Project files only, no learner data.
function archive(files){
 const bytes=t=>new TextEncoder().encode(t)
 const header=(...fields)=>new Uint8Array(fields.flatMap(([n,size])=>Array.from({length:size},(_,i)=>(n>>>(8*i))&255)))
 const parts=[],central=[]
 let offset=0,centralSize=0
 const d=new Date(),day=(d.getFullYear()-1980)*512+(d.getMonth()+1)*32+d.getDate()
 for(const [path,text] of Object.entries(files)){
 const name=bytes(path),data=bytes(text)
 let crc=-1
 for(const b of data){crc^=b;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 const fields=[[20,2],[2048,2],[0,2],[0,2],[day,2],[~crc,4],[data.length,4],[data.length,4],[name.length,2],[0,2]]
 const local=header([0x04034b50,4],...fields)
 const c=header([0x02014b50,4],[20,2],...fields,[0,2],[0,2],[0,2],[0,4],[offset,4])
 parts.push(local,name,data);central.push(c,name)
 offset+=local.length+name.length+data.length;centralSize+=c.length+name.length
 }
 const count=Object.keys(files).length
 return new Blob([...parts,...central,header([0x06054b50,4],[0,4],[count,2],[count,2],[centralSize,4],[offset,4],[0,2])],{type:'application/zip'})
}
function download(blob,name){
 const url=URL.createObjectURL(blob),a=document.createElement('a')
 a.download=name;a.href=url;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function projectFiles(src){
 const files={'.nojekyll':'','README.md':'# HaLoLam\n\nĐưa toàn bộ tệp đã giải nén vào thư mục gốc của kho GitHub. Trong Settings → Pages, chọn Deploy from a branch, main và /(root). Không cần npm hay khóa API.\n\nĐây là bản dựng lại từ nội dung còn trong cuộc trò chuyện. Ảnh SVG được vẽ trong mã. Tính năng đọc tiếng Anh dùng giọng đọc trình duyệt nếu có. Tiếng Trung chỉ dùng chữ. Cần HTTPS hoặc localhost để thu âm. Bản thu tạm được giải phóng khi rời phần nói. Tiến độ nằm ở trình duyệt. Chọn Hồ sơ để xuất hoặc nhập dữ liệu. Không đăng tệp dữ liệu cá nhân lên GitHub.\n'}
 const html=src.replace(/<style id="theme">([\s\S]*?)<\/style>/,(_,v)=>{files['assets/theme.css']=v;return '<link rel="stylesheet" href="assets/theme.css">'}).replace(/<script id="([a-z]+)">([\s\S]*?)<\/script>/g,(_,k,v)=>{files['js/'+k+'.js']=v;return '<script src="js/'+k+'.js"><\/script>'})
 files['index.html']=html
 return files
}

