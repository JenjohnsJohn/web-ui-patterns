const tabs=[...document.querySelectorAll('[role=tab]')];
function select(index){
  tabs.forEach((tab,i)=>{
    tab.tabIndex=i===index?0:-1;
    tab.setAttribute('aria-selected',String(i===index));
    document.getElementById(tab.getAttribute('aria-controls')).hidden=i!==index;
  });
}
tabs.forEach((tab,i)=>{
  tab.onclick=()=>select(i);
  tab.onkeydown=e=>{
    const next={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
    if(next===undefined)return;
    e.preventDefault();select(next);tabs[next].focus();
  };
});
select(0);
