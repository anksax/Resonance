// Log-frequency peak bands and adaptive dB display range. Does not change audio.
(function(root){
 function bandPeaks(db,sampleRate,fftSize,count=48){const nyquist=sampleRate/2,maxFreq=Math.min(20000,nyquist),minFreq=20,result=[];for(let i=0;i<count;i++){const f0=minFreq*Math.pow(maxFreq/minFreq,i/count),f1=minFreq*Math.pow(maxFreq/minFreq,(i+1)/count);let lo=Math.max(1,Math.ceil(f0*fftSize/sampleRate)),hi=Math.min(db.length-1,Math.floor(f1*fftSize/sampleRate));if(hi<lo)lo=hi=Math.min(db.length-1,Math.max(1,Math.round(Math.sqrt(f0*f1)*fftSize/sampleRate)));let peak=-Infinity;for(let j=lo;j<=hi;j++)if(Number.isFinite(db[j]))peak=Math.max(peak,db[j]);result.push(peak);}return result;}
 function rangeFor(peaks,previous,auto=true){if(!auto)return {top:0,bottom:-100};let max=-Infinity;for(const p of peaks)if(Number.isFinite(p))max=Math.max(max,p);const target=max>-100?Math.min(0,Math.max(-65,max+6)):-65;const top=previous==null?target:target>previous?target:Math.max(target,previous-.18);return {top,bottom:Math.max(-140,top-72)};}
 function heightFor(db,range){return !Number.isFinite(db)?0:Math.min(1,Math.max(0,(db-range.bottom)/(range.top-range.bottom)));}
 const api={bandPeaks,rangeFor,heightFor};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.spectrumMath=api;
})(typeof window!=='undefined'?window:globalThis);
