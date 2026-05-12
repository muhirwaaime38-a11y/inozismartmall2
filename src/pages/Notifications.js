import React from "react";
import styles from "../styles";

function Notifications() {
    const notes = [
        ["🍽️", "Your reservation is ready", "Your table for 2 at Heaven Restaurant is ready.", "Just now"],
        ["🏷️", "Price drop on your locked item", "The Sony headphones you locked are now 15% off.", "2 hours ago"],
        ["📦", "Stock alert for item X", "The limited edition sneakers are back in stock.", "Yesterday"],
        ["✨", "Concierge Recommendation", "You might like the new autumn collection at Boutique Kigali.", "Oct 24"],
    ];

    return (
        <section style={styles.marketPage}>
            <h1 style={styles.pageTitle}>Notifications</h1>
            <p style={styles.muted}>Stay updated on your mall activity.</p>

            {notes.map(([icon, title, text, time]) => (
                <div key={title} style={styles.notificationCard}>
                    <div style={styles.noteIcon}>{icon}</div>
                    <div>
                        <h3>{title}</h3>
                        <p>{text}</p>
                    </div>
                    <span style={styles.muted}>{time}</span>
                </div>
            ))}
        </section>
    );
}

export default Notifications;