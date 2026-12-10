
import "./Hero.css"
import website from "../../assets/website-min.png"
export default function HeroSection() {
    return (
        <section className="hero-section">
            <div className="container">
                <div className="container-1">
                    <p> 🔥 Don't miss limited-time savings: <span className="Saving-style">Savings 20%</span></p>
                    <h1>Everything for <br /> Your Site to <br /> Succeed</h1>
                    <div className="about-section">
                        <h3> Image from</h3>
                        <span>freepik</span>
                    </div>
                    <div className="content-heroSection">
                        <button>get started</button>
                        <div className="content">
                            <h4>Starting at only </h4>
                            <span>$4.75/mo*</span>
                        </div>
                    </div>
                </div>
                <div className="container-2">
                    <img src={website} alt="" />
                </div>
            </div>




        </section>
    )
}
