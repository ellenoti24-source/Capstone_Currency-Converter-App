import { Route, createRoutesFromElements, createBrowserRouter  } from "react-router"
import { HomePage } from "./screens/home/Home"

export const router = createBrowserRouter(createRoutesFromElements(
  <Route>
      <Route path="/" index element={ <HomePage /> } />
      <Route path=":currency" />
  </Route>
))