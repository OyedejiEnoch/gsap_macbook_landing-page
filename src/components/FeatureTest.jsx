import React, { useEffect, useRef } from 'react'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const features = [
  {
    title: "Email AI",
    text: "Summarize and draft replies instantly, so you stay on top of your inbox.",
    image: "/images/featureImg1.png",
  },
  {
    title: "Image AI",
    text: "Generate or edit images with ease — just type what you imagine.",
    image: "/images/featureImg2.png",
  },
  {
    title: "Summarize AI",
    text: "Turn long articles into clear, bite-sized summaries in seconds.",
    image: "/images/featureImg3.png",
  },
];


const FeatureTest = () => {

    const sectionRef = useRef(null);
    const imagesRef = useRef([]);
    const containerRef = useRef(null);

    useEffect(()=>{
        const ctx =gsap.context(()=>{
            // we are Pinning the image container while scrolling through the section
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom bottom",
                pin:containerRef.current
            });

            //  Fade between images as you scroll through each feature
            features.forEach((_, i)=>{
                gsap.to(imagesRef.current[i], {
                    opacity: 1,
                    duration: 0.8,
                    ease: "power2.inOut",
                    scrollTrigger:{
                        trigger: `.feature-${i}`,
                        start: "top center",
                        end: "bottom center",
                        // scrub: true,
                        onEnter: () => {
                        // show current image
                        imagesRef.current.forEach((img, index) => {
                            img.style.opacity = index === i ? 1 : 0;
                        });
                        },
                        onEnterBack: () => {
                        imagesRef.current.forEach((img, index) => {
                            img.style.opacity = index === i ? 1 : 0;
                        });
                        },
                    }
                })
            })
        }, sectionRef)

          return () => ctx.revert();
    },[])

  return (
       <section ref={sectionRef} className="relative flex flex-col md:flex-row min-h-[180vh] py-18 lg:py-22 px-10">
      {/* LEFT: Scrolling text */}
      <div className="w-full md:w-1/2 px-8 py-20 space-y-48">
        {features.map((feature, index) => (
          <div key={index} className={`feature-${index} max-w-md`}>
            <h2 className="text-3xl font-bold mb-4 text-white">{feature.title}</h2>
            <p className="text-gray-300 text-lg">{feature.text}</p>
          </div>
        ))}
      </div>

      {/* RIGHT: Pinned image/video container */}
      <div
        ref={containerRef}
        className="w-full md:w-1/2 mt-10 flex items-center h-[50vh] bg-black justify-center overflow-hidden"
      >
        <div className="relative w-full h-full">
          {features.map((feature, index) => (
            <img
              key={index}
              ref={(el) => (imagesRef.current[index] = el)}
              src={feature.image}
              alt={feature.title}
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureTest
//can you explain the full usage of zustand store to me clearly and well detailed as a beginner or newbie