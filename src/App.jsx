import { Link, Route, Routes } from "react-router-dom"
import ResumeForm from "./components/ResumeForm"

const App = () => {
  return (
    <>
        <div>Hello i am hasmi a dedicated fullstack developer who loves to write code </div>

        <Link to="/form" className="text-blue-500 underline mb-4">
          Go to Resume Form
        </Link>

        <Routes>
          <Route path="/form" element={<ResumeForm/>}/>
        </Routes>
    </>

  )
}

export default App