export type RetryOpts = { retries?: number; minDelayMs?: number; factor?: number; jitter?: boolean; onRetry?: (err:unknown, attempt:number)=>void }

export async function retry<T>(fn:()=>Promise<T>, opts:RetryOpts={}){ 
  const {retries=3,minDelayMs=250,factor=2,jitter=true,onRetry}=opts; 
  let attempt=0, delay=minDelayMs; 
  while(true){ 
    try{ return await fn() } 
    catch(err){ 
      attempt++; 
      if(attempt>=retries) throw err; 
      onRetry?.(err,attempt); 
      const j=jitter? Math.random()*minDelayMs:0; 
      await new Promise(r=>setTimeout(r, delay+j)); 
      delay*=factor 
    } 
  } 
}