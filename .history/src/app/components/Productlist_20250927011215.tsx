import Sidebar from './Sidebar';
import { products } from './data'; // ProductType array

const ProductList = () => {
  const selectedId = 1; // উদাহরণস্বরূপ, কোন product select করা আছে

  const product = products.find(p => p.id === selectedId);

  return (
    <div>
      {products.map((p) => (
        <div key={p.id}>
          <h2>{p.name}</h2>
          {p.id === selectedId && product && <Sidebar product={product} />}
        </div>
      ))}
    </div>
  );
};

export default ProductList;
