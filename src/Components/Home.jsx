import "./Home.css";
// import { useEffect } from "react";
import data from "./data.json";
import EmptyCart from "./illustration-empty-cart.svg";
import Remove from "./icon-remove-item.svg";
import Increament from "./icon-increment-quantity.svg";
import Decreament from "./icon-decrement-quantity.svg";
let count = 0;
let counts = 1;
function Home() {
        function AddToCart(e){
            count++;
            document.querySelector("#cartCount").textContent = `Your Cart(${count})`;
            document.querySelector(".empty-cart").style.display = "none";
            const productName = e.currentTarget.getAttribute("product-name");
            const productPrice = e.currentTarget.getAttribute("product-price");
            const section = document.createElement("section");
            const img = document.createElement("img");
            img.src = Remove;
            img.onclick = function(){
                section.remove();
                count--;
                document.querySelector("#cartCount").textContent = `Your Cart(${count})`;
                if(count === 0){
                    document.querySelector(".empty-cart").style.display = "flex";
                }
            }
            const h4 = document.createElement("h4");
            h4.innerHTML = productName;
            const quantity = document.createElement("span");
            quantity.id = "quantity";
            quantity.innerHTML = "1x";
            const price = document.createElement("span");
            price.id = "price";
            price.innerHTML = "@ $ " + productPrice;
            const total = document.createElement("label");
            total.id = "total";
            total.innerHTML = "$" + productPrice;
            section.append(img, h4, quantity, price, total);
            document.getElementById("fiil-cart").appendChild(section);

            const summary = document.createElement("summary");
            const Decre = document.createElement("img");
            Decre.src = Decreament;
            Decre.onclick = function(){
                
                if(counts > 1){
                    counts--;
                    counter.textContent = `${counts}`;
                    quantity.innerHTML = `${counts}x`;
                }
            }
            const counter = document.createElement("p");
            counter.textContent = "1";
            const Incre = document.createElement("img");
            Incre.src = Increament;
            Incre.onclick = function(){
                counts++;
                counter.textContent = `${counts}`;
                quantity.innerHTML = `${counts}x`;
                total.innerHTML = `${counts}` * parseFloat(productPrice);
            }
            summary.append(Decre, counter, Incre);

            document.querySelectorAll("#AppendNav").forEach(element => {
                element.onclick = function(){
                    element.appendChild(summary);
                }
            })
        }
    
    return(
        <div id="container">
            <section id="main">
                <h2>Desserts</h2>
                <div id="wrapper">
                    {data.map((item) => (
                    <div key={item.id}>
                        <img src={item.image.desktop} alt={item.name}/>
                        <nav id="AppendNav">
                            <button onClick={AddToCart} product-name = {item.name} product-price = {item.price}>
                                Add To Cart
                            </button>
                            {/* <summary>
                                <img src={Decreament} alt="" />
                                <p>0</p>
                                <img src={Increament} alt="" />
                            </summary> */}
                            <p>{item.category}</p>
                            <h4>{item.name}</h4>
                            <li>{item.price}</li>
                        </nav>
                    </div>
                    ))}
                </div>
            </section>


            <section className="main">
                <div id="fill">
                    <h2 id="cartCount">Your Cart(0)</h2>
                    <div className="empty-cart">
                        <img src={EmptyCart} alt="" />
                        <p>Your added item will appear here</p>
                    </div>
                    <div id="fiil-cart">
                    </div>
                </div>
            </section>
        </div>
    )
}
export default Home;