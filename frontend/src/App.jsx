import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";
import TopSelling from "./pages/TopSelling"
import Shop from "./pages/Shop"
// import Nabvar from './components/Navbar';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PrivateRouter from './components/PrivateRouter';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Navbar from './components/Navbar';
import Browse from './components/Browse';
import Testimonials from './components/testimonials ';
import Footer from './components/Footer';


function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Hero />
                            <Brands />
                            <ProductList />
                            <TopSelling />
                            <Browse />
                            <Testimonials />
                            <Footer />
                        </>
                    }
                />
                <Route path='/products' element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<CartPage />} />

                <Route element={<PrivateRouter />}>
                    <Route path="/checkout" element={<CheckoutPage />} />
                </Route>

                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
            </Routes>
        </Router>
    );

}

export default App;