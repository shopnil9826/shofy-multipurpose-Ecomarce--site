"use client";
import Link from "next/link";
import { BiShoppingBag } from "react-icons/bi";
import { MdFavoriteBorder } from "react-icons/md";
import { useSelector } from "react-redux";
import { statetype} from "./type";

const Headericons = () => {
"use client";
import Link from "next/link";
import { BiShoppingBag } from "react-icons/bi";
import { MdFavoriteBorder } from "react-icons/md";
import { useSelector } from "react-redux";
import { statetype} from "./type";

const Headericons = () => {
  const {cart} = useSelector((state: statetype) => state?.shofy);
  const {favourite} = useSelector((state: statetype) => state?.shofy);


  return (
    <>
      <Link href={"/favorite"} className="text-2xl relative">
        <MdFavoriteBorder />
        <span className="absolute -top-1 -right-1 text-[10px] font-medium w-4 h-4 bg-blue-900 text-white rounded-full flex items-center justify-center">
          {favourite.length > 0 ? favourite.length : "0"}
        </span>
      </Link>

      <Link href={"/Cart"} className="text-2xl relative">
        <BiShoppingBag />
        <span className="absolute -top-1 -right-1 text-[10px] font-medium w-4 h-4 bg-blue-900 text-white rounded-full flex items-center justify-center">
          {cart?.length> 0? cart ?.length:"0"}
        </span>
      </Link>
    </>
  );
};


export default Headericons;


  return (
    <>
      <Link href={"/favorite"} className="text-2xl relative">
        <MdFavoriteBorder />
        <span className="absolute -top-1 -right-1 text-[10px] font-medium w-4 h-4 bg-blue-900 text-white rounded-full flex items-center justify-center">
          {favourite.length> 0? favourite ?.length:"0"}
        </span>
      </Link>

      <Link href={"/Cart"} className="text-2xl relative">
        <BiShoppingBag />
        <span className="absolute -top-1 -right-1 text-[10px] font-medium w-4 h-4 bg-blue-900 text-white rounded-full flex items-center justify-center">
          {cart?.length> 0? cart ?.length:"0"}
        </span>
      </Link>
    </>
  );
};


export default Headericons;
