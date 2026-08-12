import React from "react";
import { Route, Routes } from "react-router-dom";
import ClientLayout from "./components/layout/ClientLayout";
import AdminLayout from "./components/layout/AdminLayout";
import Home from "./pages/Home";
import { Toaster } from "sonner";
import LogIn from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import CollectionPage from "./pages/CollectionPage";
import ProductDetails from "./components/products/ProductDetails";
import CheckOutPage from "./pages/CheckOutPage";
import PaymenyPage from "./pages/PaymentPage";
import AdminHome from "./components/admin/AdminHome";
import ManageUsers from "./components/admin/ManageUsers";
import ManageProducts from "./components/admin/ManageProducts";
import EditProductPage from "./components/admin/EditProductPage";
import ManageOrders from "./components/admin/ManageOrders";

function App() {
  return (
    <>
      <Toaster position="top-center" />
      <Routes>
        {/* client pages */}
        <Route path="/" element={<ClientLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<LogIn />} />
          <Route path="signUp" element={<SignUp />} />
          <Route path="profile" element={<Profile />} />
          <Route path="collections/:collection" element={<CollectionPage />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="checkout" element={<CheckOutPage />} />
          <Route path="payment" element={<PaymenyPage />} />
        </Route>

        {/* admin pages */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminHome />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="products" element={<ManageProducts />} />
          <Route path="products/:id/edit" element={<EditProductPage />} />
          <Route path="orders" element={<ManageOrders />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
