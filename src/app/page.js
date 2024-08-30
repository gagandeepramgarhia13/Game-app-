import Image from "next/image";
import Navbar from "./Components/Navbar";
import HomePage from "./Components/HomePage";
import Options from "./Components/Options";
import TrendingGames from "./Components/TrendingGames";
import TopGames from "./Components/TopGames";
import Categories from "./Components/Categories";
import Footer from "./Components/Footer";
import Subscribe from "./Components/Subscribe";

export default function Home() {
  return (

    <>
      <Navbar />
      <HomePage />
      <Options />
      <TrendingGames/>
      <TopGames/>
      <Categories/>
      <Subscribe/>
      <Footer/>
    </>

  );
}
