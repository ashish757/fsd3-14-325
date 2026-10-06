import {b1, b2} from './data/books.js'
import Book from './components/Book.jsx'
import Fruit from './components/Fruit.jsx'


export default function App() {

  return (
   <main>
      <h1>Hello React</h1>
      <Book book={b1}/>
      <Book book={b2}/>

      <Fruit />
   </main>
  )
}


// simple js fucnitoms return html directly 
// It must start with capital letter
// It should be treated as HTML tag