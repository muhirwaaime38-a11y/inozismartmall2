import React from "react";
import styles from "../styles";

function Categories() {
    const items = [
        ["Electronics", "View"],
        ["Clothing", "View"],
        ["Home Appliances", "View"],
        ["Beauty", "View"],
    ];

    return (
        <section style={styles.card}>
            <h1 style={styles.pageTitle}>Browse Categories</h1>
            <div style={styles.grid}>
                {items.map(([name, price]) => (
                    <div key={name} style={styles.productCard}>
                        <div style={styles.imageBox}>Image</div>
                        <h3>{name}</h3>
                        <p>{price}</p>
                        <button style={styles.smallButton}>View</button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Categories;