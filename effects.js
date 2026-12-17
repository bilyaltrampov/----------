(function(global){
"use strict";

class CountdownFlip{
constructor(root){this.root=root;this.cells=[...root.querySelectorAll("[data-countdown]")];this.cells.forEach(cell=>this.mount(cell))}
mount(cell){const value=cell.dataset.value??cell.textContent.trim();cell.dataset.value=value;cell.innerHTML=`<span class="flip-half top current">${value}</span><span class="flip-half bottom current">${value}</span><span class="flip-half top next">${value}</span><span class="flip-half bottom next">${value}</span>`}
set(cell,value){value=String(value);const old=cell.dataset.value??cell.textContent;if(old===value&&cell.children.length)return;if(!cell.children.length){this.mount(cell);return}cell.dataset.value=value;if(matchMedia("(prefers-reduced-motion:reduce)").matches){cell.querySelectorAll(".flip-half").forEach(x=>x.textContent=value);return}cell.querySelectorAll(".top.next,.bottom.next").forEach(x=>x.textContent=value);const tile=cell.closest(".tile");tile.classList.remove("flipping");void tile.offsetWidth;tile.classList.add("flipping");setTimeout(()=>cell.querySelectorAll(".top.current,.bottom.current").forEach(x=>x.textContent=value),650);setTimeout(()=>tile.classList.remove("flipping"),650)}
update(values){this.cells.forEach(cell=>this.set(cell,values[cell.dataset.countdown]))}
}

class MapCarTour{
constructor({svg,pins,color,clearRoute,namespace}){this.svg=svg;this.pins=pins;this.color=color;this.clearRoute=clearRoute;this.namespace=namespace}
drive(from,to,duration){this.clearRoute();const a=this.pins.find(q=>q.b.dataset.id===from[0]),b=this.pins.find(q=>q.b.dataset.id===to[0]);if(!a||!b)return;const ox=a.x,oy=a.y,ex=b.x,ey=b.y,dx=ex-ox,dy=ey-oy,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len,c1x=ox+dx*.35+nx*len*.12,c1y=oy+dy*.35+ny*len*.12,c2x=ox+dx*.65-nx*len*.12,c2y=oy+dy*.65-ny*len*.12,d=`M${ox} ${oy} C${c1x} ${c1y} ${c2x} ${c2y} ${ex} ${ey}`;const path=document.createElementNS(this.namespace,"path");path.setAttribute("d",d);path.setAttribute("pathLength","1");path.setAttribute("class","tour-route");path.style.stroke=this.color(to[6]);this.svg.appendChild(path);const car=document.createElementNS(this.namespace,"g"),body=document.createElementNS(this.namespace,"g");car.setAttribute("class","tour-car");body.setAttribute("class","tour-car-body");body.innerHTML='<rect class="tour-car-shell" x="-6" y="-3.5" width="12" height="7" rx="2"/><path class="tour-car-window" d="M-3-3.5L-1-6H3L5-3.5"/><circle class="tour-car-wheel" cx="-4" cy="3.7" r="1.7"/><circle class="tour-car-wheel" cx="4" cy="3.7" r="1.7"/>';const motion=document.createElementNS(this.namespace,"animateMotion");motion.setAttribute("dur",matchMedia("(prefers-reduced-motion:reduce)").matches?"0s":duration/1000+"s");motion.setAttribute("repeatCount","1");motion.setAttribute("fill","freeze");motion.setAttribute("rotate","auto");motion.setAttribute("calcMode","spline");motion.setAttribute("keyTimes","0;0.15;0.85;1");motion.setAttribute("keySplines","0.4 0 0.2 1;0.42 0 0.58 1;0.4 0 0.2 1");motion.setAttribute("path",d);car.appendChild(motion);car.appendChild(body);this.svg.appendChild(car)}
}

global.CountdownFlip=CountdownFlip;
global.MapCarTour=MapCarTour;
})(window);
