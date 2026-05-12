import React from "react";
import styles from "../styles";

function PersonalInfo() {
    return (
        <section style={styles.merchantPage}>
            <div style={styles.settingsLayout}>
                <aside style={styles.settingsSide}>
                    <h2>Settings</h2>
                    <button style={styles.activeSideBtn}>Personal Info</button>
                    <button style={styles.sideBtn}>Delivery Addresses</button>
                    <button style={styles.sideBtn}>Payment Methods</button>
                    <button style={styles.sideBtn}>Notification Preferences</button>
                </aside>

                <div style={styles.panel}>
                    <h1>Personal Info</h1>
                    <p style={styles.muted}>Update your personal details and public profile.</p>

                    <div style={styles.profileRow}>
                        <div style={styles.avatar}>👤</div>
                        <button style={styles.outlineButton}>Change Photo</button>
                    </div>

                    <div style={styles.formGrid}>
                        <input style={styles.input} placeholder="First Name" defaultValue="Sarah" />
                        <input style={styles.input} placeholder="Last Name" defaultValue="Jenkins" />
                    </div>

                    <input style={styles.input} placeholder="Email Address" defaultValue="sarah.jenkins@example.com" />
                    <input style={styles.input} placeholder="Phone Number" defaultValue="+250 788 123 456" />

                    <button style={styles.orangeSmallButton}>Save Changes</button>
                </div>
            </div>
        </section>
    );
}

export default PersonalInfo;