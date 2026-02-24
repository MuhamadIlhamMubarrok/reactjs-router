import { useParams } from "react-router";

export default function ProductDetail() {
  const params = useParams();
  return (
    <div>
      <h1>
        Product Detail {params.nama} ID {params.id}
      </h1>
      <p>Product Detail Page</p>
      <p>{params.detail}</p>
    </div>
  );
}
