const crypto = require('node:crypto');
const norm = s => String(s || '').normalize('NFKC').trim().toLocaleLowerCase();
function artists(common) {
 const values = common.artists?.length ? common.artists : [common.artist || 'Unknown artist'];
 return [...new Set(values.flatMap(s => s.split(/\s*;\s*|\s+(?:feat\.?|ft\.?|featuring)\s+/i)).map(s=>s.trim()).filter(Boolean))];
}
function trackFromMetadata(file, metadata, stat) {
 const c=metadata.common||{}, f=metadata.format||{};
 return {id:crypto.createHash('sha256').update(file).digest('hex').slice(0,24),path:file,title:c.title||require('node:path').basename(file).replace(/\.[^.]+$/,''),artists:artists(c),albumArtist:c.albumartist||c.artist||'Unknown artist',album:c.album||'Unknown album',year:c.year||'',disc:c.disk?.no||1,track:c.track?.no||0,genre:c.genre||[],comment:(c.comment||[]).map(x=>typeof x==='string'?x:x.text||'').join(' '),fileName:require('node:path').basename(file),releaseType:c.releasetype?.join(', ')||'Unclassified',duration:f.duration||0,codec:f.codec||require('node:path').extname(file).slice(1).toUpperCase(),sampleRate:f.sampleRate||0,bits:f.bitsPerSample||0,bitrate:f.bitrate||0,channels:f.numberOfChannels||0,lossless:typeof f.lossless==='boolean'?f.lossless:null,mtime:stat.mtimeMs,size:stat.size};
}
function filterTracks(tracks,{query='',selected=[],mode='any',likedOnly=false,liked=[]}={}) {
 const terms=norm(query).split(/\s+/).filter(Boolean), wanted=selected.map(norm), likes=new Set(liked);if(!terms.length&&!wanted.length&&!likedOnly)return tracks;
 return tracks.filter(t=> (!likedOnly||likes.has(t.id)) && terms.every(q=>norm([t.title,t.album,...t.artists,t.albumArtist,...(t.genre||[])].join(' ')).includes(q)) && (!wanted.length || (mode==='all'?wanted.every(a=>t.artists.some(x=>norm(x)===a)):wanted.some(a=>t.artists.some(x=>norm(x)===a)))));
}
function albums(tracks) {
 const map=new Map();
 for(const t of tracks){const key=JSON.stringify([norm(t.albumArtist),norm(t.album),String(t.year)]);if(!map.has(key))map.set(key,{key,title:t.album,artist:t.albumArtist,year:t.year,type:t.releaseType,tracks:[]});map.get(key).tracks.push(t);}
 return [...map.values()].map(a=>({...a,tracks:a.tracks.sort((x,y)=>x.disc-y.disc||x.track-y.track||x.title.localeCompare(y.title))})).sort((a,b)=>(Number(b.year)||0)-(Number(a.year)||0)||a.title.localeCompare(b.title));
}
module.exports={norm,artists,trackFromMetadata,filterTracks,albums};
function audioBadges(t){if(!t)return [];const c=String(t.codec||'UNKNOWN').toUpperCase();const codec=/MPEG.*LAYER 3|MP3/.test(c)?'MP3':/FLAC/.test(c)?'FLAC':/ALAC/.test(c)?'ALAC':/PCM/.test(c)?'PCM':/AAC/.test(c)?'AAC':/OPUS/.test(c)?'OPUS':/VORBIS/.test(c)?'VORBIS':c;const lossless=typeof t.lossless==='boolean'?t.lossless:['FLAC','ALAC','PCM'].includes(codec)?true:['MP3','AAC','OPUS','VORBIS'].includes(codec)?false:null;const badges=[codec];if(lossless!==null)badges.push(lossless?'LOSSLESS':'LOSSY');if(lossless&&t.bits>16&&t.sampleRate>48000)badges.push('HI-RES');if(lossless&&t.bits===16&&t.sampleRate===44100)badges.push('CD-SPEC');if(lossless&&t.bits)badges.push(t.bits+' BIT');if(t.sampleRate)badges.push((t.sampleRate/1000)+' kHz');if(t.bitrate)badges.push(Math.round(t.bitrate/1000)+' kbps');if(t.channels)badges.push(t.channels===1?'MONO':t.channels===2?'STEREO':t.channels+' CHANNELS');return badges;}
module.exports.audioBadges=audioBadges;

// Guess from explicit tags/names only; do not claim audio identification.
function detectMix(t){const source=[t.title,t.fileName,t.comment,...(t.genre||[])].filter(Boolean).join(' ');const detected=/\b(mash[ -]?up|remix|bootleg|megami[xs]|edit)\b/i.test(source);const title=String(t.title||'').replace(/\.(mp3|flac|wav|m4a)$/i,'').replace(/\s*[\[(][^\])]*(?:mash[ -]?up|remix|bootleg|edit)[^\])]*[\])]/ig,'');const splitParts=value=>String(value||'').replace(/\.(mp3|flac|wav|m4a)$/i,'').replace(/\s*[\[(][^\])]*(?:mash[ -]?up|remix|bootleg|edit)[^\])]*[\])]/ig,'').split(/\s+(?:x|vs\.?|versus|×|\+)\s+/i).map(x=>x.trim()).filter(Boolean);let parts=splitParts(title);if(parts.length<2)parts=splitParts(t.fileName);const tagged=String(t.comment||'').match(/(?:samples|contains|sources)\s*:\s*([^\n]+)/i);const taggedParts=tagged?tagged[1].split(/\s*[|;]\s*/).map(x=>x.trim()).filter(Boolean):[];const inferred=taggedParts.length>1?taggedParts.slice(0,8):parts.length>1&&parts.length<=8?parts:[];return {detected:detected||inferred.length>1,parts:inferred,reason:detected?'Explicit tag or name':inferred.length?'Title separator':'No explicit mix marker'};}
module.exports.detectMix=detectMix;
