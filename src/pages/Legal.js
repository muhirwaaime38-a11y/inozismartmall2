import React from "react";
import styles from "../styles";

function Legal() {
    return (
        <section style={styles.card}>
            <p style={styles.muted}>LEGAL & COMPLIANCE</p>
            <h1 style={styles.pageTitle}>Terms of Service & Privacy Policy</h1>

            <h2>1. Introduction</h2>
            <p>Welcome to InzoziSmart. These terms govern your use of our AI Concierge platform and marketplace services.</p>

            <h2>2. AI Concierge Interactions</h2>
            <p>Our AI Concierge provides personalized shopping suggestions. Final purchasing decisions remain the responsibility of the user.</p>

            <h2>3. Data Usage & Privacy</h2>
            <p>We collect only the data required to provide secure and personalized shopping experiences.</p>

            <div style={styles.aiBox}>
                <h3>Commitment to Security</h3>
                <p>Your financial transactions and personal data are protected using secure practices.</p>
            </div>

            <h2>4. User Responsibilities</h2>
            <p>Users agree to use the platform responsibly and protect their login information.</p>
        </section>
    );
}

export default Legal;