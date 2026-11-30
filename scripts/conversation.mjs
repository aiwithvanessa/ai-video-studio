// Agent-facing prompts: one stage at a time, not another upload UI.
export function nextConversationStep(state,project){
 if(!state.setup.complete)return {stage:'setup',action:'Run setup checks and resume missing prerequisites; no branding questionnaire yet.'};
 if(state.brand.status!=='complete'||state.style?.status!=='complete'){
  if(!state.onboarding?.materials)return {stage:'materials',websiteUse:'visual-brand-only',question:'Do you have a website or brand materials for the visual style—colours, fonts or logos? Share a link or attach files here, or say “use simple defaults.”'};
  const choice=state.onboarding?.references??state.style?.plan?.referencesChoice;
  if(!choice)return {stage:'references',question:'Attach 1–3 videos whose editing style you like. Tell me what you like—or I can help identify it. You can also say “skip references.”',acceptsAttachments:true};
  if(!state.style?.plan)return {stage:'style',action:'Use websites as visual-brand-only evidence: colours, typography and supplied/authorized logos. Do not infer audience, tone, business messaging or video topics from site copy. Analyze supplied editing references or prepare a neutral motion preview. Do not ask for display name/audience/tone.'};
  return {stage:'style-review',action:'Show the current motion preview, accept changes and request style approval. After approval immediately ask for the first clip.'};
 }
 const id=state.activeVideo,video=project.videos[id],record=state.videos[id];
 if(!video)return {stage:'footage',question:'Your style is ready. Attach the video you’d like me to edit here. If attachment access is unavailable, paste its full local file path and I’ll import it.',acceptsAttachments:true};
 if(!record?.editBrief)return {stage:'edit-brief',question:'Your video is ready. Shall I make the first draft using the style we just approved? Choose “Use my approved style”, or add a hook, target length or other changes. A script is optional.',suggestedAnswers:['Use my approved style','I want to add instructions'],action:'Ask this short question now, not a waiting-for-preferences status message. If the user selects the approved style, run studio brief-from-style <id> and continue preparing the draft. Existing instructions take precedence; do not ask again.',acceptsAttachments:true,optionalFields:['Opening on-screen hook','Target length','Editing instructions including take cleanup','Script (optional; natural paraphrases allowed)']};
 if(record.draftRevision===record.revision)return {stage:'draft-review',action:'Show the playable current draft and ask for changes or final-export approval.'};
 return {stage:'edit',action:'Apply the recorded brief, run relevant checks and render one review draft; do not ask technical permission again.'};
}
