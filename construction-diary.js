(function () {
"use strict";
var KEY="construction_diary", projectId="", entries=[], busy=false;
function el(id){return document.getElementById(id);}
function esc(v){return String(v==null?"":v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");}
function ctx(){return window.GROVA_CONSTRUCTION_DIARY_CONTEXT||{};}
function db(){return ctx().getDb?ctx().getDb():null;}
function projects(){return ctx().getProjects?ctx().getProjects():[];}
function allowed(a){return !!(ctx().hasPermission&&ctx().hasPermission("documents",a));}
function toast(s){if(ctx().toast)ctx().toast(s);else alert(s);}
function date(v){if(!v)return "—";var p=String(v).split("-");return p.length===3?p[2]+"/"+p[1]+"/"+p[0]:v;}
function projectName(p){return [p.code,p.name].filter(Boolean).join(" — ");}
function render(){
 var root=el("constructionDiaryContent");if(!root)return;
 if(!allowed("view")){root.innerHTML='<div class="cd-empty">Bạn chưa có quyền xem nhật ký thi công.</div>';return;}
 var list=projects();if(!list.length){root.innerHTML='<div class="cd-empty">Chưa có công trình. Hãy tạo công trình trước.</div>';return;}
 if(!projectId||!list.some(function(p){return String(p.id)===projectId;}))projectId=String(list[0].id);
 var options=list.map(function(p){return '<option value="'+esc(p.id)+'" '+(String(p.id)===projectId?'selected':'')+'>'+esc(projectName(p))+'</option>';}).join("");
 root.innerHTML='<div class="cd-head"><div><small>GROVA ELEVATOR · SITE RECORD</small><h2>Nhật ký thi công</h2><p>Ghi nhận công việc theo công trình và từng thang máy.</p></div><button class="primary" data-cd="new">＋ Tạo nhật ký</button></div><div class="cd-project"><label>Chọn công trình<select id="cdProject">'+options+'</select></label><span id="cdAddress"></span></div><div class="cd-stats" id="cdStats"></div><div class="cd-list-head"><h3>Lịch sử thi công</h3><div><button class="secondary" data-cd="print">In / Xuất PDF</button> <button class="secondary" data-cd="refresh">↻ Làm mới</button></div></div><div id="cdEntries">Đang tải...</div><div class="cd-note">Nhật ký đã xác nhận không được sửa âm thầm. Nội dung điều chỉnh phải lập thành bản ghi bổ sung.</div><div id="cdDialog" hidden></div>';
 el("cdProject").addEventListener("change",function(){projectId=this.value;load();});
 root.addEventListener("click",click);
 load();
}
function load(){
 var target=el("cdEntries"),database=db();if(!target)return;
 if(!database){target.textContent="Firestore chưa sẵn sàng.";return;}
 target.textContent="Đang tải nhật ký...";
 database.collection("documents").where("module","==",KEY).get().then(function(snap){
 entries=[];snap.forEach(function(d){var x=d.data()||{};if(String(x.projectId||"")===projectId)entries.push(Object.assign({id:d.id},x));});
 entries.sort(function(a,b){return String(b.workDate||"").localeCompare(String(a.workDate||""))||String(b.createdAt||"").localeCompare(String(a.createdAt||""));});
 draw();
 }).catch(function(e){console.error(e);target.textContent="Không tải được nhật ký. Kiểm tra quyền Văn bản → Xem.";});
}
function draw(){
 var p=projects().find(function(x){return String(x.id)===projectId;});
 if(el("cdAddress"))el("cdAddress").textContent=p?[p.customer,p.address].filter(Boolean).join(" · "):"";
 var pending=entries.filter(function(x){return x.confirmationStatus!=="confirmed";}).length;
 if(el("cdStats"))el("cdStats").innerHTML='<div><small>Số nhật ký</small><b>'+entries.length+'</b></div><div><small>Ngày gần nhất</small><b>'+(entries.length?date(entries[0].workDate):"—")+'</b></div><div><small>Chờ xác nhận</small><b>'+pending+'</b></div>';
 var target=el("cdEntries");if(!target)return;
 if(!entries.length){target.innerHTML='<div class="cd-empty">Chưa có nhật ký. Nhấn “Tạo nhật ký” để bắt đầu.</div>';return;}
 target.innerHTML=entries.map(function(x){
 var confirmed=x.confirmationStatus==="confirmed";
 var photoHtml=Array.isArray(x.photos)?x.photos.map(function(ph){return '<img class="cd-photo" src="'+ph.dataUrl+'" alt="Ảnh hiện trường">';}).join(""):"";return '<article class="cd-entry"><div class="cd-entry-top"><b>'+date(x.workDate)+' · '+esc(x.stage)+'</b><span class="'+(confirmed?"cd-ok":"cd-pending")+'">'+(confirmed?"Đã xác nhận":"Chờ xác nhận")+'</span></div><h4>'+esc(x.elevatorCode)+' · '+esc(x.progress)+'</h4><p>'+esc(x.work)+'</p><div class="cd-grid"><div><small>Nhân sự</small>'+esc(x.workers)+'</div><div><small>Khối lượng</small>'+esc(x.quantity||"—")+'</div><div><small>An toàn</small>'+esc(x.safety||"—")+'</div><div><small>Vướng mắc</small>'+esc(x.issues||"Không ghi nhận")+'</div></div>'+(photoHtml?'<div class="cd-photos">'+photoHtml+'</div>':"")+'<footer>Lập bởi '+esc(x.createdByName||"—")+(confirmed?" · Xác nhận: "+esc(x.confirmedByName||""):"")+(confirmed||!allowed("edit")?"":' <button class="secondary" data-cd="confirm" data-id="'+esc(x.id)+'">Xác nhận</button>')+'</footer></article>';
 }).join("");
}
function openForm(){
 if(!allowed("create")){toast("Bạn chưa có quyền Văn bản → Thêm.");return;}
 var d=el("cdDialog");if(!d)return;d.hidden=false;
 d.innerHTML='<div class="cd-overlay" data-cd="close"></div><form id="cdForm" class="cd-form"><div class="cd-form-top"><h3>Tạo nhật ký thi công</h3><button type="button" data-cd="close">×</button></div><label>Ngày thi công<input name="workDate" type="date" required></label><label>Mã thang máy<input name="elevatorCode" placeholder="TM-01" required maxlength="40"></label><label>Giai đoạn<select name="stage" required><option value="">Chọn giai đoạn</option><option>Chuẩn bị công trình</option><option>Lắp đặt cơ khí</option><option>Lắp đặt điện</option><option>Hoàn thiện cabin</option><option>Hiệu chỉnh và chạy thử</option><option>Nghiệm thu và bàn giao</option></select></label><label>Nhân sự tham gia<textarea name="workers" required rows="2"></textarea></label><label>Nội dung công việc<textarea name="work" required rows="3"></textarea></label><label>Khối lượng<input name="quantity"></label><label>Tiến độ<select name="progress"><option>Đang thực hiện</option><option>Đã hoàn thành</option><option>Tạm dừng</option></select></label><label>An toàn lao động<textarea name="safety" rows="2"></textarea></label><label>Vướng mắc / sự cố<textarea name="issues" rows="2"></textarea></label><label>Ảnh hiện trường (tối đa 2 ảnh)<input name="photos" type="file" accept="image/*" multiple></label><div class="cd-actions"><button type="button" class="secondary" data-cd="close">Hủy</button><button class="primary" id="cdSave" type="submit">Lưu nhật ký</button></div></form>';
 el("cdForm").elements.workDate.value=new Date().toISOString().slice(0,10);
 el("cdForm").addEventListener("submit",save);
}
async function save(event){
 event.preventDefault();if(busy)return;
 if(!allowed("create"))return toast("Bạn chưa có quyền tạo nhật ký.");
 var database=db(),u=ctx().getUser?ctx().getUser():null,p=projects().find(function(x){return String(x.id)===projectId;});
 if(!database||!u)return toast("Firestore hoặc phiên đăng nhập chưa sẵn sàng.");
 var form=event.currentTarget,f=new FormData(form),profile=ctx().getProfile?ctx().getProfile():{};
 var photoFiles=Array.from(form.querySelector('input[name="photos"]').files||[]);
 if(photoFiles.length>2)return toast("Mỗi nhật ký chỉ được đính kèm tối đa 2 ảnh.");
 var payload={module:KEY,recordType:"construction_diary_entry",projectId:projectId,projectCode:String(p.code||""),projectName:String(p.name||""),projectAddress:String(p.address||""),elevatorCode:String(f.get("elevatorCode")||"").trim(),workDate:String(f.get("workDate")||""),stage:String(f.get("stage")||""),workers:String(f.get("workers")||"").trim(),work:String(f.get("work")||"").trim(),quantity:String(f.get("quantity")||"").trim(),progress:String(f.get("progress")||""),safety:String(f.get("safety")||"").trim(),issues:String(f.get("issues")||"").trim(),photos:[],confirmationStatus:"pending",createdAt:new Date().toISOString(),createdBy:u.uid,createdByName:String(profile.name||u.displayName||u.email||"")};
 if(!payload.elevatorCode||!payload.workDate||!payload.stage||!payload.work||!payload.workers)return toast("Vui lòng nhập đủ các trường bắt buộc.");
 busy=true;var button=el("cdSave");if(button){button.disabled=true;button.textContent="Đang lưu...";}
 try{
  for(var i=0;i<photoFiles.length;i++)payload.photos.push(await compressPhoto(photoFiles[i]));
  var total=payload.photos.reduce(function(n,x){return n+Math.ceil(x.dataUrl.length*0.75);},0);
  if(total>450*1024)throw new Error("Tổng dung lượng ảnh vượt giới hạn. Vui lòng chọn ảnh nhẹ hơn.");
  await database.collection("documents").doc().set(payload);
  el("cdDialog").hidden=true;toast("Đã lưu nhật ký.");await load();
 }catch(error){console.error("GROVA construction diary save error",error);toast(error.message||"Không lưu được. Kiểm tra quyền Văn bản → Thêm.");}
 finally{busy=false;}
}
function compressPhoto(file){return new Promise(function(resolve,reject){var reader=new FileReader();reader.onerror=reject;reader.onload=function(){var img=new Image();img.onerror=reject;img.onload=function(){var scale=Math.min(1,1200/Math.max(img.width,img.height));var c=document.createElement("canvas");c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext("2d").drawImage(img,0,0,c.width,c.height);var q=0.62,data=c.toDataURL("image/jpeg",q);while(data.length*0.75>210*1024&&q>0.32){q-=0.08;data=c.toDataURL("image/jpeg",q);}if(data.length*0.75>230*1024)return reject(new Error("Ảnh quá lớn."));resolve({name:file.name,dataUrl:data});};img.src=reader.result;};reader.readAsDataURL(file);});}
function confirmEntry(id){
 if(!allowed("edit"))return toast("Bạn chưa có quyền Văn bản → Sửa.");
 if(!confirm("Xác nhận nhật ký này?"))return;
 var database=db(),u=ctx().getUser?ctx().getUser():null,profile=ctx().getProfile?ctx().getProfile():{};
 if(!database||!u)return;
 database.collection("documents").doc(id).get().then(function(s){if(!s.exists||s.data().module!==KEY)throw new Error("Không tìm thấy nhật ký.");return database.collection("documents").doc(id).update({confirmationStatus:"confirmed",confirmedAt:new Date().toISOString(),confirmedBy:u.uid,confirmedByName:String(profile.name||u.displayName||u.email||"")});}).then(function(){toast("Đã xác nhận nhật ký.");load();}).catch(function(e){console.error(e);toast("Không xác nhận được. Kiểm tra quyền Văn bản → Sửa.");});
}
function click(event){
 var b=event.target.closest("[data-cd]");if(!b)return;
 if(b.dataset.cd==="new")openForm();
 if(b.dataset.cd==="close")el("cdDialog").hidden=true;
 if(b.dataset.cd==="refresh")load();
 if(b.dataset.cd==="print")window.print();
 if(b.dataset.cd==="confirm")confirmEntry(b.dataset.id);
}
window.GROVA_CONSTRUCTION_DIARY={render:render,load:load};
})();