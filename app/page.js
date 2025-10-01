import Story from "@/components/blocks/Story";
import Banner from "@/components/blocks/Banner"
import Events from "@/components/blocks/Events";
import  Gallery  from "@/components/blocks/Gallery";
export default function Home() {
  return (
   <section>
     <Banner/>
     <Story/>
     <Events/>
     <Gallery/>
   </section>
  );
}
