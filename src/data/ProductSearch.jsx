import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";

export default function ProductSearch() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState(searchParams.get("sekolah") || "");

  function handleSearch() {
    if (search) {
      navigate({
        pathname: "/data/products/search",
        search: `?sekolah=${search}`,
      });
    }
  }
  return (
    <>
      <h1>Product Search</h1>
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
      <button onClick={handleSearch}>Search</button>
      <p>Kamu Mencari : {searchParams.get("sekolah") ? searchParams.get("sekolah") : "Tidak ada pencarian"}</p>
    </>
  );
}
