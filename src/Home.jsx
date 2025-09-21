import "./App.css"
import { products, products2 } from "./data"
import Products from "./Products"


const Home = () => {
    return (
        <>
            <div id="carouselExample" class="carousel slide">
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <img src="/images/1.jpeg" class="d-block w-100 image" alt="First slide" />
                    </div>
                    <div class="carousel-item">
                        <img src="/images/2.jpeg" class="d-block w-100 image" alt="Second slide" />
                    </div>
                    <div class="carousel-item">
                        <img src="/images/3.jpeg" class="d-block w-100 image" alt="Third slide" />
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>



            {
                <div className="product container">
                    <div className="row">
                        <div className="col-lg-4 col-sm-6 col-12 mt-5 mb-5">
                            <img className="image-1" style={{ height: "", width: "" }} src="/images/1.jpeg" alt="" />

                        </div>
                    </div>
                </div>
            }



            <div className="products container">
                <h1 className="mt-3 mb-3 text-center">Products</h1>
                <div className="row mt-5">
                    {
                        products.map((product) => (
                            <div className="col-lg-4 col-sm-6 col-12 ">
                               <Products p ={product}/>

                            </div>
                        ))
                    }

                </div>

            </div>
            
        </>

    )
}

export default Home 
