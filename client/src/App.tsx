import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import Layout from "./layout/Layout";

import Products from "./pages/Products";
import CategoryPage from "./pages/CategoryPage";
import ProductDetailedPage from "./pages/ProductDetailedPage";
import ProtectedRoute from "./config/ProtectedRoute";

import SignUpPage from "./pages/SignUpPage";
import SigninPage from "./pages/SignInPage";
import CartPage from "./components/Cart";

import CheckOut from "./pages/CheckOut";
import AddAddress from "./components/AddAddress";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:productId" element={<ProductDetailedPage />} />
      </Route>
      <Route path="/category" element={<CategoryPage />} />
      <Route path="/signin" element={<SigninPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route element={<ProtectedRoute />}>
       <Route path="/cart" element={<CartPage />} />
       <Route path="/checkout" element={<CheckOut />} />
       <Route path="/address/add" element={<AddAddress/>} />
      </Route>
    </Routes>
  );
}

export default App;
