import {createServer} from 'vite';
import {mkdir,writeFile} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';

const server=await createServer({server:{middlewareMode:true},appType:'custom'});
try{
 const {lessons}=await server.ssrLoadModule('/src/lib/content.ts');
 const issues=[];
 for(const lesson of lessons)for(const [index,e] of lesson.exercises.entries()){
  const at=`${lesson.id}:${index}`;
  if(!e.prompt.trim()||!e.answer.trim()||!e.explanation.trim())issues.push(`${at}: empty content`);
  if(e.options&&(!e.options.includes(e.answer)||new Set(e.options).size!==e.options.length))issues.push(`${at}: invalid choices`);
  if(e.kind==='listen'&&!e.audio)issues.push(`${at}: missing audio text`);
  if(e.kind==='read'&&!e.passage)issues.push(`${at}: missing passage`);
 }
 const counts={lessons:lessons.length,exercises:lessons.reduce((n,l)=>n+l.exercises.length,0),byLevel:Object.fromEntries(['A1','A2','B1','B2'].map(level=>[level,{lessons:lessons.filter(l=>l.level===level).length,exercises:lessons.filter(l=>l.level===level).reduce((n,l)=>n+l.exercises.length,0)}]))};
 const output=process.argv.indexOf('--output');
 if(output!==-1){
  if(!process.argv[output+1])throw Error('Provide --output path');
  const target=resolve(process.argv[output+1]);await mkdir(dirname(target),{recursive:true});
  await writeFile(target,JSON.stringify({reviewStatus:'AUTHOR_DRAFT_REQUIRES_INDEPENDENT_REVIEW',counts,issues,lessons},null,2)+'\n','utf8');
 }
 console.log(JSON.stringify({counts,issues},null,2));
 if(issues.length)process.exitCode=1;
}finally{await server.close();}
