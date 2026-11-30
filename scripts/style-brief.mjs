import {readProject,writeProject,brandFingerprint} from './editor.mjs';
import {loadState,saveState,revise} from './studio-state.mjs';import {appendFileSync} from 'node:fs';
export function useApprovedStyle(id){
 const p=readProject(),s=loadState(process.cwd()),v=p.videos[id],record=s.videos[id];if(!v||!record)throw Error('Import this video first');
 if(record.editBrief){console.log('Existing edit instructions preserved. Apply them with the approved style; do not ask the intake question again.');return record.editBrief;}
 const fingerprint=brandFingerprint(p.brand);if(s.style?.status!=='complete'||s.brand.status!=='complete'||s.brand.previewHash!==fingerprint)throw Error('Review and approve the current style first; existing approval is missing or stale');
 const answer={instructions:'Use the approved reusable video style for this draft, including its caption appearance, framing and purposeful graphics/effects where appropriate. Preserve original voice, complete sentences and unique spoken points. Review repeated-take candidates; do not blanket-delete intentional repetitions. No invented hook or target length, no automatic music or mandatory sound effects. Prepare and show a draft without more style questions.',styleSource:'approved-brand',styleFingerprint:fingerprint};
 record.editBrief=answer;v.captions=Boolean(p.brand.style?.captions?.trim());v.highlight=p.brand.style?.captionMode==='highlight';revise(s,id);writeProject(p);saveState(process.cwd(),s);
 appendFileSync(`docs/briefs/${id}.local.md`,`\nUser chose Use my approved style. Reuse approved brand/style ${fingerprint}. ${answer.instructions}\n`);
 console.log('Approved style selected and brief saved. Prepare speech if captions are enabled, review takes and implement footage-specific graphics/effects, then render the draft. No new final-export approval recorded.');return answer;
}
