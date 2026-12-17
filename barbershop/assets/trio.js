let ctx, bus;
function stopAudio(){if(bus)bus.disconnect()}
async function sing(mode){
 ctx??=new AudioContext();
 await ctx.resume();stopAudio();bus=ctx.createGain();bus.connect(ctx.destination);
 let start=ctx.currentTime+.05;
 const tone=(m,t,d,v)=>{
 let o=ctx.createOscillator(),g=ctx.createGain();
 o.type='triangle';o.frequency.value=440*2**((m-69)/12);
 o.connect(g).connect(bus);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.04);g.gain.setValueAtTime(v,t+d-.06);g.gain.linearRampToValueAtTime(0,t+d);o.start(t);o.stop(t+d)
 };
 tone(65,start,.85,.1);
 [[46,58,62,65],[43,59,62,65],[48,55,60,64]].forEach((ch,i)=>ch.forEach((m,j)=>{
 if(mode==='trio'&&j===3||mode==='duet'&&j!==1&&j!==3)return;
 if(i===1&&j>=2)return;
 tone(m,start+1.5+i*2,i===0&&j>=2?4:2,[.13,.1,.14,.08][j])
 }))
}
