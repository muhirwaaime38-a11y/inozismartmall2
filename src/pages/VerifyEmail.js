import React from "react";
import styles from "../styles";

function VerifyEmail({ setPage }) {
    return (
        <div style={styles.authPage}>
            <div style={styles.authCard}>
                <div style={styles.iconBox}>✉️</div>
                <h2>Verify your email</h2>
                <p style={styles.muted}>Enter the 6-digit code sent to your email.</p>

                <div style={styles.codeBox}>
                    {[1, 2, 3, 4, 5, 6].map((box) => (
                        <input key={box} style={styles.codeInput} maxLength="1" />
                    ))}
                </div>

                <button style={styles.primaryButton} onClick={() => setPage("home")}>
                    Verify & Continue →
                </button>
            </div>
        </div>
    );
}

export default VerifyEmail;