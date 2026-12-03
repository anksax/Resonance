// Convert ordered album slots into a queue without changing the albums themselves.
(function(root){
 function plan(albums, keys){
  const byKey=new Map(albums.map(a=>[a.key,a])); const ids=[], ranges=[];
  keys.forEach((key,slot)=>{const album=byKey.get(key);if(!album||!album.tracks.length)return;const start=ids.length;ids.push(...album.tracks.map(t=>t.id));ranges.push({slot,start,end:ids.length});});
  return {ids,ranges};
 }
 function slotAt(ranges,position){return ranges.find(r=>position>=r.start&&position<r.end)?.slot??null;}
 const api={plan,slotAt};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.deckCore=api;
})(typeof window==='undefined'?globalThis:window);
