import { useState } from "react"
import Navbar from "./component/navbar"
import NewsBoards from "./component/NewsBoard"

const App = () => {
  const [category, setCategory] = useState("general");

  return (
    <>
      <Navbar setCategory={setCategory}/>
      <NewsBoards category={category}/>
    </>
  )
}

export default App