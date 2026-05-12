import React from "react";
import styles from "../styles";

const products = [
    ["Aura Vision Smart Camera Pro 4K", "Kigali Tech Hub", "72,500 RWF"],
    ["Lumina RGB Smart Bulb 15W", "SmartHome RW", "15,000 RWF"],
    ["Fortis Biometric Smart Lock V2", "Secure Living Ltd", "145,000 RWF"],
    ["Nexus Smart Home Gateway Hub", "Kigali Tech Hub", "55,000 RWF"],
    ["EcoTemp Intelligent Thermostat", "Climate Control Rwanda", "89,000 RWF"],
    ["Vox Assist Smart Speaker Mini", "AudioPhile Kigali", "35,000 RWF"],
];

function SearchResults() {
    return (
        <section style={styles.marketPage}>
            <h1 style={styles.pageTitle}>Results for "Smart Home Devices"</h1>
            <p style={styles.muted}>Showing 69 items across 12 shops</p>

            <div style={styles.marketLayout}>
                <aside style={styles.filterBox}>
                    <h2>Filters</h2>
                    <label><input type="checkbox" defaultChecked /> Smart Lighting</label>
                    <label><input type="checkbox" defaultChecked /> Security Cameras</label>
                    <label><input type="checkbox" /> Hubs & Controllers</label>

                    <div style={styles.aiBox}>
                        <h3>✨ AI Suggestion</h3>
                        <p>Installing a central hub first may improve compatibility.</p>
                        <button style={styles.smallButton}>View Hubs</button>
                    </div>
                </aside>

                <div style={styles.productGrid}>
                    {products.map(([name, shop, price]) => (
                        <div style={styles.marketCard} key={name}>
                            <div style={styles.marketImage}>♡</div>
                            <h3>{name}</h3>
                            <p style={styles.muted}>🏬 {shop}</p>
                            <h2>{price}</h2>
                            <button style={styles.cartButton}>🛒</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default SearchResults;