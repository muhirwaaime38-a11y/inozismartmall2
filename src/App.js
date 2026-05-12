import React, { useState } from "react";
import styles from "./styles";

import Home from "./pages/Home";
import Chat from "./pages/Chat";
import Categories from "./pages/Categories";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";
import MerchantDashboard from "./pages/MerchantDashboard";
import MerchantCategories from "./pages/MerchantCategories";
import CustomerDirectory from "./pages/CustomerDirectory";
import SearchResults from "./pages/SearchResults";
import ProductDetails from "./pages/ProductDetails";
import GeneratedCart from "./pages/GeneratedCart";
import Inventory from "./pages/Inventory";
import AddProduct from "./pages/AddProduct";
import PersonalInfo from "./pages/PersonalInfo";
import MallDirectory from "./pages/MallDirectory";
import ReservationConfirmed from "./pages/ReservationConfirmed";
import Legal from "./pages/Legal";
import Notifications from "./pages/Notifications";
import VerifyIdentity from "./pages/VerifyIdentity";
import OrderHistory from "./pages/OrderHistory";

function App() {
    const [page, setPage] = useState("home");

    return (
        <div style={styles.site}>
            <header style={styles.topNav}>
                <h2 style={styles.logo} onClick={() => setPage("home")}>InzoziSmartMall</h2>

                <nav style={styles.navLinks}>
                    <button style={styles.navLink} onClick={() => setPage("home")}>Home</button>
                    <button style={styles.navLink} onClick={() => setPage("categories")}>Categories</button>
                    <button style={styles.navLink} onClick={() => setPage("chat")}>How it Works</button>
                    <button style={styles.navLink} onClick={() => setPage("merchantDashboard")}>Merchant Dashboard</button>
                    <button style={styles.navLink} onClick={() => setPage("merchantCategories")}>Merchant Categories</button>
                    <button style={styles.navLink} onClick={() => setPage("customers")}>Customers</button>
                    <button style={styles.navLink} onClick={() => setPage("searchResults")}>Search Results</button>
                    <button style={styles.navLink} onClick={() => setPage("productDetails")}>Product Details</button>
                    <button style={styles.navLink} onClick={() => setPage("generatedCart")}>AI Cart</button>
                    <button style={styles.navLink} onClick={() => setPage("inventory")}>Inventory</button>
                </nav>

                <div>
                    <button style={styles.signInBtn} onClick={() => setPage("signin")}>Sign In</button>
                    <button style={styles.signUpBtn} onClick={() => setPage("signup")}>Sign Up</button>
                </div>
            </header>

            <main style={styles.main}>
                {page === "home" && <Home setPage={setPage} />}
                {page === "chat" && <Chat />}
                {page === "categories" && <Categories />}
                {page === "signin" && <Signin setPage={setPage} />}
                {page === "signup" && <Signup setPage={setPage} />}
                {page === "forgotPassword" && <ForgotPassword setPage={setPage} />}
                {page === "resetPassword" && <ResetPassword setPage={setPage} />}
                {page === "verifyEmail" && <VerifyEmail setPage={setPage} />}
                {page === "merchantDashboard" && <MerchantDashboard />}
                {page === "merchantCategories" && <MerchantCategories />}
                {page === "customers" && <CustomerDirectory />}
                {page === "searchResults" && <SearchResults />}
                {page === "productDetails" && <ProductDetails />}
                {page === "generatedCart" && <GeneratedCart />}
                {page === "inventory" && <Inventory />}
            </main>

            <footer style={styles.footer}>
                <div>
                    <h3 style={styles.footerLogo}>InzoziSmartMall</h3>
                    <p style={styles.footerText}>© 2026 InzoziSmart Mall. Crafted for Kigali.</p>
                </div>

                <div style={styles.footerLinks}>
                    <button onClick={() => setPage("signin")}>Privacy Policy</button>
                    <button onClick={() => setPage("chat")}>Help Center</button>
                    <button onClick={() => setPage("merchantDashboard")}>Vendor Portal</button>
                </div>
            </footer>
        </div>
    );
}

export default App;