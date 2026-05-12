import React from "react";
import styles from "../styles";

import electronicsImg from "../images/electronics.jpg";
import fashionImg from "../images/fashion.jpg";
import groceriesImg from "../images/groceries.jpg";
import beautyImg from "../images/Beautyandhaircut.jpg";
import servicesImg from "../images/services.jpg";

function MallDirectory() {
    const shops = [
        ["Electronics", electronicsImg, "Smartphones, laptops, and smart home devices."],
        ["Fashion", fashionImg, "Men’s and women’s apparel, footwear, and accessories."],
        ["Concierge Services", servicesImg, "Book professional services and consultations."],
        ["Beauty & Care", beautyImg, "Skincare, cosmetics, and personal grooming."],
        ["Groceries", groceriesImg, "Fresh produce, pantry staples, and gourmet local goods."],
    ];

    return (
        <section style={styles.marketPage}>
            <div style={styles.marketLayout}>
                <aside style={styles.filterBox}>
                    <h2>Filters</h2>
                    <label><input type="checkbox" defaultChecked /> All Categories</label>
                    <label><input type="checkbox" /> Electronics</label>
                    <label><input type="checkbox" /> Fashion & Apparel</label>
                    <label><input type="checkbox" /> Home & Living</label>
                    <label><input type="checkbox" /> Concierge Services</label>
                    <button style={styles.orangeButton}>Apply Filters</button>
                </aside>

                <div>
                    <h1 style={styles.pageTitle}>Mall Directory</h1>
                    <p style={styles.muted}>Explore verified retailers and premium services.</p>

                    <div style={styles.productGrid}>
                        {shops.map(([title, img, desc]) => (
                            <div key={title} style={styles.marketCard}>
                                <div
                                    style={{
                                        ...styles.marketImage,
                                        backgroundImage: `linear-gradient(rgba(0,0,0,.15), rgba(0,0,0,.55)), url(${img})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                    }}
                                >
                                    <h2>{title}</h2>
                                </div>
                                <p>{desc}</p>
                                <button style={styles.linkButton}>Browse Shop →</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default MallDirectory;