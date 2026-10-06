export default function Book (props) {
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