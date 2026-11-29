import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../Components/RelatedProducts";

function Product() {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setImage(item.image[0]);
        setProductData(item);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId]);

  return productData ? (
    <div className="border-t-2 pt-10 transition ease-in duration-500 opacity-100">
      {/* Product Data */}
      <div className="flex gap-12 sm:gap12 flex-col sm:flex-row ">
        {/* Product Images */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-hidden justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productData.image.map((item, index) => {
              return (
                <img
                  key={index}
                  src={item}
                  className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                  onClick={() => setImage(item)}
                />
              );
            })}
          </div>
          <div className="w-full sm:w-[80%]">
            <img
              src={image}
              className="w-full h-auto"
              alt="image"
              title="image"
            />
          </div>
        </div>
        {/* Product Info */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            <img
              src={assets.star_icon}
              alt="star"
              title="star"
              className="w-3 5"
            />
            <img
              src={assets.star_icon}
              alt="star"
              title="star"
              className="w-3 5"
            />
            <img
              src={assets.star_icon}
              alt="star"
              title="star"
              className="w-3 5"
            />
            <img
              src={assets.star_icon}
              alt="star"
              title="star"
              className="w-3 5"
            />
            <img
              src={assets.star_dull_icon}
              alt="star"
              title="star"
              className="w-3 5"
            />
            <p className="pl-2">(122)</p>
          </div>
          <p className="mt-5 text-2xl font-medium">
            {currency}
            {productData.price}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5 ">
            {productData.description}
          </p>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => {
                return (
                  <button
                    key={index}
                    className={`cursor-pointer border transition ease-in-out border-gray-400 hover:bg-gray-400 py-2 px-4 bg-gray-300 ${item === size ? "bg-gray-400" : ""}`}
                    onClick={() => setSize(item)}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
          <button
            className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700"
            onClick={() => {
              addToCart(productData._id, size);
            }}
          >
            ADD TO CART
          </button>
          <hr className="mt-8 sm:w-3/4 opacity-35" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original Product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p> Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>
      {/* Description & Preview Section */}
      <div className="mt-20">
        <div className="flex">
          <b className="border px-5 py-3 text-sm">Description</b>
          <p className="border px-5 py-3 text-sm">Reviews (122)</p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rem
            expedita provident dolore, quasi numquam earum hic reprehenderit
            porro deleniti unde obcaecati error eum quis ducimus? Incidunt
            aspernatur quidem mollitia. Consequatur doloremque nisi minima
            possimus qui commodi itaque at sit iusto laborum et perspiciatis
            debitis non hic veritatis, numquam laudantium molestiae!
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero at,
            quia quisquam suscipit quos officia deserunt quasi ipsum! Quibusdam
            nisi quasi ullam mollitia sint ex perspiciatis molestias natus animi
            nesciunt.
          </p>
        </div>
      </div>
      {/* display related products */}
      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
}

export default Product;
