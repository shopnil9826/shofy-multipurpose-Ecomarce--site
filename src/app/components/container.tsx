
import { twMerge } from 'tailwind-merge';
interface props {
  children:React.ReactNode,
  classname?:string; 
 }

const container = ({children, classname}: props)=>{

  return (
    <div className={twMerge("max-w-[1140px] mx-auto px-4", classname)}>
    {children}
    </div>
  );
};

export default container;
