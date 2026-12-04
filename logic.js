// 計算ロジック（画面から独立。自動テスト対象）
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const cellOf=(p,r,s)=>p.cells[r+"_"+s]||{s:0};
const gidOf=(p,r)=>(p.groups||[]).some(g=>g.id===r.gid)?r.gid:"";
function prog(p,gid){let t=0,d=0;for(const r of p.rows){if(gid!==undefined&&gidOf(p,r)!==gid)continue;for(const s of p.steps){const c=cellOf(p,r.id,s.id);if(c.s===5)continue;t++;if(c.s===3)d++}}return t?Math.round(d/t*100):null}
const late=c=>c.s!==3&&c.s!==5&&!!c.plan&&c.plan<today();
function status(p){if(p.manual)return p.manual;const g=prog(p);if(g===100)return"完了";let any=false;for(const k in p.cells){if(p.cells[k].s===2||p.cells[k].s===3)any=true}return any?"施工中":"着工前"}

if(typeof module!=="undefined")module.exports={today,cellOf,gidOf,prog,late,status};
