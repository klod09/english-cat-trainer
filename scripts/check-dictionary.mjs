// Read-only availability/licence smoke check; never uses any account or API key.
try{
 const response=await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/hello',{signal:AbortSignal.timeout(10000)});
 if(!response.ok)throw Error(`HTTP ${response.status}`);
 const data=(await response.json())[0];
 const licensed=typeof data?.license?.name==='string'&&/^https:\/\//.test(data?.license?.url??'');
 console.log(JSON.stringify({word:data?.word,status:response.status,license:data?.license??null,sources:data?.sourceUrls??[],cacheable:licensed},null,2));
 if(!licensed)process.exitCode=1;
}catch(error){console.error('Dictionary availability not confirmed:',error.message);process.exitCode=1;}
