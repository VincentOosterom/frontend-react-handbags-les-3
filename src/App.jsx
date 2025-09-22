import './App.css'
import Button from "./components/Button.jsx";
import bag_1 from "./assets/bag_1.png";
import bag_2 from "./assets/bag_2.png";
import bag_3 from "./assets/bag_3.png";
import bag_4 from "./assets/bag_4.png";
import our_story from "./assets/our_story.png";
import brand from "./assets/brand.png";

import ProductCard from "./components/Product.jsx";
import FooterCard from "./components/FooterCard.jsx";


function App() {

    return (
        <>
            <h1>Handbags & Purses</h1>
            <nav>
                <Button title="To the collection" url="/collection" disabled={false}/>
                <Button title="Shop all bags" url="/shop" disabled={false}/>
                <Button title="pre orders" url="/preorder" disabled={true}/>
            </nav>
            <main>
                <ProductCard
                    name="The Handy Bag"
                    price="400"
                    image={bag_1}
                    label="Best Seller"/>

                <ProductCard
                    name="The Stylish Bag"
                    price="250"
                    image={bag_2}
                    label="Best Seller"/>

                <ProductCard
                    name="The Simple Bag"
                    price="300"
                    image={bag_3}
                    label="New collection"/>

                <ProductCard
                    name="The Trendy Bag"
                    price="150"
                    image={bag_4}
                    label="New collection"/>
            </main>
            <footer>
                <FooterCard title="The Brand" subTitle="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid earum qui tempora. Aspernatur, expedita iste modi natus ratione repudiandae sequi similique! Delectus dicta harum ipsum magnam rem saepe tempore voluptate"/>

                <FooterCard image={brand}/>
                <FooterCard image={our_story}/>
                <FooterCard title="Our Story" subTitle="ipisicing elit. Cumque expedita facilis impedit nihil, numquam quasi suscipit tempora ullam. A ab aperiam asperiores enim fugiat harum mollitia numquam quaerat quis suscipit?"/>
            </footer>
        </>
    )
}


export default App
