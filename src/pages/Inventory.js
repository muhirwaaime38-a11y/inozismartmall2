import React from "react";
import styles from "../styles";

function Inventory() {
    return (
        <section style={styles.merchantPage}>
            <h1 style={styles.pageTitle}>Product Inventory</h1>
            <p style={styles.muted}>Manage your store's catalog and stock levels.</p>

            <div style={styles.statsGrid}>
                <div style={styles.statCard}><p>Total Products</p><h2>1,248</h2><p>↑ 12 this week</p></div>
                <div style={styles.statCard}><p>Low Stock Items</p><h2>34</h2><p>Needs attention</p></div>
                <div style={styles.statCard}><p>AI Optimized</p><h2>86%</h2><p>Descriptions & pricing aligned</p></div>
            </div>

            <div style={styles.panel}>
                <table style={styles.table}>
                    <tbody>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock Level</th>
                            <th>AI Recommend</th>
                        </tr>
                        <tr>
                            <td>Premium Wireless Headphones</td>
                            <td>Electronics</td>
                            <td>85,000</td>
                            <td>42</td>
                            <td>On</td>
                        </tr>
                        <tr>
                            <td>Aero Glide Running Shoes</td>
                            <td>Fashion</td>
                            <td>45,000</td>
                            <td>3</td>
                            <td>On</td>
                        </tr>
                        <tr>
                            <td>Organic Rwandan Coffee Beans</td>
                            <td>Groceries</td>
                            <td>12,500</td>
                            <td>18</td>
                            <td>Off</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default Inventory;