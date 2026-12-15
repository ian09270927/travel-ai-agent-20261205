import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
const ROOT=fileURLToPath(new URL('../', import.meta.url));
const DEPS=path.resolve(process.env.CODEX_RUNTIME_DEPS || path.join(os.homedir(),'.cache','codex-runtimes','codex-primary-runtime','dependencies'));
const plugins=path.join(process.env.CODEX_HOME || path.join(os.homedir(),'.codex'),'plugins','cache','openai-primary-runtime','presentations');
const versions=(await fs.readdir(plugins).catch(()=>[])).sort((a,b)=>b.localeCompare(a,'en',{numeric:true}));
const SKILL=path.resolve(process.env.CODEX_PRESENTATIONS_SKILL || path.join(plugins,versions[0] || 'missing','skills','presentations'));
const python=process.env.PYTHON_EXECUTABLE || path.join(DEPS,'python',process.platform==='win32'?'python.exe':'bin/python3');
for(const file of [python,DEPS+'/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs',...['artifact_tool_utils.mjs','inspect_presentation_package_integrity.py','inspect_presentation_layout_geometry.py'].map(n=>path.join(SKILL,'container_tools',n))]){
  await fs.access(file).catch(()=>{throw new Error('找不到 '+file+'。請依 README 指定 CODEX_RUNTIME_DEPS、CODEX_PRESENTATIONS_SKILL 或 PYTHON_EXECUTABLE。');});
}
process.env.RUNTIME_NODE_MODULES=path.join(DEPS,'node','node_modules');
const {Presentation,PresentationFile}=await import(pathToFileURL(DEPS+'/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs').href);
const {makeSpeakerNotesParagraphs,finalizePresentation}=await import(pathToFileURL(SKILL+'/container_tools/artifact_tool_utils.mjs').href);
const data=JSON.parse(await fs.readFile(path.join(ROOT,'slides/deck-content.json'),'utf8'));
const presentation=Presentation.create({slideSize:{width:1280,height:720}});
const out=path.join(ROOT,'.build','slides');await fs.mkdir(out,{recursive:true});
const TMP=await fs.mkdtemp(path.join(out,'gpt-'));
const FONT='Noto Sans TC';const labels={S01:'觀光署 海科館',S03:'日月潭管理處 向山',S04:'觀光開放資料 科博館',S05:'觀光署 奇美',S06:'觀光署 駁二',S09:'參山管理處 梨山場'};
function text(slide,name,value,x,y,w,h,pt=8.5){const shape=slide.shapes.add({name,geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill:'none',line:{style:'solid',fill:'none',width:0}});shape.text=value;shape.text.style={typeface:FONT,fontSize:`${pt}pt`,color:'#244537',insets:0,autoFit:'none',wrap:'square',verticalAlignment:'top'};return shape;}
for(let i=0;i<8;i++){
 const s=data.slides[i];const slide=presentation.slides.add();slide.background.fill='#f5f1e7';
 const bytes=await fs.readFile(path.join(ROOT,s.image));
 slide.images.add({name:'GPT generated slide '+(i+1),blob:bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),contentType:'image/png',alt:s.section+'，GPT生成示意，非景點實拍',fit:'contain',position:{left:0,top:0,width:1280,height:720}});
 slide.shapes.add({name:'Source rail',geometry:'rect',position:{left:0,top:666,width:1280,height:54},fill:'#f5f1e7',line:{style:'solid',fill:'none',width:0}});
 let x=32;
 for(const id of s.sources){const w=id==='S04'?180:(id==='S03'?176:(id==='S09'?180:154));const link=text(slide,'Source '+id,id+' '+labels[id],x,671,w,19,8.5);link.text.get(id+' '+labels[id]).hyperlink={uri:data.sources[id],isExternal:true};x+=w+4;}
 if(!s.sources.length)text(slide,'Source','台灣旅遊情報週報，需求與流程提案',32,671,950,20,9);
 text(slide,'Query date','原查詢 2026-12-05，本次未重新查詢',32,689,700,25,8.5);
 text(slide,'Image disclosure','GPT生成示意，非景點實拍',930,689,280,25,8.5);
 if(i>0)text(slide,'Page number',String(i+1),1236,689,26,25,8.5);
 const sources=['docs/weekly-report.md，報導週別2026-11-30～12-06，資料截至2026-12-05。',...s.sources.map(id=>id+' '+data.sources[id]+'，原查詢2026-12-05。')];
 slide.speakerNotes.text=makeSpeakerNotesParagraphs({cues:[s.notes,s.notice,'主體為使用者指定的圖片式簡報，文字嵌於GPT生成圖片中；來源與備註另行保留。'],sources});
}
const candidate=path.join(TMP,'candidate.pptx');await(await PresentationFile.exportPptx(presentation)).save(candidate);
const FINAL=path.join(TMP,'delivery','travel-slides.pptx');await fs.mkdir(path.dirname(FINAL),{recursive:true});
const result=await finalizePresentation({workspaceDir:ROOT,candidatePath:candidate,finalPath:FINAL,pythonExecutable:python,integrityValidatorPath:SKILL+'/container_tools/inspect_presentation_package_integrity.py',layoutValidatorPath:SKILL+'/container_tools/inspect_presentation_layout_geometry.py',layoutArgs:['--expected-slide-size-emu','12192000,6858000','--cover-role','cover'],explicitTotalSlideCount:8,requiredNativeTableOwnerSlides:[],requiredNativeChartOwnerSlides:[],fontPolicy:{basis:'design',families:[FONT]},verifyArtifactToolImport:true,receiptPath:path.join(TMP,'gpt-image-v2-validation.json')});
console.log(JSON.stringify({path:result.finalPath,slides:result.packageIntegrity.slide_count,integrity:result.packageIntegrity.status,layoutErrors:result.presentationLayout.finding_count,importPassed:result.firstPartyImport.passed}));
