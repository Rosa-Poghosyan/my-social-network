import './App.css'
import {router} from "./route.config.tsx";
import {RouterProvider} from "react-router-dom";
import {Loader} from "./components/loader.tsx";

export default function App() {

    return  (
        <div style={{position: "relative"}}>
            <Loader>
                <RouterProvider router={router} />
            </Loader>
        </div>
    )


}
