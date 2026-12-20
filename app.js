(function(){
'use strict';
var KEY='hsc-bio-app-v1',L=['ক','খ','গ','ঘ'],A=document.getElementById('app');
var CH=[],Q=[],M={},S=load(),st=null,tm=null,inst=null,lp=null;
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.d)return s}catch(e){}return{d:{},bm:{},w:{},t:[]}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function bn(n){return String(n).replace(/\d/g,function(d){return'০১২৩৪৫৬৭৮৯'[d]})}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function fmt(s){var m=Math.floor(s/60),x=s%60;return bn(m)+':'+bn(x<10?'0'+x:x)}
function cnt(o){return Object.keys(o).filter(function(k){return M[k]}).length}
function stop(){if(tm){clearInterval(tm);tm=null}}
function init(){
 fetch('questions.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
  CH=d.chapters;Q=[];M={};CH.forEach(function(c,i){c.questions.forEach(function(q){q.ch=i;Q.push(q);M[q.id]=q})});home();
 }).catch(function(){A.innerHTML='<p class="c">প্রশ্ন লোড করা যায়নি। ইন্টারনেট চালু করে আবার চেষ্টা করুন।</p><button class="btn" data-a="retry">আবার চেষ্টা করুন</button>'});
}
function pp(){var a=[];CH.forEach(function(c){if(a.indexOf(c.paper)<0)a.push(c.paper)});return a}
function chbtn(c,j){var k=c.questions.length,d=c.questions.filter(function(q){return S.d[q.id]!==undefined}).length;
 return '<button class="ch" data-a="ch" data-v="'+j+'"'+(k?'':' disabled')+'><div class="r"><span>'+bn(c.n)+'. '+esc(c.name)+'</span><b>'+bn(d)+'/'+bn(k)+'</b></div><small>'+(k?'প্রস্তুত প্রশ্ন '+bn(k)+'টি':'প্রশ্ন এখনো যোগ হয়নি')+'</small><div class="bar"><span style="width:'+(k?d/k*100:0)+'%"></span></div></button>'}
