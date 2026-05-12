import React from "react";
import styles from "../styles";

function ProductDetails() {
    return (
        <section style={styles.marketPage}>
            <div style={styles.productDetailLayout}>
                <div>
                    <div style={styles.bigProductImage}>⌚</div>
                    <div style={styles.thumbnailRow}>
                        <div style={styles.thumbnail}>1</div>
                        <div style={styles.thumbnail}>2</div>
                        <div style={styles.thumbnail}>3</div>
                    </div>
                </div>

                <div style={styles.detailCard}>
                    <span style={styles.badge}>PREMIUM TECH</span>
                    <h1>Kigali SmartConnect Pro Series 4</h1>
                    <p>⭐ 4.8 reviews</p>
                    <h1>RWF 145,000</h1>

                    <button style={styles.orangeButton}>🛒 Add to Cart</button>
                    <button style={styles.outlineButton}>✨ Lock in my AI Cart</button>

                    <h2>Product Description</h2>
                    <p>
                        A durable smart watch with health tracking, GPS, water resistance,
                        and long battery life.
                    </p>
                </div>
            </div>

            <h2>Curated For You</h2>
            <div style={styles.productGrid}>
                <div style={styles.marketCard}><div style={styles.marketImage}>🎧</div><h3>Wireless Earbuds</h3><h2>RWF 45,000</h2></div>
                <div style={styles.marketCard}><div style={styles.marketImage}>💼</div><h3>Laptop Sleeve</h3><h2>RWF 18,500</h2></div>
                <div style={styles.marketCard}><div style={styles.marketImage}>🔋</div><h3>Charging Bank</h3><h2>RWF 25,000</h2></div>
            </div>
        </section>
    );
}

export default ProductDetails;