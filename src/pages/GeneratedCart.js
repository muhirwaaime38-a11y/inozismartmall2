import React from "react";
import styles from "../styles";

const cartItems = [
    ["Running Shoes Pro", "Kigali Sports Hub", "45,000 RWF"],
    ["Smart Watch Series 4", "Tech Center Remera", "35,000 RWF"],
    ["Wireless Earbuds", "Gadget Plus KCT", "18,500 RWF"],
];

function GeneratedCart() {
    return (
        <section style={styles.cartPage}>
            <div style={styles.cartLeft}>
                <h1 style={styles.pageTitle}>AI Generated Cart</h1>
                <p>Your personalized shopping list based on recent queries and deals in Kigali.</p>

                <div style={styles.budgetBox}>
                    <b>Budget Tracker</b>
                    <h2>98,500 RWF / 100,000 RWF</h2>
                    <div style={styles.progressBar}><span></span></div>
                </div>

                {cartItems.map(([name, shop, price]) => (
                    <div style={styles.cartItem} key={name}>
                        <div style={styles.cartImage}>🛍️</div>
                        <div>
                            <h2>{name}</h2>
                            <p>{shop}</p>
                            <b>{price}</b>
                        </div>
                    </div>
                ))}

                <button style={styles.outlineButton}>⟳ Recalculate Unlocked</button>
                <button style={styles.orangeButton}>Proceed to Checkout →</button>
            </div>

            <div style={styles.mapBox}>
                <h3>3 Shops Nearby</h3>
                <div style={styles.mapShape}>📍</div>
            </div>
        </section>
    );
}

export default GeneratedCart;