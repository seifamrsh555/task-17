
import "./Main-section.css"
import icon from "../../assets/download (1).png"
import download from "../../assets/download.png"
import icon2 from "../../assets/download (2).png"
import icon3 from "../../assets/download (3).png"
import icon4 from "../../assets/download (4).png"
export default function MainSection() {
    return (
        <section className="Main-section">
            <h2>Pick your perfect web hosting plan</h2>
            <div className="carts">
                <div className="cart-1">
                    <img className="cart-1-img" src={download} alt="#" />
                    <h3 className="h3">Maximum Performance</h3>
                    <p className="p">Sample text. Click to select the Text Element.</p>
                    <img className="cart-1-icon" src={icon} alt="" />
                </div>
                <div className="cart-2">
                    <img className="cart-1-img" src={icon2} alt="#" />
                    <h3 className="h3">Fully SecureData Centers</h3>
                    <p className="p" >Sample text. Click to select the Text Element.</p>
                    <img className="cart-1-icon" src={icon} alt="" />
                </div>
                <div className="cart-3">
                    <img className="cart-1-img" src={icon3} alt="#" />
                    <h3 className="h3">DDos Attack Prevention</h3>
                    <p className="p" >Sample text. Click to select the Text Element.</p>
                    <img className="cart-1-icon" src={icon} alt="" />
                </div>
                <div className="cart-4">
                    <img className="cart-1-img" src={icon4} alt="#" />
                    <h3 className="h3">Get UnmeteredBandwidth</h3>
                    <p className="p" >Sample text. Click to select the Text Element.</p>
                    <img className="cart-1-icon" src={icon} alt="" />
                </div>
            </div>

        

        </section>
    )
}
