/* بنك التفاعلات — كلها من كتاب كيمياء 1 (الفصل 4، الدرس 4-2 وتقويم الفصل) */
var RXN_TYPES = {
  syn:   {name:"تكوين",        gen:"A + B → AB",          color:"#2e86de", icon:"🧩",
          why:"مادتان أو أكثر اتحدتا وكوّنتا مركبًا واحدًا (A + B → AB)."},
  comb:  {name:"احتراق",       gen:"A + O₂ → AO",         color:"#e8590c", icon:"🔥",
          why:"مادة اتحدت مع الأكسجين O₂ وانطلقت طاقة على شكل حرارة وضوء."},
  dec:   {name:"تفكك",         gen:"AB → A + B",          color:"#7048e8", icon:"💥",
          why:"مركب واحد تفكك إلى عنصرين أو أكثر أو إلى مركبات جديدة (AB → A + B)."},
  sr:    {name:"إحلال بسيط",   gen:"A + BX → AX + B",     color:"#0ca678", icon:"🔁",
          why:"عنصر حلّ محل عنصر آخر في مركب (A + BX → AX + B)."},
  dr:    {name:"إحلال مزدوج",  gen:"AX + BY → AY + BX",   color:"#d6336c", icon:"🔀",
          why:"مركبان تبادلا أيوناتهما الموجبة (AX + BY → AY + BX)."}
};
var RXN_ORDER = ["syn","comb","dec","sr","dr"];

