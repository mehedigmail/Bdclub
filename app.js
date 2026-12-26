let points = 20;
function navigate(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const page=document.getElementById(id); if(page) page.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===id));
  window.scrollTo({top:0,behavior:'smooth'});
}
let toastTimer;
function showToast(message){
  const t=document.getElementById('toast');t.textContent=message;t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2300);
}
function completeTask(button){
  if(button.dataset.done){showToast('এই কাজটি ইতিমধ্যে সম্পন্ন হয়েছে');return;}
  button.dataset.done='1';button.textContent='সম্পন্ন';button.disabled=true;
  points+=5;document.getElementById('points').textContent=points;
  showToast('ডেমো কাজ সম্পন্ন হয়েছে · ৫ পয়েন্ট যোগ হয়েছে');
}
function openModal(id){document.getElementById(id).classList.add('show')}
function closeModal(id){document.getElementById(id).classList.remove('show')}
function saveProfile(){
  const name=document.getElementById('editName').value.trim()||'Demo User';
  const email=document.getElementById('editEmail').value.trim()||'demo@example.com';
  document.getElementById('profileName').textContent=name;
  document.getElementById('profileEmail').textContent=email;
  closeModal('profileModal');showToast('ডেমো প্রোফাইল আপডেট হয়েছে');
}
function sendSupport(){
  const msg=document.getElementById('supportMessage').value.trim();
  if(!msg){showToast('আগে একটি বার্তা লিখুন');return;}
  document.getElementById('supportMessage').value='';
  showToast('ডেমো বার্তা গ্রহণ করা হয়েছে');
}
function toggleMenu(){showToast('নেভিগেশনের জন্য নিচের মেনু ব্যবহার করুন')}
