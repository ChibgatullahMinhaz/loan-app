import { createBrowserRouter } from "react-router";
import App from "../App";
import NotFound from "../NotFound/NotFound";
import Home from "../Page/Home";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />
            }
        ]
    },
    {
        path: '*',
        element: <NotFound />
    }
]);

export default router;