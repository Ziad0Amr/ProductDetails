import BreadCrumb from "@/components/BreadCrumb";
import PageTitle from "@/components/PageTitle";
import ProductDetail from "@/components/ProductDetail";
import ProductImages from "@/components/ProductImages";
import Image from "next/image";
import Layer_1 from "../public/Images/Layer_1.png"
import RatingReviews from "@/components/RatingReviews";
import SimilarItems from "@/components/SimilarItems";
export default function Home() {
  return (
   <div>
      <PageTitle />
      <div className="lg:w-[80%] md:w-[90%] w-[93%] mx-auto">
        <BreadCrumb />
        <div className="w-full flex lg:flex-row flex-col lg:gap-0 gap-5 items-start mt-10">
          <ProductImages />
          <ProductDetail/>
        </div>
        <Image src={Layer_1} alt="Layer_1-image" className="md:static absolute md:w-fit md:h-fit w-14 h-10"/>
        <RatingReviews/>
        <SimilarItems/>
      </div>
   </div>
  );
}
