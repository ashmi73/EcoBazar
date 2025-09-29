
import { RouterProvider } from "react-router";
import route from "./Routes/Route";
// import Footer from "./component/Footer";




const App: React.FC = () => {
    return (
        <div>
            <RouterProvider router={route}/>;
            {/* <Footer/> */}
        </div>
    )
}

export default App;


//routing 
//layout