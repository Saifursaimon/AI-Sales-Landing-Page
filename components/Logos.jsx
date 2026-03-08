import Image from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";
const Logos = () => {
  return (
    <section className="py-12 border-t">
      <div className="max-w-6xl mx-auto  opacity-70 text-sm">
        <Marquee speed={100} >
          <Image src="/tozo.png" alt="HellBabes" width={100} height={50} className="mr-10" />
          <Image src="/bellefit.png" alt="HellBabes" width={100} height={50} className="mr-10" />
          <Image src="/cocokind.png" alt="HellBabes" width={100} height={50} className="mr-10" />
          <Image src="/dotkey.png" alt="HellBabes" width={100} height={50} className="mr-10" />
          <Image src="/kiehls.png" alt="HellBabes" width={100} height={50} className="mr-10" />
          <Image src="/lash.png" alt="HellBabes" width={100} height={50} className="mr-10" />
          <Image src="/oxyfresh.png" alt="HellBabes" width={100} height={50} className="mr-10" />
        </Marquee>
      </div>
    </section>
  );
};

export default Logos;
