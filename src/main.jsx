import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './Pages/Root/Root';
import Home from './Pages/Home/Home';
import Login from './Pages/Login/Login';
import Register from './Pages/Register/Register';
import AuthProvider from './Components/AuthProvider/AuthProvider';
import AllProducts from './Pages/AllProducts/AllProducts';
import ProductDetails from './Pages/ProductDetails/ProductDetails'; 
import CartPage from './Pages/CartPage/CartPage';
import CheckoutPage from './Pages/CheckoutPage/CheckoutPage';
import Dashboard from './Pages/Admin/Dashboard/Dashboard';
import AddProduct from './Pages/Admin/AddProduct/AddProduct';
import ManageProducts from './Pages/Admin/ManageItems/ManageItems';
import ManageUsers from './Pages/Admin/ManageUsers/ManageUsers';
import ManageOrders from './Pages/Admin/AllOrder/AllOrder';
import AdminHome from './Components/AdminHome/AdminHome';
import NewArrivals from './Pages/NewArrivals/NewArrivals';
import BestSellers from './Pages/BestSellers/BestSellers';
import ErrorPage from './Pages/ErrorPage/ErrorPage';
import Support from './Pages/Support/Support';
import MyOrder from './Pages/MyOrder/MyOrder';
import Profile from './Pages/Profile/Profile';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {   
        path: "/", 
        Component: Home,
      },
      {   
        path: "/allProducts", 
        Component: AllProducts,
      },
      {   
        path: "/product/:id", 
        Component: ProductDetails,
      },
      {   
        path: "/cart", 
        Component: CartPage,
      },
      {   
        path: "/checkout", 
        Component: CheckoutPage,
      },
      {   
        path: "/newarrival", 
        Component: NewArrivals,
      },
      {   
        path: "/bestseller", 
        Component: BestSellers,
      },
      {   
        path: "/contact", 
        Component: Support,
      },
      {   
        path: "/my-order", 
        Component: MyOrder,
      },
    ]
  },
  {   
    path: "/signIn", 
    Component: Login,
    errorElement: <ErrorPage />,
  },
  {   
    path: "/profile", 
    Component: Profile,
    errorElement: <ErrorPage />,
  },
  {   
    path: "/signUp", 
    Component: Register,
       errorElement: <ErrorPage />,
  },
  {
    path: "/dashboard", 
    Component: Dashboard,
        errorElement: <ErrorPage />,
        
    children: [
      {path: "add-product", Component:AddProduct},
      {path: "manage-items", Component:ManageProducts},
      {path: "all-users", Component:ManageUsers},
      {path: "all-orders", Component:ManageOrders},
      {path: "adminHome", Component: AdminHome},
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <AuthProvider>
       <RouterProvider router={router} />
     </AuthProvider>
  </StrictMode>,
)