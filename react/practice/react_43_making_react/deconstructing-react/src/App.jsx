// import React from "./React";
// import { render } from "./React-DOM-Render";

// const div1 = (
//     <div className="container" id="App" title="Hello-World">
//         <h1>
//             {`Hello`} {`Hi`}
//             <b>Mere Dost</b>
//             <p>Kaise Ho</p>
//         </h1>
//     </div>
// );

// const div2 = <div>div 2</div>

// function Card() {
//     return (
//         <div className="container" id="Card" title="My-Card">
//             {`AYO`} <b>It's my card!!!!</b>
//         </div>
//     )
// }

// console.log(<Card />);

// // render([div1, div2, 'jio'], document.getElementById("root"));
// render(<Card name={'ksd'} />, document.getElementById("root"));
// // console.log(hi); // this is a React element, not a string

import React from './React';
import { render } from './React-DOM-Render'

import './App.css'

function Card({ title, image, brand, price }) {
    console.log(price);
  return (
    <div className="card">
      <img src={image} alt="iphone" />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{brand}</p>
        <p>
          <b>${price}</b>
        </p>
      </div>
    </div>
  )
}

fetch('https://dummyjson.com/products')
  .then((res) => res.json())
  .then((data) => {
    render(
      <div className="container">
        {data.products.map((product) => {
          return (
            <Card
              key={product.id}
              title={product.title}
              brand={product.brand}
              price={product.price}
              image={product.thumbnail}
            />
          )
        })}
      </div>,
      document.getElementById('root')
    )
  })