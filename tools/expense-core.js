/* Calm Family Company: shared expense math, in whole cents. Runs in the browser, nothing is sent anywhere. */
(function(root){
  function shareA(mode,o){
    if(mode==="half")return .5;
    if(mode==="custom")return Math.min(100,Math.max(0,o.pct))/100;
    var t=o.incomeA+o.incomeB; return t>0?o.incomeA/t:null;
  }
  function settle(rows,share){
    var total=0,paidA=0;
    rows.forEach(function(r){var c=Math.round(r.amount*100);total+=c;if(r.paidBy==="A")paidA+=c;});
    var owesA=Math.round(total*share),net=paidA-owesA;
    return {total:total,shareA:owesA,shareB:total-owesA,paidA:paidA,paidB:total-paidA,net:net};
  }
  var api={shareA:shareA,settle:settle};
  if(typeof module!=="undefined"&&module.exports)module.exports=api; else root.CFExpense=api;
})(this);
