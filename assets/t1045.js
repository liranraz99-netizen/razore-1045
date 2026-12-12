(function(){
  'use strict';
  function f2(x,d){return Number(x).toLocaleString('he-IL',{minimumFractionDigits:d,maximumFractionDigits:d});}
  function out(id,h,warn){var o=document.getElementById(id);o.innerHTML=h;o.classList.toggle('warn',!!warn);o.setAttribute('tabindex','-1');o.focus();}
  function on(id,fn){var f=document.getElementById(id);if(f){f.addEventListener('submit',function(e){e.preventDefault();fn(f);});}}
  function val(el){if(!el){return NaN;}var x=parseFloat(String(el.value).replace(',','.'));return isFinite(x)?x:NaN;}
  // ממלא את שדה λ כשבוחרים חומר מהרשימה
  var sels=document.querySelectorAll('.layer select');
  for(var i=0;i<sels.length;i++){sels[i].addEventListener('change',function(e){var row=e.target.closest('.layer');var l=row.querySelector('.lam');if(e.target.value!==''){l.value=e.target.value;}});}
  function layers(f){
    var rows=f.querySelectorAll('.layer'),list=[],bad=false;
    for(var i=0;i<rows.length;i++){
      var d=val(rows[i].querySelector('.thk')),l=val(rows[i].querySelector('.lam'));
      if(isNaN(d)&&isNaN(l)){continue;}
      if(!(d>0)||!(l>0)){bad=true;continue;}
      var s=rows[i].querySelector('select'),name=s&&s.value!==''?s.options[s.selectedIndex].text:'שכבה '+(i+1);
      list.push({n:name,d:d/100,l:l,r:(d/100)/l});
    }
    return {list:list,bad:bad};
  }
  on('t-u',function(f){
    var L=layers(f);
    if(!L.list.length){out('u-out','<p>יש להזין עובי ומוליכות לשכבה אחת לפחות.</p>',true);return;}
    var rs=parseFloat(document.getElementById('u-el').value),sum=0,tr='';
    L.list.forEach(function(x){sum+=x.r;tr+='<tr><th scope="row">'+x.n+'</th><td dir="ltr">'+f2(x.d*100,1)+'</td><td dir="ltr">'+f2(x.l,3)+'</td><td dir="ltr">'+f2(x.r,3)+'</td></tr>';});
    var R=sum+rs,U=1/R,req=val(document.getElementById('u-req')),cmp='';
    if(!isNaN(req)&&req>0){
      cmp=sum>=req?'<p><b>ההתנגדות התרמית של החתך ('+f2(sum,2)+') גבוהה מהערך שהזנתם ('+f2(req,2)+').</b></p>':'<p><b>ההתנגדות התרמית של החתך ('+f2(sum,2)+') נמוכה מהערך שהזנתם ('+f2(req,2)+').</b> חסר '+f2(req-sum,2)+' m²K/W. אפשר לחשב עובי בידוד נדרש במחשבון שבהמשך העמוד.</p>';
    }
    out('u-out','<h3>תוצאה</h3><div class="tbl-wrap" tabindex="0" role="region" aria-label="פירוט השכבות"><table><caption>פירוט השכבות</caption><thead><tr><th scope="col">שכבה</th><th scope="col">עובי (ס״מ)</th><th scope="col">λ (W/mK)</th><th scope="col">r (m²K/W)</th></tr></thead><tbody>'+tr+'</tbody></table></div>'+
      '<p>סכום ההתנגדויות של השכבות: <b dir="ltr">Σr = '+f2(sum,3)+'</b> m²K/W</p><p>כולל התנגדויות פני השטח ('+f2(rs,2)+'): <b dir="ltr">R = '+f2(R,3)+'</b> m²K/W</p><p class="big">U = <span dir="ltr">'+f2(U,3)+'</span> W/m²K</p>'+cmp+(L.bad?'<p>שורות עם נתון חסר או שלילי לא נכללו בחישוב.</p>':'')+
      '<p class="disclaimer">חישוב לפי הנוסחאות r=d/λ ו־U=1/R, כפי שהן מתוארות במדריך משרד האנרגיה לת״י 1045. הכלי אינו מחשב גשרים תרמיים, שכבות אוויר או אלמנטים לא הומוגניים, ואינו בודק עמידה בתקן. את ערכי λ ואת הדרישות המחייבות לוקחים מהתקן עצמו או מתעודת בדיקה של המוצר.</p>');
  });
  on('t-d',function(){
    var req=val(document.getElementById('d-req')),oth=val(document.getElementById('d-oth')),l=val(document.getElementById('d-lam'));
    if(isNaN(req)||isNaN(oth)||!(l>0)){out('d-out','<p>יש להזין את שלושת הערכים.</p>',true);return;}
    var gap=req-oth;
    if(gap<=0){out('d-out','<p>שאר השכבות כבר מספקות את ההתנגדות שהזנתם. לפי החישוב לא נדרשת שכבת בידוד נוספת.</p>');return;}
    var d=gap*l*100;
    out('d-out','<h3>עובי בידוד משוער</h3><p class="big"><span dir="ltr">'+f2(d,1)+'</span> ס״מ</p><p>חסרים <span dir="ltr">'+f2(gap,3)+'</span> m²K/W. בחומר עם <span dir="ltr">λ = '+f2(l,3)+'</span>, העובי הוא <span dir="ltr">d = Δr × λ</span>. בפועל מעגלים כלפי מעלה לעובי מסחרי.</p><p class="disclaimer">הערכה בלבד. העובי הסופי תלוי בגשרים התרמיים, בפרטי הביצוע ובדרישות התקן לאלמנט, והוא נקבע בדוח הבידוד התרמי.</p>');
  });
})();
