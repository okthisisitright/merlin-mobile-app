import { performance } from 'node:perf_hooks';
import { writeFileSync } from 'node:fs';
import { dockOutline, prepareDockGeometry, tabCenter } from '../src/components/navigation/dockMotion.ts';
const width=358,geometry=prepareDockGeometry(width),iterations=10000;
function run(prepared){const start=performance.now();for(let i=0;i<iterations;i++){const center=tabCenter((i%241)/80,width,4);dockOutline(width,center,prepared?geometry:undefined);}return (performance.now()-start)/iterations;}
run(true);run(false);
const uncached=[],cached=[];for(let i=0;i<5;i++){uncached.push(run(false));cached.push(run(true));}
const median=values=>[...values].sort((a,b)=>a-b)[2];
const result={scope:'Desktop Node CPU microbenchmark only; not native UI/JS frame timing, FPS, or touch latency',iterationsPerBatch:iterations,batches:5,uncachedMsPerFrame:median(uncached),preparedMsPerFrame:median(cached),samples:{uncached,cached}};
result.cpuReductionPercent=100*(1-result.preparedMsPerFrame/result.uncachedMsPerFrame);
writeFileSync('artifacts/phase-two/dock-cpu-benchmark.json',JSON.stringify(result,null,2));console.log(result);
