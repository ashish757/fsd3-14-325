const b1 = {
  picUrl: "https://images-eu.ssl-images-amazon.com/images/I/41jEbK-jG+L._SY264_BO1,204,203,200_QL40_FMwebp_.jpg",
  bname: "Let us REact",
  price: 8219,
  rating: 4.5,
  quantity: 10
}

function Book () {
  return (
    <div>
      <img
        src="https://images-eu.ssl-images-amazon.com/images/I/41jEbK-jG+L._SY264_BO1,204,203,200_QL40_FMwebp_.jpg"
        alt="Book Cover"
      />
      <h1>Let us REact</h1>
      <h2>Price: 8219</h2>
      <h2>Rating: 4.5</h2>
      <h2>Quantity: 10</h2>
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