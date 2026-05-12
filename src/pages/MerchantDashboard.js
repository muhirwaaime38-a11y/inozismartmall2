import React from "react";
import styles from "../styles";

function MerchantDashboard() {
    return (
        <section style={styles.merchantPage}>
            <h1 style={styles.pageTitle}>Welcome back, Kigali Central Shop</h1>
            <p style={styles.muted}>Here is what is happening with your store today.</p>

            <div style={styles.statsGrid}>
                <div style={styles.statCard}><p>Total Reservations Today</p><h2>42</h2></div>
                <div style={styles.statCardDark}><p>Pending Pickups</p><h2>15</h2></div>
                <div style={styles.statCard}><p>Daily Earnings</p><h2>RWF 145,000</h2></div>
            </div>

            <div style={styles.panel}>
                <h2>Recent Activity</h2>
                <table style={styles.table}>
                    <tbody>
                        <tr><th>Order ID</th><th>Customer</th><th>Status</th><th>Amount</th></tr>
                        <tr><td>#ORD-092</td><td>Moses K.</td><td>Pending</td><td>RWF 12,500</td></tr>
                        <tr><td>#ORD-091</td><td>Aline U.</td><td>Ready</td><td>RWF 45,000</td></tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default MerchantDashboard;