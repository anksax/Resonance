// All filesystem enumeration and tag parsing happens off the Electron main thread.
const {parentPort,workerData}=require('node:worker_threads');
const fs=require('node:fs/promises'),path=require('node:path');
const {trackFromMetadata}=require('./core.cjs');
(async()=>{
 const {parseFile}=await import('music-metadata');
 const prior=new Map(workerData.tracks.map(t=>[t.path,t])),files=new Set(),errors=[];let last=0,done=0;
 const progress=(phase,file='',force=false)=>{if(force||Date.now()-last>150){last=Date.now();parentPort.postMessage({type:'progress',phase,done,total:files.size,file:path.basename(file)});}};
 async function walk(dir){progress('Finding files',dir);let entries;try{entries=await fs.readdir(dir,{withFileTypes:true});}catch(e){errors.push({file:dir,error:e.message});return;}for(const e of entries){const p=path.join(dir,e.name);if(e.isDirectory())await walk(p);else if(e.isFile()&&/\.(flac|mp3|wav|m4a|ogg|opus)$/i.test(e.name))files.add(p);}}
 progress('Finding files','',true);
 for(const dir of workerData.folders)await walk(dir);
 for(const file of workerData.files||[])files.add(file);
 const addedIds=[];
 for(const file of files){try{const stat=await fs.stat(file),old=prior.get(file);if(!old||old.mtime!==stat.mtimeMs||old.size!==stat.size||old.metadataVersion!==2){
 // Do not walk entire MP3 streams to compute duration or load embedded pictures during indexing.
 const metadata=await parseFile(file,{duration:false,skipCovers:true});const t=trackFromMetadata(file,metadata,stat);t.metadataVersion=2;t.coverMime='lazy';prior.set(file,t);
 }addedIds.push(prior.get(file).id);}catch(e){errors.push({file,error:e.message});}done++;progress('Reading tags',file);}
 progress('Saving library','',true);const tracks=[...prior.values()];const temp=workerData.indexPath+'.tmp';await fs.writeFile(temp,JSON.stringify(tracks));await fs.rename(temp,workerData.indexPath);
 parentPort.postMessage({type:'done',tracks,errors,addedIds});
})().catch(e=>parentPort.postMessage({type:'error',error:e.stack||e.message}));
