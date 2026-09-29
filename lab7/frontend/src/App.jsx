const b1 = {
  picUrl: "https://images-eu.ssl-images-amazon.com/images/I/41jEbK-jG+L._SY264_BO1,204,203,200_QL40_FMwebp_.jpg",
  bname: "Let us REact",
  price: 799,
  rating: 4.5,
  quantity: 5
}

const b2 = {
  picUrl: "https://images-eu.ssl-images-amazon.com/images/I/41jEbK-jG+L._SY264_BO1,204,203,200_QL40_FMwebp_.jpg",
  bname: "Let us REact",
  price: 1799,
  rating: 5,
  quantity: 3
}

function Book (props) {
  console.log(props)
  return (
    <div>
      <img
        src={props.book.picUrl}
        alt={props.book.bname}
      />
      <h1>{props.book.bname}</h1>
      <h2>Price: {props.book.price}</h2>
      <h2>Rating: {props.book.rating}</h2>
      <h2>Quantity: {props.book.quantity}</h2>
    </div>
  )
}

export default function App() {

  return (
   <main>
      <h1>Hello React</h1>
      <Book book={b1}/>
      <Book book={b2}/>
   </main>
  )
}


// simple js fucnitoms return html directly 
// It must start with capital letter
// It should be treated as HTML tag