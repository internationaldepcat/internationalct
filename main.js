(function(){
  const s=document.querySelector('.status');
  if(!s) return;
  const n=new Date(),d=n.getDay(),h=n.getHours()+n.getMinutes()/60;
  const o=(d>=1&&d<=6)&&(h>=9&&h<21);
  s.textContent=o?'Abierto ahora':'Cerrado';
  s.style.background=o?'#16a34a':'#b91c1c';
})();