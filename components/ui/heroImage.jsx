import Image from "next/image";
import React from "react";

const HeroImage = ({imagePath}) => {
  return (
     <section className="  xl:block xl:w-1/2">
    <div className="relative h-full w-full">
      <Image
        src={imagePath}
        alt="Doctors"
        fill
        className="object-cover"
        priority
      />
       
    </div>
  </section>
  );
};

export default HeroImage;
