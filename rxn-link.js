/* 🔀 ربط «تحدي تصنيف التفاعلات الكيميائية» بزر «سحب النقاط من المنصات»
   يستعمل نفس تسجيل الدخول في بطاقة «🧂 مختبر المركبات الأيونية» في الإعدادات (نفس الحساب ونفس المشروع) */
(function(){
  var CFG = {apiKey:"AIzaSyBq067CBAa0tLJxNMf60nObygvnRTgYwlI",authDomain:"chem-lab-shaikha.firebaseapp.com",projectId:"chem-lab-shaikha",storageBucket:"chem-lab-shaikha.firebasestorage.app",messagingSenderId:"305599144472",appId:"1:305599144472:web:ae27c01b81b925c238d96d"};
  var COL = "rxn_results";
  var PTS_DONE = 2;    // نقطتان لإنهاء التحدي (10 تفاعلات)
  var PTS_MASTER = 1;  // نقطة إضافية لمن تحصل على 80% فأكثر
  var MASTER = 80;
  if (typeof fetchItems !== "function" || typeof firebase === "undefined") return;
  var original = fetchItems;
  function app(){ return firebase.apps.find(function(a){ return a.name === "mizan"; }) || firebase.initializeApp(CFG, "mizan"); }
  function user(){ try { return app().auth().currentUser; } catch(e){ return null; } }

  fetchItems = async function(){
    var r = await original();
    S.links.rxn = S.links.rxn || {};
    if (!user()) { r.errs.push("تصنيف التفاعلات: سجّلي الدخول من بطاقة 🧂 مختبر المركبات الأيونية في الإعدادات ⚙️ (نفس الحساب)"); return r; }
    try {
      var q = await app().firestore().collection(COL).get(), best = {};
      q.forEach(function(d){
        var v = d.data() || {}, nn = normName(v.name);
        if (!v.done || !nn || /تجربه المعلمه|اختبار/.test(nn)) return;
        var pct = +v.pct || 0, ts = v.ts && v.ts.toMillis ? v.ts.toMillis() : (Date.parse(v.clientTime) || 0);
        if (!best[nn] || pct > best[nn].pct) best[nn] = {name:v.name, sec:"أول ثانوي" + (v.section ? " – شعبة " + v.section : ""), pct:pct, ts:ts, score:v.score};
      });
      Object.keys(best).forEach(function(nn){
        var b = best[nn];
        r.items.push({key:"rxn:" + nn + ":done", lt:"rxn", lk:nn, who:b.name, sub:b.sec, src:"🔀 تصنيف التفاعلات",
          desc:"إنهاء تحدي تصنيف التفاعلات (" + Math.round(b.pct) + "%)", pts:PTS_DONE, track:"commitment", ts:b.ts});
        if (b.pct >= MASTER) r.items.push({key:"rxn:" + nn + ":master", lt:"rxn", lk:nn, who:b.name, sub:b.sec, src:"🔀 تصنيف التفاعلات",
          desc:"🏅 إتقان تصنيف التفاعلات (" + MASTER + "% فأكثر)", pts:PTS_MASTER, track:"commitment", ts:b.ts});
      });
      r.items = r.items.filter(function(i){ return !S.awarded[i.key] && i.pts > 0; });
    } catch(e) {
      r.errs.push("تصنيف التفاعلات: " + (e.code === "permission-denied" ? "لا توجد صلاحية قراءة (أضيفي قاعدة rxn_results في Firebase)" : "تعذّر الاتصال"));
    }
    return r;
  };
})();
