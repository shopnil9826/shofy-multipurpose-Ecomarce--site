
 
import Banner from "./components/Banner";
import { getData } from "@/helpers";
import Productlist from "./components/Productlist";


export default async function Home() {
  const endpoint = "https://dummyjson.com/products";
  const products = await getData(endpoint);
  console.log(products);
  
  return (
    <main>
     
       <Banner />
    <Productlist product={products} />



    </main>
  );
}
