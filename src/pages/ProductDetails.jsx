import { useParams } from 'react-router-dom'

function ProductDetails() {
  const { id } = useParams()

  return (
    <h1 className="text-2xl font-bold p-8">
      Product Details - ID: {id}
    </h1>
  );
}

export default ProductDetails;