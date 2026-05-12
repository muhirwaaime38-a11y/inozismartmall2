import React from "react";
import styles from "../styles";

function ReservationConfirmed({ setPage }) {
    return (
        <section style={styles.confirmPage}>
            <div style={styles.successIcon}>✓</div>
            <h1>Reservation Confirmed</h1>
            <p>Your items are reserved and ready for pickup at InzoziSmart Mall.</p>

            <div style={styles.confirmCard}>
                <div>
                    <p style={styles.muted}>PICKUP CODE</p>
                    <h1>X7B-9Q2</h1>
                    <p>Valid for 48 hours</p>
                </div>

                <div style={styles.qrBox}>▦</div>
            </div>

            <div style={styles.panel}>
                <h2>Your Itinerary</h2>
                <p><b>Kigali Tech Hub</b> — Sony Noise Cancelling Headphones</p>
                <p><b>Rwanda Heritage Wear</b> — Traditional Imigongo Pattern Shirt</p>
            </div>

            <button style={styles.outlineButton}>Print Ticket</button>
            <button style={styles.orangeSmallButton} onClick={() => setPage("home")}>Return to Home</button>
        </section>
    );
}

export default ReservationConfirmed;