/* YT Studio AI Director workflow. Requires a secure AI backend for real AI editing. */
(()=> {
 const $=s=>document.querySelector(s);
 const modal=$("#newProjectModal"), endpoint=$("#aiEndpoint"), promptBox=$("#aiPrompt"), rawFile=$("#aiRawFile"), status=$("#aiProjectStatus"), create=$("#createProject");
 let mode="ai",selectedFile=null;
 const savedEndpoint=localStorage.getItem("ytStudioAiEndpoint");if(savedEndpoint)endpoint.value=savedEndpoint;
 function open(){modal.hidden=false;status.hidden=true}
 function close(){modal.hidden=true}
 $("#newProject").addEventListener("click",open);
 $("#closeNewProject").addEventListener("click",close);
 modal.addEventListener("click",e=>{if(e.target===modal)close()});
 document.querySelectorAll(".mode-card").forEach(card=>card.addEventListener("click",()=>{
  mode=card.dataset.mode;document.querySelectorAll(".mode-card").forEach(x=>x.classList.toggle("chosen",x===card));
  $("#aiProjectFields").hidden=mode!=="ai";create.textContent=mode==="ai"?"إنشاء مشروع AI ✦":"إنشاء مشروع يدوي";
 }));
 $("#aiChooseFile").addEventListener("click",()=>rawFile.click());
 rawFile.addEventListener("change",()=>{selectedFile=rawFile.files[0]||null;$("#aiFileName").textContent=selectedFile?selectedFile.name+" · "+(selectedFile.size/1048576).toFixed(1)+" MB":"لم يتم اختيار فيديو"});
 create.addEventListener("click",async()=>{
  const name=$("#newProjectName").value.trim()||"مشروع جديد";
  $("#projectTitle").textContent=name;
  if(mode==="manual"){close();if(typeof toast==="function")toast("تم إنشاء مشروع يدوي جديد. استورد ملفاتك للبدء.");return}
  const prompt=promptBox.value.trim();
  if(!prompt&&!selectedFile){status.hidden=false;status.className="ai-status error";status.textContent="اكتب وصفاً للفيديو أو اختر فيديو خاماً أولاً.";return}
  const url=endpoint.value.trim();
  if(!url){status.hidden=false;status.className="ai-status";status.textContent="تم إعداد مشروع AI. لتشغيل المونتاج التلقائي فعلياً، اربط محرك AI آمن من إعدادات الاتصال. لا يوجد نموذج ذكاء اصطناعي موصول بهذا الموقع حتى الآن، لذلك لن ندّعي أن المونتاج تم.";return}
  try{
   new URL(url);localStorage.setItem("ytStudioAiEndpoint",url);
   create.disabled=true;status.hidden=false;status.className="ai-status";status.textContent="جارٍ إرسال طلب المونتاج إلى محرك الذكاء الاصطناعي...";
   const form=new FormData();form.append("prompt",prompt);form.append("project_name",name);form.append("mode",selectedFile?"edit_raw_video":"generate_from_prompt");if(selectedFile)form.append("video",selectedFile,selectedFile.name);
   const response=await fetch(url,{method:"POST",body:form});if(!response.ok)throw new Error("خادم الذكاء الاصطناعي رد برمز "+response.status);
   const data=await response.json();
   if(data.edit_plan){status.className="ai-status success";status.textContent="استلمنا خطة المونتاج من المحرك:\n"+JSON.stringify(data.edit_plan,null,2)}
   else if(data.rendered_video_url){status.className="ai-status success";status.textContent="اكتمل الفيديو بواسطة محرك AI. استخدم الرابط أدناه لمشاهدته أو تنزيله.";const a=document.createElement("a");a.href=data.rendered_video_url;a.target="_blank";a.rel="noopener";a.textContent="فتح الفيديو الناتج";a.style.cssText="display:block;color:#65c5ff;margin-top:8px";status.append(a)}
   else throw new Error("استجابة المحرك لا تحتوي edit_plan أو rendered_video_url");
  }catch(err){status.className="ai-status error";status.textContent="تعذر تشغيل AI Director: "+err.message+"\nتأكد من رابط Backend وإعدادات CORS واتصال النموذج."}
  finally{create.disabled=false}
 });
})();