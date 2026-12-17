import Navbar from "../../components/Navbar/Navbar"
import HeroSection from "../../components/hero-section/Hero-section"
import MainSection from "../../components/Main-section/Main-section"
import Container from "../../components/Containers/container"
import Section1 from "../../components/section1/Section1"
export default function home() {
  return (
    <main>
        <Navbar/>
        <HeroSection/>
        <MainSection/>
         <Container/> 
         <Section1/>
    </main>
  )
}
