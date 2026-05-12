import React from "react";
import styles from "../styles";
import electronicsImg from "../images/electronics.jpg";
import fashionImg from "../images/fashion.jpg";
import groceriesImg from "../images/groceries.jpg";

function MerchantCategories() {
    const categories = [
        ["Electronics", "EL-101", "450 Items", electronicsImg],
        ["Apparel & Fashion", "FA-204", "820 Items", fashionImg],
        ["Groceries", "GR-315", "315 Items", groceriesImg],
    ];

    return (
        <section style={styles.merchantPage}>
            <h1 style={styles.pageTitle}>Categories</h1>
            <p style={styles.muted}>Manage product organization and catalog structure.</p>

            <div style={styles.categoryGrid}>
                {categories.map(([title, id, items, image]) => (
                    <div key={id} style={styles.categoryCard}>
                        <div
                            style={{
                                ...styles.categoryImage,
                                backgroundImage: `linear-gradient(rgba(0,0,0,.15), rgba(0,0,0,.55)), url(${image})`,
                            }}
                        >
                            <span>{id}</span>
                        </div>
                        <h2>{title}</h2>
                        <p>{items}</p>
                        <button style={styles.smallButton}>Manage</button>
                    </div>
                ))}

                <div style={styles.addCategoryCard}>
                    <h2>+</h2>
                    <h3>Add Category</h3>
                    <p>Create a new product grouping</p>
                </div>
            </div>
        </section>
    );
}

export default MerchantCategories;