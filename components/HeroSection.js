"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HeroSection() {

  const sectionRef = useRef(null);
  const carRef = useRef(null);
  const pathRef = useRef(null);
  const lettersRef = useRef([]);
  const statsRef = useRef([]);

  useEffect(() => {

    gsap.registerPlugin(ScrollTrigger);

    gsap.set(lettersRef.current,{opacity:0,y:60});
    gsap.set(statsRef.current,{opacity:0,y:60});

    const tl = gsap.timeline({
      scrollTrigger:{
        trigger: sectionRef.current,
        start:"top top",
        end:"+=3200",     // reduced scroll distance
        scrub:true,
        pin:true
      }
    });

    /* CAR MOVEMENT */

    tl.fromTo(
      carRef.current,
      {x:-250},
      {x:850, ease:"none"},
      0
    );

    /* ROAD FILL */

    tl.fromTo(
      pathRef.current,
      {width:"0%"},
      {width:"100%", ease:"none"},
      0
    );

    /* TITLE */

    tl.to(
      lettersRef.current,
      {
        opacity:1,
        y:0,
        stagger:0.06,
        ease:"power2.out"
      },
      0
    );

    /* STATS */

    tl.to(
      statsRef.current,
      {
        opacity:1,
        y:0,
        stagger:0.15
      },
      0
    );

  }, []);

  const title = "WELCOME ITZFIZZ".split("");

  return (

<section
ref={sectionRef}
className="h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white flex flex-col items-center justify-center relative overflow-hidden px-10"
>

{/* TITLE */}

<h1 className="text-7xl md:text-8xl font-bold tracking-[20px] flex mb-12 text-center">

{title.map((letter,index)=>(
<span
key={index}
ref={(el)=>lettersRef.current[index]=el}
className="mx-1 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"
>
{letter}
</span>
))}

</h1>


{/* STATS */}

<div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-28 text-center">

<div
ref={(el)=>statsRef.current[0]=el}
className="bg-gradient-to-r from-green-500 to-emerald-400 p-6 rounded-xl shadow-xl"
>
<h3 className="text-4xl font-bold">120%</h3>
<p className="text-sm mt-1">Growth</p>
</div>

<div
ref={(el)=>statsRef.current[1]=el}
className="bg-gradient-to-r from-blue-500 to-indigo-500 p-6 rounded-xl shadow-xl"
>
<h3 className="text-4xl font-bold">95%</h3>
<p className="text-sm mt-1">Client Satisfaction</p>
</div>

<div
ref={(el)=>statsRef.current[2]=el}
className="bg-gradient-to-r from-orange-500 to-yellow-400 p-6 rounded-xl shadow-xl"
>
<h3 className="text-4xl font-bold">50+</h3>
<p className="text-sm mt-1">Projects</p>
</div>

<div
ref={(el)=>statsRef.current[3]=el}
className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-xl shadow-xl"
>
<h3 className="text-4xl font-bold">10+</h3>
<p className="text-sm mt-1">Countries</p>
</div>

</div>


{/* ROAD */}

<div className="absolute bottom-24 w-full flex justify-center">

<div className="relative w-[80%]">

<div className="absolute w-full h-[26px] bg-gray-700 rounded-full"></div>

<div
ref={pathRef}
className="absolute left-0 h-[26px] bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full"
style={{width:"0%"}}
></div>

</div>

</div>


{/* CAR */}

<img
ref={carRef}
src="/car.png"
className="absolute bottom-[70px] left-0 w-[340px] drop-shadow-2xl"
/>

</section>

  );
}