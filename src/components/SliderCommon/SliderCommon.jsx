import SliderModule from "react-slick";
const Slider = SliderModule.default || SliderModule;
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

console.log("Slider:", Slider);
console.log("ProductCard:", ProductCard);
console.log("Arrow:", MdArrowForwardIos);

import { MdOutlineArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";

import "./styles.css";
import ProductCard from "@components/ProductCard/ProductCard";

function SliderCommon({ data = [], isProductItem = false, showItem = 1 }) {
    const settings = {
        dots: false,
        infinite: data.length > showItem,
        speed: 500,
        slidesToShow: showItem,
        slidesToScroll: 1,
        nextArrow: <MdArrowForwardIos />,
        prevArrow: <MdOutlineArrowBackIosNew />,
    };

    return (
        <Slider {...settings}>
            {data.map((item, index) => {
                const src = item?.images?.[0] || item?.image;

                return (
                    <div key={item?._id || index}>
                        {isProductItem ? (
                            <ProductCard
                                src={src}
                                prevSrc={item?.images?.[1] || src}
                                name={item.name}
                                price={item.price}
                                details={item}
                            />
                        ) : (
                            <img src={item} alt="Product" />
                        )}
                    </div>
                );
            })}
        </Slider>
    );
}

export default SliderCommon;
