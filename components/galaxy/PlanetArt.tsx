import type { CSSProperties } from "react";
const textures:Record<string,string>={
 mercury:"radial-gradient(ellipse at 30% 42%,#3d353680 0 5%,transparent 7%),radial-gradient(ellipse at 63% 65%,#40373a80 0 9%,transparent 12%),radial-gradient(ellipse at 72% 28%,#fff3 0 5%,transparent 7%),radial-gradient(ellipse at 45% 75%,#302e3780 0 4%,transparent 6%),repeating-conic-gradient(from 22deg,#fff1 0 15deg,#0001 15deg 26deg)",
 venus:"repeating-linear-gradient(154deg,#f6d3a055 0 8%,#8d472a55 12%,#e5b06c88 19%,#f6e1b855 27%)",
 earth:"radial-gradient(ellipse at 30% 30%,#7c9d64 0 11%,transparent 14%),radial-gradient(ellipse at 44% 43%,#91a970 0 15%,transparent 18%),radial-gradient(ellipse at 61% 66%,#638752 0 11%,transparent 14%),radial-gradient(ellipse at 76% 34%,#a9ba7a 0 9%,transparent 12%),repeating-linear-gradient(156deg,transparent 0 17%,#fff6 20%,transparent 24% 34%)",
 mars:"radial-gradient(ellipse at 63% 55%,#713d32aa 0 18%,transparent 24%),radial-gradient(ellipse at 22% 35%,#f3b18188 0 17%,transparent 22%),radial-gradient(ellipse at 50% 8%,#f9e7cf 0 9%,transparent 18%),repeating-linear-gradient(28deg,#a95c4722 0 12%,#e5a78144 16%,transparent 21%)",
 jupiter:"radial-gradient(ellipse at 66% 65%,#9f4735 0 7%,#d58764 9%,transparent 13%),repeating-linear-gradient(176deg,#e2c7a9 0 8%,#ad7963 10% 15%,#ead7bf 18% 24%,#996450 28% 31%,#d6aa89 35% 40%)",
 saturn:"repeating-linear-gradient(175deg,#e6ce95 0 10%,#b89564 15%,#f2dfae 21%,#bd9c72 28%,#e2cda5 35%)",
 uranus:"repeating-linear-gradient(140deg,#d0f1e522 0 13%,#6aada933 17%,#c0e8e333 24%)",
 neptune:"radial-gradient(ellipse at 32% 42%,#14296c88 0 10%,transparent 17%),repeating-linear-gradient(170deg,#c3d8ff33 0 7%,#2d4c9f66 13%,#8aa6ed33 20%)",
 pluto:"radial-gradient(ellipse at 47% 55%,#f2dfc5 0 17%,transparent 22%),radial-gradient(ellipse at 63% 45%,#f2dfc5 0 13%,transparent 18%),radial-gradient(ellipse at 24% 33%,#694e4688 0 13%,transparent 20%),radial-gradient(ellipse at 68% 77%,#9d705a88 0 11%,transparent 17%)"
};
export default function PlanetArt({id,color,size=100}:{id:string;color:string;size?:number}){
 return <span aria-hidden="true" className={"av-art av-art-"+id} style={{"--art-size":size+"px","--art-color":color,"--art-texture":textures[id]??"none"} as CSSProperties}><span className="av-art-body"/>{id==="saturn"&&<span className="av-ring"/>}</span>;
}
