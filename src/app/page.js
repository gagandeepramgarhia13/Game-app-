import Image from "next/image";
import Navbar from "./Components/Navbar";
import HomePage from "./Components/HomePage";
import Options from "./Components/Options";
import TrendingGames from "./Components/TrendingGames";

export default function Home() {
  return (

    <>
      <Navbar />
      <HomePage />
      <Options />
      <TrendingGames/>
    </>

  );
}
