
import Container from "./container";

import Productcard from "./Productcard";
import { ProductType } from "./type";


const Productlist = ({ product }: { product: { products: ProductType[]  } }) => {
  console.log(product);

  return (
    <Container classname="py-10 grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-4 gap-5">
      {product?.products?.map((item, idx) => (
        <Productcard key={item?.id ?? idx} product={item} />
      ))}
    </Container>
  );
};

export default Productlist;
