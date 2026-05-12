import React from "react";
import styles from "../styles";

function CustomerDirectory() {
    return (
        <section style={styles.merchantPage}>
            <h1 style={styles.pageTitle}>Customer Directory</h1>
            <p style={styles.muted}>Manage and view your registered shoppers.</p>

            <input style={styles.input} placeholder="Search by name, email, or ID..." />

            <div style={styles.panel}>
                <table style={styles.table}>
                    <tbody>
                        <tr><th>Customer</th><th>Total Orders</th><th>Lifetime Value</th><th>Last Visit</th></tr>
                        <tr><td>Aline Dusabe</td><td>42</td><td>RWF 1,250,000</td><td>Today</td></tr>
                        <tr><td>Jean Claude</td><td>14</td><td>RWF 420,000</td><td>Oct 12</td></tr>
                        <tr><td>Grace Uwase</td><td>89</td><td>RWF 3,100,500</td><td>Yesterday</td></tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default CustomerDirectory;