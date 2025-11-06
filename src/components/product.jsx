import { useParams } from 'react-router-dom';
import collec from '../api/collec.json';

function ProductDetail() {
  const { id } = useParams();
  const product = collec.find((item) => item.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-6">
          <img
            src={product.imgSrc}
            alt={product.alt}
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p className="fs-4 fw-bold">{product.price}</p>
          <p>{product.alt}</p>
        </div>
      </div>
    </div>
  );
}
export default ProductDetail;
