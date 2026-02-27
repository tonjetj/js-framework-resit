import React from "react";
import useFetchProducts from "../../hooks/fetchProducts";
import useFetchDiscount from "../../hooks/fetchDiscount";
import * as S from "./index.styles";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import { Link } from "react-router-dom";

function ProductCard() {
  const { products, loading, error } = useFetchProducts();
  const productsWithDiscount = useFetchDiscount(products);
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  if (loading) {
    return <S.Container>Loading...</S.Container>;
  }

  if (error) {
    return <S.Container>Error: {error.message}</S.Container>;
  }

  return (
    <ul className='product__list'>
      {productsWithDiscount.map((product) => {
        return (
          <li key={product.id} className='product__card'>
            <Link to={`/product/${product.id}`}>
              <img
                src={product.imageUrl}
                loading='lazy'
                alt={product.title}
                className='product__card__image'
              />

              <div className='product__card__copy'>
                <div className="copy__title">
                  <h3>{product.title}</h3>
                  {/* Viser rabatt i prosent hvis varen er nedsatt i pris */}
                  {product.hasDiscount && (
                    <h4 className='product__sale__title'>-{product.discount}%</h4>
                  )}
                </div>

                <div className='product__card__price'>
                  {product.discountedPrice &&
                  product.discountedPrice < product.price ? (
                    <S.DescriptionContainer>
                      <S.OldPrice>{Math.round(product.price)} kr</S.OldPrice>
                      <S.NewPrice>
                        {Math.round(product.discountedPrice)} kr
                      </S.NewPrice>
                    </S.DescriptionContainer>
                  ) : (
                    <S.DescriptionContainer>
                      <S.Prices>{Math.round(product.price)} kr</S.Prices>
                    </S.DescriptionContainer>
                  )}
                </div>

                {product.tags.length > 1 && (
                  <div className='tags__container'>
                    {product.tags.map((tag, index) => (
                      <span key={index} className='card__tags'>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
            <div>
              <div className='bottom__container'>
                <Link to={`/product/${product.id}`}>
                  <button className='view__btn'>View </button>
                </Link>
                <button
                  className='addToCart__btn'
                  onClick={() => handleAddToCart(product)}
                >
                  Add to cart
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default ProductCard;
