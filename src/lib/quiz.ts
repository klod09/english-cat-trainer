/** Stable during retries, varied between sessions; does not change stored indices. */
export function quizOptions(options:string[],seed:number,index:number){
 const result=[...options];let state=(seed^Math.imul(index+1,2654435761))>>>0;
 function random(){state=(state+0x6D2B79F5)>>>0;let value=state;value=Math.imul(value^(value>>>15),value|1);value^=value+Math.imul(value^(value>>>7),value|61);return ((value^(value>>>14))>>>0)/4294967296;}
 for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
 return result;
}
