// Railway mounts a new volume as root. Prepare only the private subdirectory,
// then drop privileges before opening the network listener.
const fs=require('node:fs')
const path=require('node:path')
const mount=process.env.RAILWAY_VOLUME_MOUNT_PATH
if (process.getuid?.()===0){
 const dir=mount?path.join(mount,'hacubus'):path.join(__dirname,'.progress')
 if(!mount||mount==='/data'){
  fs.mkdirSync(dir,{recursive:true,mode:0o700})
  if(!fs.lstatSync(dir).isDirectory())throw Error('Invalid storage directory')
  fs.chownSync(dir,1000,1000)
  fs.chmodSync(dir,0o700)
 }
 process.setgroups([])
 process.setgid(1000)
 process.setuid(1000)
}
require('./server.cjs').start()
