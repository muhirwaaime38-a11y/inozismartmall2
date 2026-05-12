import React from "react";
import styles from "../styles";

import electronicsImg from "../images/electronics.jpg";
import fashionImg from "../images/fashion.jpg";
import groceriesImg from "../images/groceries.jpg";
import hotelsImg from "../images/hotels.jpg";
import beautyImg from "../images/Beautyandhaircut.jpg";
import servicesImg from "../images/services.jpg";

function Home({ setPage }) {
    const cards = [
        ["Fashion", fashionImg],
        ["Services", servicesImg],
        ["Groceries", groceriesImg],
        ["Electronics", electronicsImg],
        ["Hotels", hotelsImg],
        ["Beauty & Haircut", beautyImg],
    ];

    return (
        <>
            <section style={styles.hero}>
                <h1 style={styles.heroTitle}>Your Smart Shopping Concierge</h1>
                <p style={styles.heroText}>
                    Tell our AI what you need and your budget, and we'll find the best matches in Kigali.
                </p>

                <div style={styles.searchBox}>
                    <textarea
                        style={styles.heroInput}
                        placeholder="e.g., Haircut, 2 shirts, and shoes in Gasabo for under 100,000 RWF"
                    />
                    <button style={styles.orangeButton} onClick={() => setPage("chat")}>
                        Generate My Cart ✨
                    </button>
                </div>
            </section>

            <section style={styles.trendingSection}>
                <h2 style={styles.sectionTitle}>Trending Now in Kigali</h2>
                <div style={styles.trendingGrid}>
                    {cards.map(([title, image]) => (
                        <div
                            key={title}
                            style={{
                                ...styles.trendingCard,
                                backgroundImage: `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.60)), url(${image})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                        >
                            <div style={styles.trendingBottom}>
                                <h3 style={styles.trendingTitle}>{title}</h3>
                                <span style={styles.arrow}>→</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}

export default Home;