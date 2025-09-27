import {Signup} from "./pages/general/signup.tsx";
import {createBrowserRouter} from "react-router-dom";
import {Login} from "./pages/general/login.tsx";
import {Layout} from "./pages/auth/layout.tsx";
import {Profile} from "./pages/auth/profile.tsx";
import {Posts} from "./pages/auth/posts.tsx";
import {Settings} from "./pages/settings/settings.tsx";
import {Home} from "./pages/home/home.tsx";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Home/>
    },
    {
        path: "signup",
        element: <Signup/>

    },
    {
        path: "login",
        element: <Login/>
    },
    {
        path: "profile",
        element: <Layout/>,
        children: [
            {path: "", element: <Profile/>},
            {path: "posts", element: <Posts/>},
            {path: 'settings', element: <Settings/>}
        ]
    },
])