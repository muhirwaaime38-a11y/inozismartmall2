import React from "react";
import styles from "../styles";

function VerifyIdentity({ setPage }) {
    return (
        <div style={styles.identityPage}>
            <div style={styles.authCard}>
                <div style={styles.iconBox}>🔒</div>
                <h1>Verify your identity</h1>
                <p style={styles.muted}>Enter the 6-digit security code sent to your registered device.</p>

                <div style={styles.codeBox}>
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                        <input key={n} style={styles.codeInput} maxLength="1" />
                    ))}
                </div>

                <button style={styles.primaryButton} onClick={() => setPage("home")}>
                    Verify & Secure Account
                </button>

                <p style={styles.authSwitch}>Didn’t receive the code? <button style={styles.linkButton}>Resend Code</button></p>
            </div>
        </div>
    );
}

export default VerifyIdentity;