/* t = النوع، also = نوع آخر صحيح أيضًا، note = نوع الناتج المميز في الإحلال المزدوج، p = الصفحة/السؤال في الكتاب */
var RXN_BANK = [
  /* تكوين */
  {id:"s1", t:"syn", eq:"2Na(s) + Cl2(g) -> 2NaCl(s)", p:"ص 123"},
  {id:"s2", t:"syn", eq:"CaO(s) + H2O(l) -> Ca(OH)2(s)", p:"ص 123"},
  {id:"s3", t:"syn", eq:"CaO(s) + CO2(g) -> CaCO3(s)", p:"ص 132"},
  {id:"s4", t:"syn", eq:"2Al(s) + 3S(s) -> Al2S3(s)", p:"مسألة 18"},
  {id:"s5", t:"syn", eq:"H2O(l) + N2O5(g) -> 2HNO3(aq)", p:"مسألة 19"},
  {id:"s6", t:"syn", eq:"2B(s) + 3F2(g) -> 2BF3(g)", p:"س 83"},
  {id:"s7", t:"syn", eq:"Ge(s) + 2S(s) -> GeS2(s)", p:"س 83"},
  {id:"s8", t:"syn", eq:"3Ca(s) + N2(g) -> Ca3N2(s)", p:"س 83"},
  {id:"s9", t:"syn", eq:"SO3(g) + H2O(l) -> H2SO4(aq)", p:"س 75"},
  {id:"s10",t:"syn", eq:"3Mg(s) + N2(g) -> Mg3N2(s)", p:"س 76"},
  {id:"s11",t:"syn", eq:"Ba(s) + F2(g) -> BaF2(s)", p:"س 37"},
  /* تكوين واحتراق معًا */
  {id:"b1", t:"comb", also:"syn", eq:"2SO2(g) + O2(g) -> 2SO3(g)", p:"ص 123-124"},
  {id:"b2", t:"comb", also:"syn", eq:"C(s) + O2(g) -> CO2(g)", p:"ص 124"},
  {id:"b3", t:"comb", also:"syn", eq:"2H2(g) + O2(g) -> 2H2O(g)", p:"ص 125"},
  {id:"b4", t:"comb", also:"syn", eq:"2Ba(s) + O2(g) -> 2BaO(s)", p:"س 84"},
  {id:"b5", t:"comb", also:"syn", eq:"4B(s) + 3O2(g) -> 2B2O3(s)", p:"س 84"},
  /* احتراق فقط */
  {id:"c1", t:"comb", eq:"CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)", p:"ص 125"},
  {id:"c2", t:"comb", eq:"2C4H10(g) + 13O2(g) -> 8CO2(g) + 10H2O(g)", p:"س 76"},
  {id:"c3", t:"comb", eq:"C3H6O(l) + 4O2(g) -> 3CO2(g) + 3H2O(g)", p:"س 84"},
  {id:"c4", t:"comb", eq:"2C8H18(l) + 25O2(g) -> 16CO2(g) + 18H2O(g)", p:"س 84"},
  {id:"c5", t:"comb", eq:"2CH3OH(l) + 3O2(g) -> 2CO2(g) + 4H2O(g)", p:"س 82"},
  /* تفكك */
  {id:"d1", t:"dec", eq:"NH4NO3(s) -Δ-> N2O(g) + 2H2O(g)", p:"ص 126"},
  {id:"d2", t:"dec", eq:"2NaN3(s) -> 2Na(s) + 3N2(g)", p:"ص 126"},
  {id:"d3", t:"dec", eq:"2Al2O3(s) -> 4Al(s) + 3O2(g)", p:"مسألة 22"},
  {id:"d4", t:"dec", eq:"Ni(OH)2(s) -> NiO(s) + H2O(l)", p:"مسألة 23"},
  {id:"d5", t:"dec", eq:"2NaHCO3(s) -> Na2CO3(s) + H2O(l) + CO2(g)", p:"مسألة 24"},
  {id:"d6", t:"dec", eq:"MgBr2(s) -> Mg(s) + Br2(l)", p:"س 85"},
  {id:"d7", t:"dec", eq:"2CoO(s) -> 2Co(s) + O2(g)", p:"س 85"},
  {id:"d8", t:"dec", eq:"BaCO3(s) -> BaO(s) + CO2(g)", p:"س 85"},
  {id:"d9", t:"dec", eq:"2OF2(g) -> O2(g) + 2F2(g)", p:"س 76"},
  /* إحلال بسيط */
  {id:"r1", t:"sr", eq:"2Li(s) + 2H2O(l) -> 2LiOH(aq) + H2(g)", p:"ص 127"},
  {id:"r2", t:"sr", eq:"Cu(s) + 2AgNO3(aq) -> Cu(NO3)2(aq) + 2Ag(s)", p:"ص 127"},
  {id:"r3", t:"sr", eq:"F2(g) + 2NaBr(aq) -> 2NaF(aq) + Br2(l)", p:"ص 128"},
  {id:"r4", t:"sr", eq:"Fe(s) + CuSO4(aq) -> FeSO4(aq) + Cu(s)", p:"مثال 4-2"},
  {id:"r5", t:"sr", eq:"3Mg(s) + 2AlCl3(aq) -> 3MgCl2(aq) + 2Al(s)", p:"مثال 4-2"},
  {id:"r6", t:"sr", eq:"Zn(s) + NiCl2(aq) -> ZnCl2(aq) + Ni(s)", p:"مسألة 25"},
  {id:"r7", t:"sr", eq:"2Al(s) + 3Pb(NO3)2(aq) -> 2Al(NO3)3(aq) + 3Pb(s)", p:"مسألة 28"},
  {id:"r8", t:"sr", eq:"3Ni(s) + 2AuBr3(aq) -> 3NiBr2(aq) + 2Au(s)", p:"س 38"},
  {id:"r9", t:"sr", eq:"Mg(s) + 2AgNO3(aq) -> Mg(NO3)2(aq) + 2Ag(s)", p:"س 86"},
  {id:"r10",t:"sr", eq:"2Na(s) + 2H2O(l) -> 2NaOH(aq) + H2(g)", p:"س 92"},
  {id:"r11",t:"sr", eq:"3Mg(s) + 2FeCl3(aq) -> 3MgCl2(aq) + 2Fe(s)", p:"س 75"},
  {id:"r12",t:"sr", eq:"Ca(s) + CuBr2(aq) -> CaBr2(aq) + Cu(s)", p:"س 86"},
  /* إحلال مزدوج */
  {id:"m1", t:"dr", note:"ماء",  eq:"Ca(OH)2(aq) + 2HCl(aq) -> CaCl2(aq) + 2H2O(l)", p:"ص 130"},
  {id:"m2", t:"dr", note:"راسب", eq:"2NaOH(aq) + CuCl2(aq) -> 2NaCl(aq) + Cu(OH)2(s)", p:"ص 130"},
  {id:"m3", t:"dr", note:"غاز",  eq:"KCN(aq) + HBr(aq) -> KBr(aq) + HCN(g)", p:"ص 131"},
  {id:"m4", t:"dr", note:"راسب", eq:"2Al(NO3)3(aq) + 3H2SO4(aq) -> Al2(SO4)3(s) + 6HNO3(aq)", p:"جدول 4-8"},
  {id:"m5", t:"dr", note:"راسب", eq:"LiI(aq) + AgNO3(aq) -> AgI(s) + LiNO3(aq)", p:"مسألة 29"},
  {id:"m6", t:"dr", note:"راسب", eq:"BaCl2(aq) + K2CO3(aq) -> BaCO3(s) + 2KCl(aq)", p:"مسألة 30"},
  {id:"m7", t:"dr", note:"راسب", eq:"Na2SO4(aq) + Pb(NO3)2(aq) -> PbSO4(s) + 2NaNO3(aq)", p:"مسألة 31"},
  {id:"m8", t:"dr", note:"ماء",  eq:"CH3COOH(aq) + KOH(aq) -> CH3COOK(aq) + H2O(l)", p:"مسألة 32"},
  {id:"m9", t:"dr", note:"ماء",  eq:"H3PO4(aq) + 3KOH(aq) -> K3PO4(aq) + 3H2O(l)", p:"س 93"},
  {id:"m10",t:"dr", note:"ماء",  eq:"HCl(aq) + NH4OH(aq) -> NH4Cl(aq) + H2O(l)", p:"س 93"},
  {id:"m11",t:"dr", note:"غاز",  eq:"HNO3(aq) + KCN(aq) -> KNO3(aq) + HCN(g)", p:"س 93"},
  {id:"m12",t:"dr", note:"ماء",  eq:"2HClO(aq) + Ca(OH)2(aq) -> Ca(ClO)2(aq) + 2H2O(l)", p:"س 93"},
  {id:"m13",t:"dr", note:"راسب", eq:"NaCl(aq) + AgNO3(aq) -> AgCl(s) + NaNO3(aq)", p:"س 95"},
  {id:"m14",t:"dr", note:"راسب", eq:"CuSO4(aq) + Ba(NO3)2(aq) -> BaSO4(s) + Cu(NO3)2(aq)", p:"س 94"},
  {id:"m15",t:"dr", note:"راسب", eq:"MgBr2(aq) + 2AgNO3(aq) -> 2AgBr(s) + Mg(NO3)2(aq)", p:"س 94"},
  {id:"m16",t:"dr", note:"راسب", eq:"Na2S(aq) + Cu(NO3)2(aq) -> CuS(s) + 2NaNO3(aq)", p:"س 97"}
];

