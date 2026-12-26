/* Calm Family Company: custody schedule math. Runs in the browser, nothing is sent anywhere. */
(function(root){
  var DAY=864e5, YEAR=2027;
  // One letter per night, Monday first. A = the parent who starts the rotation.
  var PATTERNS={
    "223":{name:"2-2-3 rotation",group:"50/50",nights:"AABBAAABBAABBB"},
    "77":{name:"Alternating weeks (7-7)",group:"50/50",nights:"AAAAAAABBBBBBB"},
    "2255":{name:"2-2-5-5 rotation",group:"50/50",nights:"AABBAAAAABBBBB"},
    "3443":{name:"3-4-4-3 rotation",group:"50/50",nights:"AAABBBBAAAABBB"},
    "43":{name:"4-3, same every week",group:"60/40",nights:"AAAABBBAAAABBB"},
    "wkmid":{name:"Alternating weekends + one midweek overnight",group:"70/30",nights:"AABABBAAABAAAA"},
    "everywk":{name:"Every weekend (Friday and Saturday nights)",group:"70/30",nights:"AAAABBAAAAABBA"},
    "alt3":{name:"Alternating weekends, Friday to Monday",group:"80/20",nights:"AAAABBBAAAAAAA"},
    "alt2":{name:"Alternating weekends, Friday to Sunday",group:"85/15",nights:"AAAABBAAAAAAAA"}
  };
  var HOLIDAYS=[
    ["New Year's Day","2027-01-01",1],["Easter Sunday","2027-03-28",1],["Mother's Day","2027-05-09",1],
    ["Memorial Day","2027-05-31",1],["Father's Day","2027-06-20",1],["Independence Day","2027-07-04",1],
    ["Labor Day","2027-09-06",1],["Halloween","2027-10-31",1],["Thanksgiving (Thu to Sun nights)","2027-11-25",4],
    ["Christmas Eve","2027-12-24",1],["Christmas Day","2027-12-25",1],["New Year's Eve","2027-12-31",1]
  ];
  function idx(iso){var p=iso.split("-");return Math.round((Date.UTC(+p[0],p[1]-1,+p[2])-Date.UTC(YEAR,0,1))/DAY);}
  function flip(s){return s.replace(/[AB]/g,function(c){return c==="A"?"B":"A";});}
  function build(o){
    var pat=o.first==="B"?flip(o.nights):o.nights, start=idx(o.start), out=[], i, len=pat.length;
    for(i=0;i<365;i++) out.push(pat[(((i-start)%len)+len)%len]);
    function put(from,n,who){for(var k=0;k<n;k++){var j=from+k;if(j>=0&&j<365)out[j]=who;}}
    (o.blocks||[]).forEach(function(b){put(idx(b.start),b.nights,b.who);});
    HOLIDAYS.forEach(function(h,n){var w=(o.holidays||"")[n];if(w==="A"||w==="B")put(idx(h[1]),h[2],w);});
    return out;
  }
  function stats(n){
    var a=0,sw=0,run=0,longA=0,longB=0,months=[],i,d;
    for(i=0;i<12;i++)months.push({A:0,B:0});
    for(i=0;i<n.length;i++){
      d=new Date(Date.UTC(YEAR,0,1+i)); months[d.getUTCMonth()][n[i]]++;
      if(n[i]==="A")a++;
      if(i&&n[i]!==n[i-1]){sw++;run=0;}
      run++; if(n[i]==="A")longA=Math.max(longA,run);else longB=Math.max(longB,run);
    }
    return {A:a,B:n.length-a,pctA:a/n.length*100,pctB:(n.length-a)/n.length*100,exchanges:sw,longA:longA,longB:longB,months:months};
  }
  var api={YEAR:YEAR,PATTERNS:PATTERNS,HOLIDAYS:HOLIDAYS,build:build,stats:stats,flip:flip,idx:idx};
  if(typeof module!=="undefined"&&module.exports)module.exports=api; else root.CFCustody=api;
})(this);