function ssb(){var o={};Q.forEach(function(q){if(q.set)o[q.set]=(o[q.set]||0)+1});return Object.keys(o).map(function(k){return '<button class="ch" data-a="mset" data-v="'+k+'"><div class="r"><span>মডেল সেট '+bn(k)+' ('+bn(o[k])+' নম্বর, '+bn(o[k])+' মিনিট)</span></div><small>নির্ধারিত প্রশ্ন, দুই পত্র থেকে</small></button>'}).join('')}
function home(){
 stop();st=null;lp=null;
 var tot=Q.length,n=Math.min(30,tot),h='<div class="hero"><h1>অভিজিতের জীব বিজ্ঞান</h1><p>HSC ১ম ও ২য় পত্র: MCQ অনুশীলন ও মডেল টেস্ট</p><div class="stats"><div><b>'+bn(tot)+'</b>মোট প্রশ্ন</div><div><b>'+bn(cnt(S.d))+'</b>সম্পন্ন</div><div><b>'+bn(CH.length)+'</b>অধ্যায়</div></div><small>এখন প্রস্তুত প্রশ্ন: '+bn(tot)+'টি; আরও যোগ হবে</small></div><h2>পত্র বেছে নিন</h2><div class="grid">';
 pp().forEach(function(p,i){var k=0,d=0,m=0;CH.forEach(function(c){if(c.paper===p){m++;k+=c.questions.length;c.questions.forEach(function(q){if(S.d[q.id]!==undefined)d++})}});
  h+='<button class="ch" data-a="paper" data-v="'+i+'"><div class="r"><span><b>'+esc(p)+'</b></span><b>'+bn(d)+'/'+bn(k)+'</b></div><small>'+bn(m)+'টি অধ্যায় · প্রস্তুত প্রশ্ন '+bn(k)+'টি</small><div class="bar"><span style="width:'+(k?d/k*100:0)+'%"></span></div></button>'});
 var w=cnt(S.w),b=cnt(S.bm),last=S.t.length?S.t[S.t.length-1]:null;
 h+='</div><h2>পরীক্ষা ও তালিকা</h2><div class="grid"><button class="ch" data-a="test"'+(tot?'':' disabled')+'><div class="r"><span>মডেল টেস্ট ('+bn(n)+' নম্বর, '+bn(n)+' মিনিট)</span></div>'+(last?'<small>সর্বশেষ ফল: '+bn(last.s)+'/'+bn(last.n)+'</small>':'<small>দুই পত্র থেকে এলোমেলো প্রশ্ন</small>')+'</button>'
 +ssb()+'<button class="ch" data-a="wr"'+(w?'':' disabled')+'><div class="r"><span>ভুল উত্তরের অনুশীলন</span><b>'+bn(w)+'</b></div></button><button class="ch" data-a="bk"'+(b?'':' disabled')+'><div class="r"><span>বুকমার্ক করা প্রশ্ন</span><b>'+bn(b)+'</b></div></button></div>';
 if(inst)h+='<button class="btn" data-a="inst">ফোনে অ্যাপ ইনস্টল করুন</button>';
 h+='<button class="btn alt" data-a="reset">অগ্রগতি মুছে ফেলুন</button><p class="note">অগ্রগতি ও বুকমার্ক শুধু এই ডিভাইসে সংরক্ষিত থাকে। প্রশ্নগুলো বোর্ড পরীক্ষায় আসবে এমন কোনো নিশ্চয়তা নেই; পাঠ্যবইয়ের সাথে মিলিয়ে পড়ুন।</p>';
 A.innerHTML=h;window.scrollTo(0,0);
}
function paperView(i){
 stop();st=null;lp=i;var p=pp()[i],h='<div class="top"><button class="link" data-a="home">← মূল পাতা</button></div><h2>'+esc(p)+'</h2><div class="grid">';
 CH.forEach(function(c,j){if(c.paper===p)h+=chbtn(c,j)});
 A.innerHTML=h+'</div><button class="btn" data-a="ptest" data-v="'+i+'">এই পত্রের মডেল টেস্ট</button><button class="btn alt" data-a="home">মূল পাতায় ফিরুন</button>';window.scrollTo(0,0);
}
function web(q){return '<a class="btn alt" target="_blank" rel="noopener" href="https://www.google.com/search?q='+encodeURIComponent(q.q+' '+q.o[q.a])+'">🔎 ওয়েবে যাচাই করুন (ইন্টারনেট লাগবে)</a>'}
function run(ids,title,mode){
 stop();
 st={ids:ids,i:0,sel:{},chk:{},mode:mode,title:title,done:false,left:mode==='t'?ids.length*60:0,fl:'all'};
 history.pushState({v:1},'');
 if(mode==='t')tm=setInterval(function(){st.left--;var e=document.getElementById('tm');if(e)e.textContent='⏱ '+fmt(Math.max(st.left,0));if(st.left<=0)submit()},1000);
 qview();
}
function qview(){
 var id=st.ids[st.i],q=M[id],c=st.chk[id],t=st.mode==='t',n=st.ids.length,sel=st.sel[id];
 var h='<div class="top"><button class="link" data-a="home">← ফিরে যান</button><span>'+bn(st.i+1)+' / '+bn(n)+'</span>'+(t?'<span class="tm" id="tm">⏱ '+fmt(st.left)+'</span>':'')+'</div><div class="bar"><span style="width:'+(st.i/n*100)+'%"></span></div>';
 h+='<div class="top"><span>'+esc(CH[q.ch].name)+'</span><button class="link" data-a="bm">'+(S.bm[id]?'★ বুকমার্ক সরান':'☆ বুকমার্ক করুন')+'</button></div><div class="q">'+bn(st.i+1)+'. '+esc(q.q)+'</div>';
 q.o.forEach(function(o,j){
  var k='opt';if(c){if(j===q.a)k+=' ok';else if(j===sel)k+=' no'}else if(j===sel)k+=' sel';
  h+='<button class="'+k+'" data-a="pick" data-v="'+j+'"><i>'+L[j]+'</i><span>'+esc(o)+'</span></button>';
 });
 if(!t){
  if(!c)h+='<button class="btn" data-a="chk"'+(sel===undefined?' disabled':'')+'>উত্তর দেখুন</button>';
  else h+='<div class="exp"><p><b>'+(sel===q.a?'সঠিক উত্তর!':'ভুল। সঠিক উত্তর: '+L[q.a]+') '+esc(q.o[q.a]))+'</b></p><p>'+esc(q.e)+'</p>'+web(q)+'</div>';
 }
 h+='<div class="row"><button class="btn alt" data-a="pv"'+(st.i?'':' disabled')+'>← আগের</button>';
 h+=(st.i+1<n)?'<button class="btn alt" data-a="nx">পরের →</button>':(t?'<button class="btn alt" disabled>পরের →</button>':'<button class="btn" data-a="fin">শেষ করুন</button>');
 h+='</div>'+(t?'<button class="btn" data-a="sub">টেস্ট জমা দিন</button>':'');
 A.innerHTML=h;window.scrollTo(0,0);
}
function mark(id,ok){S.d[id]=ok?1:0;if(ok)delete S.w[id];else S.w[id]=1}
function fin(){
 var tot=0,ok=0;st.ids.forEach(function(id){if(st.chk[id]){tot++;if(st.sel[id]===M[id].a)ok++}});
 A.innerHTML='<h2>অনুশীলন শেষ</h2><div class="big">'+bn(ok)+' / '+bn(tot)+'</div><p class="c">'+(tot?'আপনি '+bn(tot)+'টি প্রশ্নের উত্তর যাচাই করেছেন।':'কোনো উত্তর যাচাই করা হয়নি।')+'</p><button class="btn" data-a="home">মূল পাতায় ফিরুন</button><button class="btn alt" data-a="again">আবার অনুশীলন</button>';
 window.scrollTo(0,0);
}
function submit(){
 if(!st||st.done)return;
 stop();st.done=true;var ok=0,wr=0,used=st.ids.length*60-Math.max(st.left,0);
 st.ids.forEach(function(id){var s=st.sel[id];if(s===undefined)return;var r=s===M[id].a;if(r)ok++;else wr++;mark(id,r)});
 st.res={ok:ok,wr:wr,un:st.ids.length-ok-wr,used:used};
 S.t.push({s:ok,n:st.ids.length,d:Date.now()});S.t=S.t.slice(-20);save();result();
}
function result(){
 var r=st.res,n=st.ids.length,p=Math.round(r.ok/n*100);
 A.innerHTML='<h2>টেস্টের ফলাফল</h2><div class="big">'+bn(r.ok)+' / '+bn(n)+'</div><p class="c">'+bn(p)+'% সঠিক। '+(p>=80?'চমৎকার!':p>=50?'ভালো, ভুলগুলো আবার দেখে নিন।':'ব্যাখ্যাগুলো পড়ে আবার চেষ্টা করুন।')+'</p><div class="stats"><div><b>'+bn(r.ok)+'</b>সঠিক</div><div><b>'+bn(r.wr)+'</b>ভুল</div><div><b>'+bn(r.un)+'</b>উত্তর নেই</div></div><p class="c">সময় লেগেছে '+fmt(r.used)+'</p><button class="btn" data-a="rev" data-v="all">সব উত্তর পর্যালোচনা</button><button class="btn alt" data-a="rev" data-v="wr">শুধু ভুল ও উত্তরহীনগুলো</button><button class="btn alt" data-a="test">নতুন টেস্ট দিন</button><button class="btn alt" data-a="home">মূল পাতা</button>';
 window.scrollTo(0,0);
}
function review(f){
 var h='<div class="top"><button class="link" data-a="res">← ফলাফল</button><span>পর্যালোচনা</span></div>',any=false;
 st.ids.forEach(function(id,i){
  var q=M[id],s=st.sel[id],ok=s===q.a;if(f==='wr'&&ok)return;any=true;
  h+='<div class="exp"><p><b>'+bn(i+1)+'. '+esc(q.q)+'</b></p><p class="tag '+(ok?'ok':'no')+'">'+(s===undefined?'উত্তর দেওয়া হয়নি':ok?'সঠিক':'ভুল')+'</p>'+(s!==undefined&&!ok?'<p>আপনার উত্তর: '+L[s]+') '+esc(q.o[s])+'</p>':'')+'<p>সঠিক উত্তর: '+L[q.a]+') '+esc(q.o[q.a])+'</p><p>'+esc(q.e)+'</p>'+web(q)+'</div>';
 });
 if(!any)h+='<p class="c">সবগুলো উত্তর সঠিক!</p>';
 A.innerHTML=h+'<button class="btn" data-a="home">মূল পাতা</button>';window.scrollTo(0,0);
}
function modelTest(pi){
 var P=pi===undefined?null:pp()[+pi],by=CH.filter(function(c){return P===null||c.paper===P}).map(function(c){return sh(c.questions.map(function(q){return q.id}))}),ids=[],n=Math.min(30,by.reduce(function(s,a){return s+a.length},0));
 for(var k=0;ids.length<n;k++)by.forEach(function(a){if(k<a.length&&ids.length<n)ids.push(a[k])});
 run(sh(ids),'মডেল টেস্ট','t');
}
function list(o){return sh(Object.keys(o).filter(function(k){return M[k]}))}
var act={
 retry:init,
 home:function(){if(st||lp!==null)history.back();else home()},
 ch:function(v){run(CH[v].questions.map(function(q){return q.id}),CH[v].name,'p')},
 wr:function(){run(list(S.w),'ভুল উত্তর','p')},
 bk:function(){run(list(S.bm),'বুকমার্ক','p')},
 test:function(){modelTest()},mset:function(v){run(sh(Q.filter(function(q){return String(q.set)===v}).map(function(q){return q.id})),'মডেল সেট','t')},ptest:function(v){modelTest(v)},paper:function(v){history.pushState({v:0},'');paperView(+v)},
 again:function(){run(sh(st.ids),st.title,'p')},
 pick:function(v){var id=st.ids[st.i];if(st.chk[id])return;st.sel[id]=+v;qview()},
 chk:function(){var id=st.ids[st.i],q=M[id];st.chk[id]=true;mark(id,st.sel[id]===q.a);save();qview()},
 nx:function(){st.i++;qview()},pv:function(){st.i--;qview()},
 bm:function(){var id=st.ids[st.i];if(S.bm[id])delete S.bm[id];else S.bm[id]=1;save();qview()},
 fin:fin,
 sub:function(){var u=st.ids.filter(function(id){return st.sel[id]===undefined}).length;if(confirm(u?bn(u)+'টি প্রশ্নের উত্তর দেওয়া হয়নি। তবুও জমা দেবেন?':'টেস্ট জমা দেবেন?'))submit()},
 res:result,
 rev:function(v){review(v)},
 inst:function(){if(inst){inst.prompt();inst=null;home()}},
 reset:function(){if(confirm('অগ্রগতি, ভুল উত্তরের তালিকা ও বুকমার্ক সব মুছে যাবে। নিশ্চিত?')){S={d:{},bm:{},w:{},t:[]};save();home()}}
};
A.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b||b.disabled)return;var f=act[b.getAttribute('data-a')];if(f)f(b.getAttribute('data-v'))});
window.addEventListener('popstate',function(){
 if(st&&st.mode==='t'&&!st.done&&!confirm('টেস্ট চলছে। বাতিল করে বের হবেন?')){history.pushState({v:1},'');return}
 if(st&&lp!==null)paperView(lp);else home();
});
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();inst=e;if(!st&&lp===null&&Q.length)home()});
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
init();
})();
