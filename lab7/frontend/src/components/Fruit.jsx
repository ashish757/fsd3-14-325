

const Listitem = (props) => {
  return (
      <li>{props.name}</li>
  )
}

const fruits = ['Apple', 'Banana', 'Orange']

export default function Fruit() {
  return (
    <>
     <ul>
        {
            fruits.map((fruit, index) => {
                return <Listitem key={index} name={fruit} />
            })
        }
     </ul>
    </>
  )
}