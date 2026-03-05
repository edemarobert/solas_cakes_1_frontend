import { Routes, Route, Router } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ROUTES } from './constants'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppWidget from './components/WhatsAppWidget'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import CartPage from './pages/CartPage'
import CateringPage from './pages/CateringPage'
import EventPortfolioPage from './pages/EventPortfolioPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import CheckoutPage from './pages/CheckoutPage'
import PaymentSuccessPage from './pages/PaymentSuccessPage'
import CustomCakeBuilderPage from './pages/CustomCakeBuilderPage'
import OrderTrackingPage from './pages/OrderTrackingPage'
import TestimonialsPage from './pages/TestimonialsPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import UserProfilePage from './pages/UserProfilePage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminProductsPage from './pages/AdminProductsPage'
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute'
import './App.css'

function App() {
  return (
    <>
      <Helmet>
        <title>Solas Cakes - Premium Bakery & Event Planning</title>
        <meta name="description" content="From artisanal cakes to full-scale event planning, we handle every detail of your celebration." />
        <meta name="keywords" content="custom cakes, wedding cakes, event catering, Uganda" />
      </Helmet>
      <Navbar />
      <main>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.SHOP} element={<ShopPage />} />
          <Route path={ROUTES.PRODUCT_DETAILS} element={<ProductDetailsPage />} />
          <Route path={ROUTES.CART} element={<CartPage />} />
          <Route path={ROUTES.CUSTOM_BUILDER} element={<CustomCakeBuilderPage />} />
          <Route path={ROUTES.CATERING} element={<CateringPage />} />
          <Route path={ROUTES.EVENTS} element={<EventPortfolioPage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.TESTIMONIALS} element={<TestimonialsPage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
          <Route path={ROUTES.PAYMENT_SUCCESS} element={<ProtectedRoute><PaymentSuccessPage /></ProtectedRoute>} />
          <Route path={ROUTES.ORDER_TRACKING} element={<OrderTrackingPage />} />
          
          {/* Auth Routes */}
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
          
          {/* Protected Routes */}
          <Route 
            path={ROUTES.PROFILE}
            element={
              <ProtectedRoute>
                <UserProfilePage />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route
            path={ROUTES.ADMIN_DASHBOARD}
            element={
              <AdminRoute>
                <AdminDashboardPage />
              </AdminRoute>
            }
          />
          <Route
            path={ROUTES.ADMIN_PRODUCTS}
            element={
              <AdminRoute>
                <AdminProductsPage />
              </AdminRoute>
            } 
          />
        </Routes>
      </main>
      <WhatsAppWidget />
      <Footer />
    </>
  )
}

export default App
