// Pure worklet-safe geometry shared by the renderer and behavioral tests.
export const DOCK_HEIGHT = 84;
export const DOCK_SPRING = {
  stiffness: 360,
  damping: 36,
  mass: 0.8,
  overshootClamping: true,
};
export function tabCenter(index: number, width: number, count: number) {
  'worklet';
  return 8 + ((width - 16) / Math.max(1, count)) * (index + 0.5);
}
export function dragPosition(
  start: number,
  translation: number,
  width: number,
  count: number,
) {
  'worklet';
  const value = start + translation;
  const edge = Math.max(
    tabCenter(0, width, count),
    Math.min(tabCenter(count - 1, width, count), value),
  );
  const excess = value - edge;
  return edge + (excess * 0.24) / (1 + Math.abs(excess) / 48);
}
export function settleIndex(
  position: number,
  velocity: number,
  width: number,
  count: number,
  translation = 0,
) {
  'worklet';
  const itemWidth = (width - 16) / Math.max(1, count);
  const deliberate = Math.abs(translation) >= itemWidth * 0.65 && Math.abs(velocity) >= 1800 && translation * velocity > 0;
  const projected = velocity * (deliberate ? 0.12 : 0.06);
  const limit = itemWidth * (deliberate ? 2 : 0.5);
  const momentum = Math.max(-limit, Math.min(limit, projected));
  return Math.max(
    0,
    Math.min(
      count - 1,
      Math.round((position + momentum - 8) / itemWidth - 0.5),
    ),
  );
}
export function resolveCommit(
  current: number,
  target: number,
  prevented: boolean,
  cancelled: boolean,
) {
  'worklet';
  return prevented || cancelled ? current : target;
}
export function topDisplacement(x: number, center: number, spread: number) {
  'worklet';
  return 12 * Math.exp(-Math.pow((x - center) / spread, 4));
}
export function prepareDockGeometry(width: number) {
  'worklet';
  const r = 36;
  const spread = Math.max(46, ((width - 16) / 4) * 0.7);
  const sample = (part: number, t: number) => {
    'worklet';
    const a = t * Math.PI / 2;
    if (part === 0) return {x:r*(1-Math.cos(a)),y:12+r*(1-Math.sin(a)),dx:r*Math.sin(a)*Math.PI/2,dy:-r*Math.cos(a)*Math.PI/2};
    if (part === 1) return {x:r+t*(width-2*r),y:12,dx:width-2*r,dy:0};
    return {x:width-r+r*Math.sin(a),y:12+r*(1-Math.cos(a)),dx:r*Math.cos(a)*Math.PI/2,dy:r*Math.sin(a)*Math.PI/2};
  };
  const segments=[];
  for(let part=0;part<3;part++) {
    const count=part===1?24:6;
    for(let i=0;i<count;i++) {
      const p=sample(part,i/count),q=sample(part,(i+1)/count),dt=1/count/3;
      segments.push({p,q,dt,x1:(p.x+p.dx*dt).toFixed(2),x2:(q.x-q.dx*dt).toFixed(2),x:q.x.toFixed(2)});
    }
  }
  const k=r*0.5522847498;
  return {spread,start:sample(0,0),segments,tail:`L${width},48C${width},${48+k} ${width-r+k},84 ${width-r},84L36,84C${36-k},84 0,${48+k} 0,48Z`};
}
export function dockOutline(width: number, center: number, geometry = prepareDockGeometry(width)) {
  'worklet';
  const {spread,start,segments,tail}=geometry;
  let path=`M${start.x.toFixed(2)},${(start.y-topDisplacement(start.x,center,spread)).toFixed(2)}`;
  for(let i=0;i<segments.length;i++) {
    const {p,q,dt,x1,x2,x}=segments[i];
    const bp=topDisplacement(p.x,center,spread),bq=topDisplacement(q.x,center,spread);
    const sp=-4*bp*Math.pow((p.x-center)/spread,3)/spread,sq=-4*bq*Math.pow((q.x-center)/spread,3)/spread;
    path+=`C${x1},${(p.y-bp+(p.dy-sp*p.dx)*dt).toFixed(2)} ${x2},${(q.y-bq-(q.dy-sq*q.dx)*dt).toFixed(2)} ${x},${(q.y-bq).toFixed(2)}`;
  }
  return path+tail;
}
