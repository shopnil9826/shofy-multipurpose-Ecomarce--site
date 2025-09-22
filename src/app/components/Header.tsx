import Topheader from "./Topheader";
import MiddelHeader from "./Middelheader";
import BottomHeader from "./BottomHeader";

const Header =()=>{
    return(
        <div className="sticky top-0 z-50 bg-white">
            <Topheader/> 
            <MiddelHeader/>
            <BottomHeader/> 
        </div>
    );
};
  

export default Header;