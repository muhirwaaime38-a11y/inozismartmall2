import React from "react";
import styles from "../styles";

function Signin({ setPage }) {
    return (
        <div style={styles.authPage}>
            <div style={styles.authHeader}>
                <div style={styles.iconBox}>🤖</div>
                <h1 style={styles.brand}>InzoziSmart Mall</h1>
                <p style={styles.subtitle}>Your AI-Powered Shopping Concierge</p>
            </div>

            <div style={styles.authCard}>
                <h2>Welcome back</h2>
                <p style={styles.muted}>Please enter your details to sign in.</p>

                <label style={styles.label}>Email Address</label>
                <input style={styles.input} type="email" placeholder="Enter your email" />

                <label style={styles.label}>Password</label>
                <input style={styles.input} type="password" placeholder="••••••••" />

                <button style={styles.textLink} onClick={() => setPage("forgotPassword")}>
                    Forgot Password?
                </button>

                <button style={styles.primaryButton} onClick={() => setPage("home")}>
                    Sign In
                </button>

                <div style={styles.divider}>
                    <span style={styles.line}></span>
                    <span style={styles.smallText}>Or continue with</span>
                    <span style={styles.line}></span>
                </div>

                <button style={styles.googleButton}>Sign in with Google</button>
            </div>

            <p style={styles.authSwitch}>
                Don’t have an account?{" "}
                <button style={styles.linkButton} onClick={() => setPage("signup")}>
                    Sign Up
                </button>
            </p>
        </div>
    );
}

export default Signin;