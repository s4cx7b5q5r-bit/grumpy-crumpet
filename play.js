'use strict';
window.createCrumpetPlay = function (g) {
  const {Group, Mesh, InstancedMesh, CanvasTexture, PlaneGeometry, Shape, ShapeGeometry, BoxGeometry, SphereGeometry, CylinderGeometry, TorusGeometry,
    MeshBasicMaterial, V, scene, snd, tapEl, say, calm} = g;
  const $ = id => document.getElementById(id);
  const icons = {
    cafe:'<path fill="#e65b42" d="M12 29h72v50H12z"/><path fill="#fff0c9" d="M20 39h56v31H20z"/><path fill="#ea5441" d="M7 30 19 12h58l12 18v6q-8 11-16 0-8 11-16 0-9 11-18 0-8 11-16 0-8 11-16 0Z"/><path fill="#fff6dd" d="M23 30l7-18h9l-1 18v6q-8 11-15 0zm34 0-1-18h10l7 18v6q-8 11-16 0Z"/><path fill="#54babb" d="M32 48h26v10a13 12 0 1 1-26 0z"/><circle fill="none" stroke="#54babb" stroke-width="5" cx="60" cy="56" r="7"/><rect x="8" y="70" width="80" height="10" rx="4" fill="#99582b"/>',
    wash:'<rect x="16" y="8" width="64" height="80" rx="10" fill="#5b99bc"/><rect x="16" y="8" width="64" height="19" rx="7" fill="#bfe6eb"/><circle cx="48" cy="54" r="24" fill="white"/><circle cx="48" cy="54" r="19" fill="#346688"/><path fill="#ffb743" d="M44 36h13v20L44 68Q31 70 36 58l8-6Z"/><circle cx="66" cy="18" r="5" fill="#ec7952"/><path stroke="#4887ac" stroke-width="5" d="M24 18h21"/>',
    camp:'<circle cx="69" cy="22" r="14" fill="#ffcc48"/><path fill="#288a71" d="M5 67 22 20l19 47zm49 0 21-33 17 33z"/><path fill="#f9ac3a" d="M5 80 40 24h17l34 56z"/><path fill="#e16a35" d="M40 24h17l34 56H73Z"/><path fill="#694551" d="m40 38 18 42H18Z"/><path stroke="#704533" stroke-width="5" d="m32 13 9 14 9-14"/>',
    fort:'<g stroke="#794346" stroke-width="2"><rect x="8" y="59" width="80" height="21" rx="10" fill="#469f9f"/><rect x="13" y="39" width="68" height="22" rx="9" fill="#f9bc4b"/><rect x="19" y="18" width="60" height="22" rx="10" fill="#da796e" transform="rotate(-9 49 29)"/></g><path stroke="#fff5c7" stroke-width="4" d="M25 50h44M20 70h54"/>',
    serve:'<path fill="#4ea083" d="M6 48 22 31l18 18 36-36 15 16-52 53z"/>',
    clear:'<path fill="none" stroke="#b34d39" stroke-width="11" d="M24 31a29 29 0 1 1-2 33"/><path fill="#b34d39" d="M9 12 47 45H9Z"/>',
    lamp:'<path stroke="#694335" stroke-width="6" fill="none" d="M32 27Q45-5 64 27"/><rect x="25" y="27" width="46" height="49" rx="12" fill="#ffcb41"/><path stroke="#31655b" stroke-width="9" d="M22 27h52M19 78h58"/><path fill="white" d="M48 33 54 48 68 52 54 56 48 71 42 56 28 52 42 48Z"/>',
    moon:'<path fill="#6651a2" d="M69 11A41 41 0 1 0 84 69 38 38 0 0 1 69 11"/><path fill="#eda328" d="m70 23 5 13 13 4-13 5-5 14-5-14-14-5 14-4Z"/>',
    roof:'<path fill="#318c88" d="M3 51 48 11 93 51 84 62 48 34 12 62Z"/><path fill="#f2a441" d="M18 59 48 36 78 59v23H18z"/><path fill="#7d4941" d="M38 82V57h20v25"/>',
    tumble:'<path fill="#ec8547" d="m10 45 22-2-9-30 23 17 15-21 1 26 28-7-18 22 16 13-26-2-8 26-11-19-26 11 10-21Z"/><circle cx="49" cy="49" r="11" fill="#ffe8a2"/>',
    heart:'<path fill="#e65b60" d="M48 84 14 51C-10 21 29-4 48 23 68-4 107 21 82 51Z"/>',
    paw:'<g fill="#7b4935"><ellipse cx="48" cy="64" rx="27" ry="20"/><circle cx="16" cy="40" r="10"/><circle cx="36" cy="21" r="11"/><circle cx="61" cy="21" r="11"/><circle cx="80" cy="40" r="10"/></g>'
  };
  const shades=['#f06e53','#399bae','#e6a22e'];
  for(let i=0;i<3;i++){
    icons['sock'+i]='<path fill="'+shades[i]+'" d="M43 12h30v45L42 83Q10 92 14 65l29-21z"/><path stroke="white" stroke-width="7" d="M43 21h30"/>'+['<circle cx="55" cy="43" r="8" fill="white"/>','<path stroke="white" stroke-width="6" d="M43 32h30M43 44h30"/>','<path fill="white" d="m57 28 5 10 11 1-9 7 2 11-9-6-9 6 2-11-9-7 11-1Z"/>'][i];
    icons['pad'+i]='<rect x="6" y="22" width="84" height="52" rx="19" fill="'+shades[i]+'"/><rect x="13" y="29" width="70" height="38" rx="14" fill="none" stroke="#fff4d9" stroke-width="3" stroke-dasharray="4 3"/>'+[0,1,2].slice(0,i+1).map(j=>'<circle cx="'+(48-i*10+j*20)+'" cy="48" r="6" fill="white"/>').join('');
  }
  function image(k){
    if(!icons[k])return g.imgEl('p_'+k);
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 96 96');svg.setAttribute('aria-hidden','true');svg.innerHTML=icons[k];return svg;
  }
  function button(host,id,title,key,fn){
    const b=document.createElement('button');b.id=id;b.setAttribute('aria-label',title);b.append(image(key));host.append(b);
    tapEl(b,()=>{if(b.isConnected){g.active();fn()}});return b;
  }
  const labels={cafe:'Crumpet’s café',wash:'Laundry day',camp:'Camp in the garden',fort:'Cushion fort'};
  const strip=$('playTray'), cue=$('playCue'), marker=$('playHint');
  let state=null, claim=null, hintTime=0, later=0,off=0;
  const bulk={cafe:[[0,2.9,2.2]],wash:[[.45,2.9,1.85],[2.13,.65,1.7]],fort:[[-2.6,1.16,1.8],[2.6,1.16,1.8]],camp:[[0,-.2,4.1],[0,4.5,3.1,'view'],[2.55,2.65,1.6]]};
  function solids(p){
    if(!claim)return null;
    return claim.guest!==p?claim.list:claim.open?null:claim.list.filter(b=>!b[3]);
  }
  function hint(k,x=.5,y=.25){
    marker.replaceChildren(image(k));marker.style.left=x*100+'%';marker.style.top=y*100+'%';
    marker.hidden=false;hintTime=1.1;
    if(!calm&&marker.animate)marker.animate([{transform:'translate(-50%,-30%) scale(.7)'},{transform:'translate(-50%,-50%)'}],{duration:250});
  }
  function menu(host){
    for(const k of Object.keys(labels)){
      let b=button(host,'play-'+k,labels[k],k,()=>g.start(k));b.className='choice';
    }
  }
  function pulse(b){
    if(!calm&&b?.animate)b.animate([{transform:'scale(1)'},{transform:'scale(1.13)'},{transform:'scale(1)'}],500);
  }
  function step(dt){
    if(hintTime>0&&(hintTime-=dt)<=0)marker.hidden=true;
    later-=dt;
    if(state){state.time+=dt;state.animate?.(dt);return}
    if(later>0||!g.canHint()){off=0;return}
    const h=g.head();
    off=h.x<0||h.x>innerWidth||h.y<0||h.y>innerHeight?off+dt:0;
    if(off>1.3){hint('paw',Math.max(.22,Math.min(.78,h.x/innerWidth)),Math.max(.22,Math.min(.72,h.y/innerHeight)));later=6;off=0}
  }
  function close(){
    claim=null;
    const s=state;if(!s)return;
    state=null;scene.remove(s.root);for(const o of s.owned)o.dispose();
    strip.replaceChildren();cue.replaceChildren();document.body.classList.remove('atPlay');
    if(s.guest?.name==='visitor'){s.guest.M.x.jaw.t=0;s.guest.end()}
    g.reset(s.chef);
  }
  function select(s,k){
    if(s!==state)return;
    s.action=k;s.idle=0;snd.pop();pulse($('do-'+k));
  }
  function controls(s,list){
    strip.replaceChildren();
    for(const [k,title] of list)button(strip,'do-'+k,title,k,()=>select(s,k));
    const x=button(strip,'leavePlay','Finish playing','clear',g.finish);
    x.innerHTML='<svg viewBox="0 0 96 96"><path stroke="#b34d39" stroke-linecap="round" stroke-width="13" d="M26 26 70 70M26 70 70 26"/></svg>';
  }
  function show(k,count){
    cue.replaceChildren();if(k)cue.append(image(k));
    for(let i=0;i<count;i++)cue.append(document.createElement('i'));
  }
  function count(n){if(n>0&&n<=10){say('n'+n,3);snd.ding((n-1)%5)}}
  function parts(s){
    const own=o=>(s.owned.add(o),o);
    const materials=new Map(),sphere=own(new SphereGeometry(1,20,14));
    const garden=s.key==='camp';
    function paint(colour,kind,extra){
      const key=kind+colour;
      if(!materials.has(key))materials.set(key,own(kind===true?new MeshBasicMaterial({color:colour}):g.stuff(kind||'enamel',colour,{dull:garden,...extra})));
      return materials.get(key)
    }
    function repeat(p,geometry,c,kind,n,place){
      const batch=own(new InstancedMesh(own(geometry),paint(c,kind),n)),part=new Group();
      for(let i=0;i<n;i++){place(part,i);part.updateMatrix();batch.setMatrixAt(i,part.matrix)}
      batch.receiveShadow=true;p.add(batch);
    }
    let soot=null;
    function shade(p,x,z,w,d,strength=.5){
      if(!soot){
        const map=texture(ctx=>{
          const f=ctx.createRadialGradient(64,64,0,64,64,64);
          f.addColorStop(0,'rgba(255,255,255,1)');f.addColorStop(.55,'rgba(255,255,255,.72)');f.addColorStop(1,'rgba(255,255,255,0)');
          ctx.fillStyle=f;ctx.fillRect(0,0,128,128)
        });
        soot={geometry:own(new PlaneGeometry(1,1)),material:n=>own(new MeshBasicMaterial({color:0x1b100a,map,transparent:true,opacity:n,depthWrite:false}))};
      }
      const o=put(p,new Mesh(soot.geometry,soot.material(strength)),x,garden?.04:.15,z);
      o.rotation.x=-Math.PI/2;o.scale.set(w,d,1);o.renderOrder=1;return o
    }
    function texture(draw){
      const c=document.createElement('canvas');c.width=c.height=128;
      draw(c.getContext('2d'));return own(new CanvasTexture(c))
    }
    function put(p,o,x,y,z){o.position.set(x,y,z);p.add(o);return o}
    function mesh(p,geometry,colour,x,y,z,kind){
      const o=put(p,new Mesh(own(geometry),paint(colour,kind)),x,y,z);o.castShadow=o.receiveShadow=kind!==true;return o;
    }
    function ball(p,c,x,y,z,a,b=a,d=a,kind){
      const o=mesh(p,sphere,c,x,y,z,kind);o.scale.set(a,b,d);return o
    }
    // a box with its edges rounded off, as real ones are
    function rounded(w,h,d,r=.05){
      r=Math.min(r,w/2,h/2,d/2);
      const geom=new BoxGeometry(w,h,d,6,6,6),p=geom.attributes.position,n=geom.attributes.normal;
      for(let i=0;i<p.count;i++){
        const v=[p.getX(i),p.getY(i),p.getZ(i)],half=[w/2,h/2,d/2],core=[0,0,0],out=[0,0,0];
        for(let k=0;k<3;k++){
          const step=Math.round((v[k]/half[k]+1)*3),at=[-half[k],-half[k]+r*.35,-half[k]+r,0,half[k]-r,half[k]-r*.35,half[k]][step];
          core[k]=Math.max(-half[k]+r,Math.min(half[k]-r,at));out[k]=at-core[k]
        }
        const l=Math.hypot(...out);
        if(l>1e-6){const u=out.map(q=>q/l);p.setXYZ(i,core[0]+u[0]*r,core[1]+u[1]*r,core[2]+u[2]*r);n.setXYZ(i,...u)}
        else p.setXYZ(i,...core)
      }
      return geom
    }
    const box=(p,c,x,y,z,w,h,d,kind,r)=>mesh(p,rounded(w,h,d,r),c,x,y,z,kind);
    const tube=(p,c,x,y,z,r,h,kind)=>mesh(p,new CylinderGeometry(r,r,h,32),c,x,y,z,kind);
    // a turned disc: the same as a tube, with a soft rim
    function disc(p,c,x,y,z,r,h,kind){
      const o=mesh(p,sphere,c,x,y,z,kind);o.geometry=own(new SphereGeometry(1,40,16));
      const v=o.geometry.attributes.position,e=Math.min(h/2,.07);
      for(let i=0;i<v.count;i++){
        const q=Math.hypot(v.getX(i),v.getZ(i))||1e-6,t=Math.atan2(v.getY(i),q),flat=Math.abs(t)>1.0;
        const R=flat?(r-e)*Math.min(1,(Math.PI/2-Math.abs(t))/.5708):r-e+e*Math.cos(t*1.5708),Y=flat?Math.sign(t)*h/2:(h/2-e)*Math.sign(Math.round(t*20))+e*Math.sin(t*1.5708);
        v.setXYZ(i,v.getX(i)/q*R,Y,v.getZ(i)/q*R)
      }
      o.geometry.computeVertexNormals();return o
    }
    function cushion(p,c,x,y,z,w=2.3){
      const geom=new SphereGeometry(1,44,22),a=geom.attributes.position;
      const curve=v=>Math.sign(v)*Math.pow(Math.abs(v),.49);
      for(let i=0;i<a.count;i++){
        // plump in the middle, pinched at the seam, dimpled by the button
        const q=Math.hypot(a.getX(i),a.getZ(i))||1e-6,cx=a.getX(i)/q,cz=a.getZ(i)/q,r=Math.pow(Math.min(1,q),.72);
        const ruck=1+.035*Math.sin(Math.atan2(cz,cx)*14)*r*r*(1-r)*4;
        const y=Math.sign(a.getY(i))*(.41*Math.pow(Math.max(0,1-r**3.4),.58)*ruck-.055*Math.exp(-r*r*26));
        a.setXYZ(i,curve(cx)*r*w/2,y,curve(cz)*r*.76)
      }
      geom.computeVertexNormals();return mesh(p,geom,c,x,y,z,'knit')
    }
    return {put,mesh,ball,box,tube,disc,cushion,repeat,texture,paint,shade,group:(p,x,y,z)=>put(p,new Group(),x,y,z)};
  }
  function* serve(s,k){
    const {food,order}=s;
    if(k==='clear'){food.clear();s.meal=[];show(order);snd.swish();return}
    if(k!=='serve'){
      if(s.meal.length===3){food.clear();s.meal=[]}
      const m=g.prop(k),scale=1.35/Math.max(...g.size(k));m.scale.setScalar(scale);
      if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
      const bounds=m.geometry.boundingBox,y=(s.meal.length?s.top:0)-bounds.min.y*scale;
      s.top=y+bounds.max.y*scale;
      m.position.set((s.meal.length-1)*.1,y,0);food.add(m);s.meal.push(k);show(order,s.meal.length);say('o_'+k,2);
      for(let i=0;i<10;i++){m.position.y=y+(calm?0:.65*(1-i/9)**2);yield 1/60}return
    }
    if(!s.meal.length){yield*serve(s,order)}
    const friend=s.guest?.name==='visitor'&&s.guest.vis&&Math.abs(s.guest.x-s.root.position.x)<4.6?s.guest:null;
    const match=s.meal.includes(order),pet=friend?friend.M:g.cat();
    const target=friend?friend.headP(0,0,.75):g.mouth();
    const here=food.position.clone(),to=s.root.worldToLocal(target.clone());
    for(let i=0;i<24;i++){let u=i/23;food.position.lerpVectors(here,to,u);food.position.y+=.6*Math.sin(Math.PI*u);food.scale.setScalar(1-.93*u);yield 1/60}
    food.clear();food.position.copy(here);food.scale.setScalar(1);
    for(let i=0;i<4;i++){pet.x.jaw.t=i%2?0:.46;if(!(i%2))snd.munch();yield .13}
    if(match){snd.sparkle();hint('heart');g.happy()}else{snd.chirp();pet.x.hr.kick(5)}
    if(friend){friend.love=1;g.cat().x.ear.kick(4);friend.dog?snd.snort(.6):snd.squeak(1.15,.45)}
    else yield*g.lick();
    s.meal=[];s.order=g.pick(s.options.filter(t=>t!==order));show(s.order);
  }
  function cafe(s,a){
    s.chef=g.chef();
    const root=s.root;
    const t=a.group(root,0,0,2.9);a.shade(t,0,0,3.7,3.7);
    a.disc(t,0xa5683f,0,.18,0,.9,.2,'wood');a.tube(t,0xa5683f,0,.62,0,.22,.9,'post');a.ball(t,0xa5683f,0,.5,0,.34,.15,.34,'wood');
    a.disc(t,0xa5683f,0,1.08,0,1.55,.21,'wood');
    a.paint(0xfff1d8,'canvas',{check:0xd6614d,every:2.6});
    a.disc(t,0xfff1d8,0,1.21,0,1.6,.1,'canvas');
    const trim=new SphereGeometry(1,16,12);
    [0xd75f4a,0xfdf1cd].forEach((c,j)=>a.repeat(t,trim,c,'sock',10,(o,i)=>{
      const v=(2*i+j)*Math.PI/10;
      o.position.set(1.49*Math.sin(v),1.11,1.49*Math.cos(v));o.scale.set(.256,.2,.22);o.rotation.y=v
    }));
    a.disc(t,0x7cafb1,0,1.29,0,1.02,.1,'china');a.disc(t,0xfff9e9,0,1.345,0,.95,.1,'china');
    s.food=a.group(root,0,1.4,2.9);s.meal=[];
    s.options=['crumpet','egg','broc','banana'];s.order=g.pick(s.options);
    controls(s,[[s.options[0],'Crumpet'],['egg','Egg'],['broc','Broccoli'],['banana','Banana'],['serve','Serve the plate'],['clear','Clear the plate']]);
    show(s.order);s.react=k=>serve(s,k);
  }
  function laundry(s,a){
    const tub=a.group(s.root,.45,0,2.9),socks=[];
    const washer=a.group(s.root,2.13,0,.65);
    a.shade(washer,0,0,2.9,2.6,.55);a.shade(tub,0,0,3.2,3.2);
    a.box(washer,0x79b4c3,0,1.15,0,1.65,2.24,1.46,'enamel',.11);
    a.box(washer,0xfbf4dd,0,1.95,.72,1.52,.37,.1,'enamel',.045);
    a.box(washer,0x427990,-.32,1.95,.765,.64,.14,.06,'china',.03);
    a.ball(washer,0xf77e64,.51,1.95,.78,.12,.12,.06,'china');
    const wheel=a.group(washer,0,.94,.78);
    a.mesh(wheel,new TorusGeometry(.59,.083,10,36),0xfff5de,0,0,.0);
    a.ball(wheel,0x245270,0,0,0,.56,.56,.09,'china');
    for(let i=0;i<3;i++)a.ball(wheel,shades[i],.25*Math.cos(i*2.094),.25*Math.sin(i*2.094),.055,.19,.16,.06,'sock');
    s.spin=0;
    const side=new CylinderGeometry(1.08,1.02,1,40,1,true);
    a.mesh(tub,side,0xc89560,0,.62,0,'wicker');a.mesh(tub,side,0x9a6a3d,0,.62,0,'wicker').scale.x=-.985;
    a.tube(tub,0x855034,0,.2,0,1.0,.12,'wicker');
    a.repeat(tub,new TorusGeometry(1.06,.082,10,44),0xe2b477,'wicker',6,(o,i)=>{o.position.y=.2+i*.185;o.rotation.x=Math.PI/2;o.scale.setScalar(i===5?1.045:1)});
    a.repeat(tub,new CylinderGeometry(.05,.05,.97,10),0xb27a44,'post',12,(o,i)=>{
      const v=i*Math.PI/6;o.position.set(1.085*Math.sin(v),.64,1.085*Math.cos(v))
    });
    const post=a.group(s.root,0,0,-1.5);
    for(const x of [-2.68,2.68]){a.tube(post,0xba7650,x,2.72,0,.08,5.44,'post');a.ball(post,0xba7650,x,5.48,0,.13,.13,.13,'wood');a.disc(post,0xba7650,x,.2,0,.3,.12,'wood');a.shade(post,x,0,1.1,1.1,.4)}
    a.box(post,0xfff3d6,0,5.24,0,5.4,.045,.045,'canvas',.02);
    for(let j=0;j<6;j++){
      const sock=a.group(s.root,0,0,0);
      socks.push(sock);a.tube(sock,shades[j%3],0,-.47,0,.215,.96,'sock');
      a.ball(sock,shades[j%3],-.14,-.94,0,.38,.215,.235,'sock');a.ball(sock,0xfff4d6,-.4,-.95,0,.15,.165,.18,'sock');a.disc(sock,0xfff4d6,0,-.08,0,.25,.17,'sock');
      if(j%3===1)for(let z of [-.32,-.52])a.tube(sock,0xfff4d6,0,z,0,.221,.085,'sock');
      else if(j%3===0)a.ball(sock,0xfff4d6,0,-.48,.2,.1,.1,.04,'sock');
      else for(let i=0;i<3;i++)a.box(sock,0xfff4d6,0,-.45,.21,.32,.07,.04,'sock',.02).rotation.z=i*Math.PI/3;
      sock.visible=false;
    }
    let order=[],done=0;
    function next(){s.match=order.pop();show('sock'+s.match,done)}
    function reset(first){
      for(const t of socks)t.visible=false;done=0;
      order=[0,1,2].sort(()=>Math.random()-.5);
      if(first!==undefined)order.push(...order.splice(order.indexOf(first),1));
      next()
    }
    reset();controls(s,[['sock0','Spotted sock'],['sock1','Striped sock'],['sock2','Star sock'],['clear','Wash again']]);
    s.animate=dt=>{if(s.spin>0){s.spin-=dt;wheel.rotation.z+=dt*(calm?.3:4)*Math.min(s.spin,1)}if(!calm)for(let i=0;i<6;i++)socks[i].rotation.z=.1*Math.sin(s.time*3+i)};
    s.react=function*(k){
      s.spin=2.3;if(k==='clear'){reset();snd.splash(.5);return}
      if(done===3)reset(+k.slice(-1));
      const j=+k.slice(-1),match=j===s.match;
      if(socks[j].visible){snd.bubble();pulse($('do-sock'+s.match));return}
      for(let i=0;i<(match?2:1);i++){
        let o=socks[j+i*3];o.visible=true;
        let x=(j-1)*1.76+(i?.33:-.33);
        for(let f=0;f<24;f++){const u=f/23;o.position.set(.45*(1-u)+x*u,1.3+3.94*u+(calm?0:1)*Math.sin(Math.PI*u),2.9-4.4*u);yield 1/60}
        if(!match){
          if(s.guest?.name==='visitor'&&s.guest.vis){
            for(let f=0;f<20;f++){
              const u=f/19,t=s.root.worldToLocal(s.guest.headP(0,0,.58).clone());
              o.position.set(x+(t.x-x)*u,5.24+(t.y+.66-5.24)*u,-1.5+(t.z+1.5)*u);yield 1/60
            }
            s.guest.M.x.ear.kick(5);snd.boop(1);yield .65;
            o.visible=false;pulse($('do-sock'+s.match));return
          }
          snd.squeak(1,.5);g.cat().x.hr.kick(4);for(let f=0;f<18;f++){const u=f/17;o.position.set(x*(1-u)+.45*u,5.24-4*u*u,-1.5+4.4*u);yield 1/60}o.visible=false;snd.flump(.5);return}
        snd.pop()
      }
      count(++done);if(done===3){show('heart',3);g.happy();snd.sparkle();yield .5;yield*g.sneeze()}else next()
    }
  }
  function shelter(s,a,camp){
    const root=s.root,pads=[],lights=[];
    let roof=null,lamp,glow,on=true;
    function canopy(){
      const frame=a.group(root,0,0,-.15);
      for(const sign of [-1,1]){
        const panel=a.box(frame,camp?(sign<0?0x479f91:0x368377):0xf4bf70,sign*1.65,3.66,0,4.51,.14,4.8,camp?'canvas':'knit',.07);panel.rotation.z=-sign*.75;
        const edge=a.box(frame,0xffdaa0,sign*1.65,3.66,2.4,4.55,.17,.14,'wood',.05);edge.rotation.z=-sign*.75;
        for(const z of [-2.35,2.35])a.tube(frame,0xa5683f,sign*3.27,1.1,z,.085,2.2,'post');
        if(camp)a.box(frame,0x36746a,sign*3.28,1.05,0,.055,2.1,4.6,'canvas',.02);
      }
      if(camp){
        const outline=new Shape();
        outline.moveTo(-3.27,0);outline.lineTo(3.27,0);outline.lineTo(3.27,2.13);
        outline.lineTo(0,5.18);outline.lineTo(-3.27,2.13);outline.closePath();
        a.mesh(frame,new ShapeGeometry(outline),0x32655e,0,0,-2.38,'canvas');
      }
      a.box(frame,0xffdaa0,0,5.2,0,.17,.17,5.05,'wood',.06);
      for(let i=-2;i<=2;i++){
        const flag=a.mesh(frame,new CylinderGeometry(.29,.015,.49,3),[0xff745e,0xffc644,0x70c4be][(i+2)%3],i*.87,4.84-.79*Math.abs(i),2.5,'canvas');flag.scale.z=.22
      }
      return frame
    }
    if(camp){
      roof=canopy();
      const base=a.group(root,2.55,0,2.65);
      a.shade(base,0,0,1.9,1.9);a.disc(base,0x663f32,0,.15,0,.48,.26);
      lamp=a.mesh(base,new CylinderGeometry(.34,.34,.84,24),0xffd65b,0,.67,0,true);
      a.disc(base,0x53362d,0,1.16,0,.44,.17);for(let i=0;i<4;i++)a.tube(base,0x53362d,.36*Math.cos(i*1.571+.785),.67,.36*Math.sin(i*1.571+.785),.025,.9);
      a.mesh(base,new TorusGeometry(.27,.047,8,20),0x664130,0,1.42,0);
      const soft=a.texture(ctx=>{
        const fade=ctx.createRadialGradient(64,64,0,64,64,64);
        fade.addColorStop(0,'white');fade.addColorStop(.42,'rgba(255,255,255,.56)');fade.addColorStop(1,'rgba(255,255,255,0)');
        ctx.fillStyle=fade;ctx.fillRect(0,0,128,128)
      });
      glow=a.group(base,0,0,0);
      const pool=a.mesh(glow,new PlaneGeometry(3.5,3),0xffc044,0,.07,0,true);
      pool.rotation.x=-Math.PI/2;
      const halo=a.mesh(glow,new PlaneGeometry(1.9,1.9),0xffe18a,0,.7,.36,true);
      for(const o of [pool,halo])Object.assign(o.material,{map:soft,transparent:true,opacity:o===pool?.56:.38,depthWrite:false});
      const mote=new SphereGeometry(.059,8,6);
      for(let i=0;i<9;i++)lights.push(a.mesh(root,mote,0xffeb86,0,0,0,true));
    }
    function drop(){
      for(const p of pads)p.visible=false;
      if(!camp&&roof){roof.visible=false;s.roofOn=false}
      show(null);snd.flump(.65)
    }
    function filled(){return pads.filter(o=>o.visible).length}
    s.animate=()=>{
      if(camp)for(let i=0;i<lights.length;i++){
        const o=lights[i],t=s.time*(calm?.12:.78);
        o.visible=on;o.position.set(2.8*Math.sin(t*.65+i*1.8),2.6+1.34*Math.sin(t+i*1.87),2.5+.4*Math.cos(i+t));
      }
    };
    const options=[['pad0','Red cushion'],['pad1','Blue cushion'],['pad2','Yellow cushion']];
    controls(s,camp?[...options,['lamp','Lantern'],['moon','Snuggle down'],['clear','Start again']]:[...options,['roof','Blanket roof'],['tumble','Tumble down'],['clear','Start again']]);
    show(camp?'lamp':'pad0');
    function add(j){
      const i=filled(),side=i%2?1:-1,row=Math.floor(i/2);
      let p=pads[i];
      if(!p){p=a.cushion(root,shades[j],0,0,0,camp?1.85:2.45);pads.push(p);
        const trim=a.mesh(p,new TorusGeometry(1,.026,6,48),0xffe6b8,0,0,0,'sock');trim.rotation.x=Math.PI/2;
        const v=trim.geometry.attributes.position;
        for(let l=0;l<v.count;l++){
          let x=v.getX(l),y=v.getY(l),r=Math.hypot(x,y);
          const f=t=>Math.sign(t)*Math.pow(Math.abs(t),.49);
          v.setXYZ(l,r*f(x/r)*(camp?.94:1.24),r*f(y/r)*.77,v.getZ(l));
        }
        trim.geometry.computeVertexNormals();
        a.ball(p,0xffe6b8,0,.365,0,.1,.035,.1,'sock');
        p.add(p.under=a.shade(root,0,0,camp?2.7:3.3,2.4,.5))}
      p.visible=true;p.material=a.paint(shades[j],'knit');p.under.visible=camp?row!==2:row===0;p.under.position.y=camp?-.34:-.25;
      if(camp){p.position.set(side*(row===0?1.05:2.05),.38+(row===2?.72:0),row===0?2.26:.3);p.rotation.y=side*(row===0?.08:.22)}
      else{p.position.set(side*2.6,.4+row*.77,1.16);p.rotation.y=side*1.1+Math.sin(i)*.14}
      p.rotation.z=0;
    }
    s.react=function*(k){
      if(k==='clear'){drop();g.cat().setPose('sit');return}
      if(k.startsWith('pad')){
        if(filled()===6){if(!camp){yield*s.react('roof');return}drop()}
        add(+k.slice(-1));const n=filled();count(n);show(n===6?(camp?'moon':'roof'):null,n);
        const p=pads[n-1],y=p.position.y;
        for(let i=0;i<16;i++){p.position.y=y+(calm?0:1.2)*(1-(i/15)**2);yield 1/60}
        snd.flump(.55);return
      }
      if(k==='lamp'){on=!on;lamp.material.color.set(on?0xffd65b:0x746053);glow.visible=on;snd.click();show(on?'moon':'lamp');return}
      if(k==='moon'){
        if(!filled())add(1);
        g.cat().setPose('sleep');snd.snore();show('moon');yield 1.55;
        if(s.guest?.vis&&s.guest.name==='visitor'){s.guest.M.x.ear.kick(5);s.guest.dog?snd.snort():snd.squeak(1,.4)}
        yield 1;g.cat().setPose('sit');snd.chirp();hint('heart');g.happy();return
      }
      if(k==='roof'){
        while(filled()<6){add(filled()%3);snd.flump(.4);yield .14}
        if(!roof)roof=canopy();roof.visible=true;s.roofOn=true;snd.sparkle();show('tumble');g.happy();return
      }
      if(k==='tumble'){
        if(!filled())yield*s.react('roof');
        if(roof)roof.visible=false;
        snd.boing();g.cat().x.ear.kick(5);
        const starts=pads.map(p=>p.position.clone());
        for(let i=0;i<38;i++){
          const u=i/37;
          pads.forEach((p,j)=>{if(!p.visible)return;let side=j%2?1:-1;
            p.position.set(starts[j].x+side*u*.42,Math.max(.4,starts[j].y*(1-u*u)+.4*u*u)+(calm?0:.56)*Math.sin(Math.PI*u),1.16+u*(j-2)*.92);
            p.rotation.z=(calm?0:side*.64)*Math.sin(u*Math.PI)});
          yield 1/60
        }
        snd.flump(.8);yield .3;drop();yield*g.sneeze()
      }
    }
  }
  function* activity(key){
    yield*g.travel(key);
    const root=new Group(),cat=g.cat();
    root.position.copy(cat.pos);root.position.y=0;
    const mine=claim={list:bulk[key].map(([x,z,r,view])=>[root.position.x+x,root.position.z+z,r,view])};
    const inWay=()=>g.friends().some(p=>p.vis&&!p.gone&&p.loc==='floor'&&mine.list.some(([x,z,r])=>Math.hypot(p.x-x,p.z-z)<r-.45));
    for(let t=0;t<2.2&&inWay();t+=.1)yield .1;
    const s=state={root,owned:new Set(),time:0,idle:0,key};
    scene.add(root);const a=parts(s);
    if(key==='cafe')cafe(s,a);else if(key==='wash')laundry(s,a);else shelter(s,a,key==='camp');
    let ask=0;
    function invite(){
      const friend=g.pick(g.friends().filter(p=>p.free()&&p.loc==='floor'&&!p.ride));
      if(!friend)return;
      s.guest=mine.guest=friend;
      friend.set((function*(){
        const seat=key==='fort'?[0,3.3]:key==='wash'?[-2.3,2.25]:key==='camp'?[-1.75,1.05]:[-2.65,1.55];
        if(key==='camp'){yield*friend.walkTo(root.position.x-.6,root.position.z+4.6,{speed:4.5,max:6});mine.open=true}
        yield*friend.walkTo(root.position.x+seat[0],root.position.z+seat[1],{speed:4.5,max:5});
        yield*friend.face_({x:root.position.x,z:root.position.z+3});
        friend.M.setPose('sit');while(state===s)yield .2;
      })(),'visitor')
    }
    invite();
    document.body.classList.add('atPlay');snd.pop();
    while(state===s){
      if(s.action){const k=s.action;s.action=null;yield*s.react(k)}
      else {if(!s.guest&&s.time>ask){ask=s.time+1.5;invite()}yield .1;s.idle+=.1;if(s.idle>6){pulse($('do-'+(s.order||('sock'+s.match)))||strip.firstElementChild);s.idle=0}}
    }
  }
  function touch(x,y){
    const s=state;if(!s)return;
    g.active();
    const head=g.head();
    if(Math.hypot(x-head.x,y-head.y)<Math.min(innerWidth,innerHeight)*.18){g.happy();snd.chirp();hint('heart');return}
    select(s,s.key==='cafe'?(s.meal.length?'serve':s.order):s.key==='wash'?'sock'+s.match:s.key==='camp'?'lamp':s.roofOn?'tumble':'roof');
  }
  return {menu,solids,activity,close,step,hint,touch,get current(){return state?.key},get running(){return !!state}};
};
