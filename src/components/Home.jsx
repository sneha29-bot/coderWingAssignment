

const Home = ()=>{


    const products = [
        {id: 1, name: "Product 1", price: 2000, img: require("./images/img1.jpg")},
        {id: 2, name: "Product 2", price: 4000, img: require("./images/img2.jpg")},
        {id: 3, name: "Product 3", price: 1900, img: require("./images/img3.jpg")},
        {id: 4, name: "Product 4", price: 1590, img: require("./images/img4.webp")},
        {id: 5, name: "Product 5", price: 1990, img: require("./images/img5.jpg")},
        {id: 6, name: "Product 6", price: 1990, img: require("./images/img6.jpg")},
        {id: 7, name: "Product 7", price: 1990, img: require("./images/img7.jpg")},
        {id: 8, name: "Product 8", price: 1500, img: require("./images/img8.jpg")},
        {id: 9, name: "Product 9", price: 800, img: require("./images/img9.jpg")},
        {id: 10, name: "Product 10", price: 1000, img: require("./images/img10.avif")},
    ]


    return(
        <div className="min-h-screen bg-gray-100 p-6"> 
            
            <h1 className="text-4xl font-bold text-center text-blue-600 mb-10 tracking-wide">
                    WELCOME TO OUR STORE
             </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">

            {products.map((item) => (
            <div
            key={item.id}
            className="bg-white shadow-md p-4 rounded-lg text-center">

            <img
              src={item.img}
              alt={item.name}
              className="w-full h-40 object-cover rounded-md mb-4"
            />

            <h3 className="font-semibold text-lg">{item.name}</h3>
            <p className="text-gray-700">Price: ₹ {item.price}</p>

            <button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              ADD TO CART
            </button>
          </div>
        ))}
      </div>

      
      <div className="flex justify-center mt-10 gap-6">
        <button className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600">
          LOG OUT
        </button>

        <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">
          GO TO CART
        </button>
      </div>

           
    </div>
    );
}

export default Home;