/* تنسيق المعادلة: الأرقام داخل الصيغة سفلية، والحالات سفلية، والمعاملات عادية */
function rxnFmt(eq){
  return eq.split(" ").map(function(tok){
    if (tok === "+") return '<span class="op">+</span>';
    if (tok === "->") return '<span class="ar">→</span>';
    if (tok === "-Δ->") return '<span class="ar"><small>Δ</small>→</span>';
    var m = tok.match(/^(\d*)(.*?)(\((?:s|l|g|aq)\))?$/);
    var co = m[1], f = m[2].replace(/(\d+)/g, "<sub>$1</sub>"), st = m[3] ? "<sub class=st>" + m[3] + "</sub>" : "";
    return '<span class="sp">' + (co ? '<b class="co">' + co + '</b>' : "") + f + st + "</span>";
  }).join(" ");
}
function rxnOk(q, t){ return t === q.t || t === q.also; }
function rxnWhy(q){
  var w = RXN_TYPES[q.t].why;
  if (q.also) w = "هذا التفاعل <b>تكوين واحتراق معًا</b>: مادتان اتحدتا وكوّنتا مركبًا واحدًا، وإحداهما الأكسجين O₂.";
  if (q.t === "dr" && q.note) w += " ونتج عنه <b>" + q.note + "</b>.";
  return w;
}
