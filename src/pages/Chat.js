import React from "react";
import styles from "../styles";

function Chat() {
    return (
        <section style={styles.card}>
            <h1 style={styles.pageTitle}>AI Concierge Chat</h1>
            <p>Ask the AI assistant to help you find products, compare prices, and recommend items.</p>

            <div style={styles.chatBox}>
                <p><b>AI:</b> Hello! What are you shopping for today?</p>
                <p><b>User:</b> I need a laptop for school.</p>
            </div>

            <input style={styles.input} placeholder="Type your message..." />
            <button style={styles.primaryButton}>Send</button>
        </section>
    );
}

export default Chat;