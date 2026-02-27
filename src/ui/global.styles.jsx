import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
@import url('https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,100..900;1,100..900&family=Schibsted+Grotesk:ital,wght@0,400..900;1,400..900&display=swap');

    body {
        margin: 0;
        overflow-x: hidden;
        background-color: #f2f2f2; 
        color: #0b4621;
    },

    body, p {
        font-family: 'Jost', sans-serif;
        font-weight: 400;
    }

    h1, h2, h3, h4, a, input {
        font-family: 'Jost', sans-serif;
        font-weight: 400;
        color: #0b4621;
    },

    h1, h2, h3, h4, p, a {
        text-decoration: none; 
    }

    p {
        font-size: 14px; 
        text-decoration: none; 
    }

    ul, li {
        text-decoration: none; 
        list-style: none; 
        margin: 0;
        padding: 0;
    }

    button {
        border: none; 
        cursor: pointer; 
        width: 100%; 
        border-radius: 5px; 
    }

    /* Layout */

    main {
        display: flex;
        width: 100%; 
        margin: 0 auto;}

    /* Product Card */

    .product__list {
        display: flex;
        flex-wrap: wrap;
        gap: 5rem 2rem;
        width: 80%; 
        margin: 0 auto;
        justify-content: center;
    }

    .product__card {
        display: flex;   
        max-width: 380px;  
        height: fill; 
        align-items: left;
        justify-content: space-between;
        flex-direction: column;
        padding: 10px;
    }

    .product__card__image {
        height: 350px;      
        width: 320px;
        object-fit: cover;
        border-radius: 5px; 
    }

    .copy__title {
        display: flex;
        align-items: center;    
        justify-content: space-between;
       .product__sale__title {
            padding: 5px 10px;
            border-radius: 50px;
            font-size: 0.8rem; 
            font-weight: 300;
            border: 1px solid #0b4621;
            color: #0b4621;
            }
        }

    

    .tags__container {
        display: flex;    
        gap: 5px;
        padding: 10px 0;
    }

    .card__tags {
        font-size: 0.8rem;  
        font-weight: 300;  
        text-transform: capitalize;  
        border-radius: 50px; 
        padding: 5px 10px;
        border: 1px solid #0b4621;
        color: #0b4621;
    }

    .bottom__container {
        display: flex; 
        gap: 10px;     
    }

    .view__btn { 
        font-size: 14px;
        border: none; 
        padding: 10px 20px;
        cursor: pointer;
        border: 1px solid #0b4621; 
        transition: background-color 0.3s ease;
        &:hover {
            background-color: #052311;  
            color: white;
            transition: 0.2s ease-in;
        }
    }

    .addToCart__btn {
        background-color: #0b4621;  
        color: white; 
        font-size: 14px;
        border: 1px solid transparent; 
        &:hover {
            background-color: #052311; 
            color: white;
            transition: 0.2s ease-in;
        }
    }


`;
