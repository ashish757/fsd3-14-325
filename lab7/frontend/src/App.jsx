const b1 = {
  picUrl: "https://images-eu.ssl-images-amazon.com/images/I/41jEbK-jG+L._SY264_BO1,204,203,200_QL40_FMwebp_.jpg",
  bname: "Let us REact",
  price: 799,
  rating: 4.5,
  quantity: 5
}

function Book () {
  return (
    <div>
      <img
        src={b1.picUrl}
        alt={b1.bname}
      />
      <h1>{b1.bname}</h1>
      <h2>Price: {b1.price}</h2>
      <h2>Rating: {b1.rating}</h2>
      <h2>Quantity: {b1.quantity}</h2>
    </div>
  )
}

export default function App() {

  return (
   <main>
      <h1>Hello React</h1>
      <Book/>
      <Book/>
      <Book/>
      <Book/>
   </main>
  )
}


// simple js fucnitoms return html directly 
// It must start with capital letter
// It should be treated as HTML tag