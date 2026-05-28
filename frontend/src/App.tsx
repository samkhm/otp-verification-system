import {
  BrowserRouter,
  Navigate,
  Route,
  Routes
} from "react-router-dom"

import LogReg from "./authentication/LogReg"
import Verify from "./authentication/very/Verify"
import Login from "./authentication/login/Login"

export default function App() {

  return (

      <BrowserRouter>

          <Routes>

              <Route
                  path="/register"
                  element={<LogReg />}
              />

              <Route
                  path="/verify"
                  element={<Verify />}
              />

              {/* fallback route */}
              <Route
                  path="*"
                  element={<Navigate to="/register" />}
              />

              <Route path="/login" element={ <Login/>} />

          </Routes>

      </BrowserRouter>
  )
}