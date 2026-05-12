import React from "react";
import styles from "../styles";

function AddProduct() {
    return (
        <section style={styles.merchantPage}>
            <h1 style={styles.pageTitle}>Add New Product</h1>

            <div style={styles.twoColumns}>
                <div>
                    <div style={styles.panel}>
                        <h2>Basic Information</h2>

                        <label style={styles.label}>Product Name</label>
                        <input style={styles.input} placeholder="e.g. Rwandan Single Origin Coffee Beans - 500g" />

                        <label style={styles.label}>Product Description</label>
                        <textarea style={styles.textarea} placeholder="Describe the features, benefits, and details of your product..." />
                    </div>

                    <div style={styles.panel}>
                        <h2>Media</h2>
                        <div style={styles.uploadBox}>
                            <h3>☁️</h3>
                            <p>Drag and drop images here</p>
                            <button style={styles.smallButton}>Select Files</button>
                        </div>
                    </div>
                </div>

                <div>
                    <div style={styles.panel}>
                        <h3>AI Assistant Suggestion</h3>
                        <p style={styles.muted}>Products with precise categorization and SKU details appear in more search results.</p>
                    </div>

                    <div style={styles.panel}>
                        <h3>Organization</h3>
                        <label style={styles.label}>Category</label>
                        <select style={styles.input}>
                            <option>Select a category...</option>
                            <option>Electronics</option>
                            <option>Fashion</option>
                            <option>Groceries</option>
                        </select>

                        <label style={styles.label}>Tags / Labels</label>
                        <input style={styles.input} placeholder="Coffee, Local, Organic" />
                    </div>

                    <div style={styles.panel}>
                        <h3>Pricing & Inventory</h3>
                        <label style={styles.label}>Price (RWF)</label>
                        <input style={styles.input} placeholder="RWF 0" />

                        <label style={styles.label}>Inventory Count</label>
                        <input style={styles.input} placeholder="0" />

                        <label style={styles.label}>SKU</label>
                        <input style={styles.input} placeholder="e.g. COF-001" />
                    </div>
                </div>
            </div>

            <div style={styles.actionBar}>
                <button style={styles.outlineButton}>Save as Draft</button>
                <button style={styles.orangeSmallButton}>Publish Product</button>
            </div>
        </section>
    );
}

export default AddProduct;