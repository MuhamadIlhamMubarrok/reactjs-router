import { useNavigate } from "react-router";
export default function Home() {
  const navigate = useNavigate();
  function handleClick() {
    navigate({
      pathname: "/data/about",
      search: "?category=shoes",
      hash: "#top",
    });
  }
  return (
    <div>
      <h1>Home</h1>
      <p>Selamat datang di halaman Home!</p>
      <button onClick={handleClick}>Go to About</button>
    </div>
  );
}
