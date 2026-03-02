
import BannerText from "./Components/BannerText";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import HeroImage from "./Components/HeroImage";
import Delicacies from "./Delicacies";
import Articles from "./Sections/Articles";
import Categories from "./Sections/Categories";
import Chicken from "./Sections/Chicken";
import Cooking from "./Sections/Cooking";
import Recipies from "./Sections/Recipies";

import Trending from "./Sections/Trending";




export default function Home() {
  return (
    <div className="">
      <Header />
      <HeroImage />
      <Delicacies />
      <BannerText text1={"Features"} text2={true} text3={"View All"} />
      <Recipies />
      <HeroImage />
      <Chicken />
      <BannerText text1={"Categories"} text2={false}   text3={"View All"} />
      <Categories />
      <HeroImage />
      <Articles />
      <Cooking />
      <HeroImage />
      <BannerText text1={"Trending"} text2={true} text3={"View All"} />
      <Trending />
      <HeroImage />
      <Footer />
    </div>
  );
}
