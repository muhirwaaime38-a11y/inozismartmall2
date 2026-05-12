import React from "react";
import styles from "../styles";

function ResetPassword({ setPage }) {
    return (
        <div style={styles.authPage}>
            <div style={styles.authCard}>
                <div style={styles.iconBox}>🔄</div>
                <h2>Reset Password</h2>
                <p style={styles.muted}>Create a new secure password.</p>

                <label style={styles.label}>New Password</label>
                <input style={styles.input} type="password" placeholder="••••••••" />

                <label style={styles.label}>Confirm Password</label>
                <input style={styles.input} type="password" placeholder="••••••••" />

                <button style={styles.primaryButton} onClick={() => setPage("signin")}>
                    Update Password →
                </button>
            </div>
        </div>
    );
}

export default ResetPassword;