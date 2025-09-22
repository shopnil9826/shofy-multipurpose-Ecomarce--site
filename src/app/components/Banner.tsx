"use client";
import Image from "next/image";
import Container from "./container";
import { Banner as Bannerdata } from "@/constants";
import { bannerimageone } from "@/app/assets";
import Button from "./Button"; // 
import { GoArrowRight } from "react-icons/go";


const Banner = () => {
  return (
    <div className="bg-[#115061] py-20 text-white">
      <Container classname="flex flex-col gap-5 md:flex-row md:items-center justify-between">
        <div className="flex flex-col gap-5 max-w-[500px]">
          <p className="text-base font-semibold">{Bannerdata?.Pricetext}</p>
          <h2 className="text-lg font-bold">{Bannerdata?.title}</h2>
          <p>
            {Bannerdata?.textone}
            <span className="text-yellow-400 mx-1">
              {Bannerdata?.offerprice}
            </span>
            {Bannerdata?.textTwo}
          </p>

          <Button
            href={Bannerdata?.ButtonLink}
            className="flex items-center gap-1 rounded-md w-32 justify-center text-sm font-semibold py-3 
             border border-white hover:border-white/80
             bg-transparent text-gray-400 duration-200"
          >
            Shop Now <GoArrowRight className="text-lg" />
          </Button>
        </div>

        <div className="flex-shrink-0">
          <Image
            src={bannerimageone}
            alt="bannerimageone"
            priority
            className="w-full h-auto max-w-[400px]"
          />
        </div>
      </Container>
    </div>
  );
};

export default Banner;

