import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './state/auth.jsx'
import { CartProvider } from './state/cart.jsx'
import { Layout } from './ui/Layout.jsx'
import { HomePage } from './ui/pages/HomePage.jsx'
import { RestaurantPage } from './ui/pages/RestaurantPage.jsx'
import { CartPage } from './ui/pages/CartPage.jsx'
import { LoginPage } from './ui/pages/LoginPage.jsx'
import { SignupPage } from './ui/pages/SignupPage.jsx'
import { CheckoutPage } from './ui/pages/CheckoutPage.jsx'
import { WelcomeModal } from './ui/WelcomeModal.jsx'

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WelcomeModal />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/restaurant/:restaurantId" element={<RestaurantPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </CartProvider>
    </AuthProvider>
  )
}
