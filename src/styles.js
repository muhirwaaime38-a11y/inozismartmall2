const styles = {
    site: {
        minHeight: "100vh",
        background: "#f7f8ff",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
    },

    topNav: {
        minHeight: "55px",
        background: "white",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 36px",
        gap: "20px",
        flexWrap: "wrap",
    },

    logo: {
        color: "#00445f",
        cursor: "pointer",
        margin: 0,
        fontSize: "22px",
        fontWeight: "bold",
    },

    navLinks: {
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
    },

    navLink: {
        border: "none",
        background: "transparent",
        cursor: "pointer",
        fontSize: "14px",
        color: "#0f172a",
    },

    signInBtn: {
        border: "none",
        background: "transparent",
        marginRight: "15px",
        cursor: "pointer",
        color: "#0f172a",
    },

    signUpBtn: {
        background: "#fea619",
        border: "none",
        padding: "10px 18px",
        borderRadius: "8px",
        cursor: "pointer",
        color: "white",
        fontWeight: "bold",
    },

    main: {
        flex: 1,
    },

    hero: {
        textAlign: "center",
        padding: "90px 20px 70px",
    },

    heroTitle: {
        color: "#00445f",
        fontSize: "42px",
        marginBottom: "20px",
    },

    heroText: {
        color: "#374151",
        maxWidth: "600px",
        margin: "0 auto 45px",
        lineHeight: "1.6",
        fontSize: "18px",
    },

    searchBox: {
        maxWidth: "760px",
        margin: "0 auto",
        background: "white",
        padding: "22px",
        borderRadius: "14px",
        boxShadow: "0 16px 35px rgba(0,0,0,0.08)",
        display: "flex",
        gap: "16px",
    },

    heroInput: {
        flex: 1,
        height: "55px",
        border: "none",
        background: "#eef2ff",
        borderRadius: "8px",
        padding: "15px",
        resize: "none",
        fontFamily: "Arial, sans-serif",
    },

    orangeButton: {
        background: "#fea619",
        border: "none",
        borderRadius: "8px",
        padding: "0 25px",
        cursor: "pointer",
        fontWeight: "bold",
        color: "white",
    },

    trendingSection: {
        padding: "30px 42px 100px",
    },

    sectionTitle: {
        fontSize: "36px",
        color: "#111827",
        marginBottom: "30px",
    },

    trendingGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "26px",
    },

    trendingCard: {
        height: "230px",
        borderRadius: "14px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        boxShadow: "0 10px 25px rgba(0,0,0,0.14)",
    },

    trendingBottom: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
    },

    trendingTitle: {
        margin: 0,
        color: "white",
        fontSize: "32px",
    },

    arrow: {
        background: "rgba(255,255,255,0.25)",
        width: "42px",
        height: "42px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontSize: "20px",
    },

    footer: {
        background: "white",
        borderTop: "1px solid #e5e7eb",
        padding: "28px 42px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
    },

    footerLogo: {
        color: "#00445f",
        margin: 0,
    },

    footerText: {
        color: "#64748b",
        fontSize: "12px",
    },

    footerLinks: {
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
    },

    authPage: {
        minHeight: "calc(100vh - 150px)",
        background: "linear-gradient(135deg, #f9f9ff, #eaf6ff)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
    },

    authHeader: {
        textAlign: "center",
        marginBottom: "25px",
    },

    iconBox: {
        width: "45px",
        height: "45px",
        background: "#00354a",
        color: "white",
        borderRadius: "10px",
        margin: "0 auto 12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },

    brand: {
        color: "#00354a",
        margin: 0,
        fontSize: "30px",
    },

    subtitle: {
        color: "#4b5563",
        fontSize: "14px",
    },

    authCard: {
        width: "380px",
        maxWidth: "100%",
        background: "white",
        padding: "30px",
        borderRadius: "14px",
        boxShadow: "0 12px 35px rgba(0,0,0,0.08)",
    },

    muted: {
        color: "#6b7280",
        fontSize: "14px",
    },

    label: {
        display: "block",
        marginTop: "15px",
        marginBottom: "6px",
        fontSize: "12px",
        fontWeight: "bold",
    },

    input: {
        width: "100%",
        padding: "13px",
        borderRadius: "8px",
        border: "1px solid #cbd5e1",
        boxSizing: "border-box",
        marginBottom: "12px",
    },

    primaryButton: {
        padding: "13px",
        background: "#fea619",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
        width: "100%",
    },

    divider: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        margin: "22px 0",
    },

    line: {
        flex: 1,
        height: "1px",
        background: "#d1d5db",
    },

    smallText: {
        color: "#6b7280",
        fontSize: "12px",
    },

    googleButton: {
        width: "100%",
        padding: "13px",
        borderRadius: "8px",
        border: "1px solid #d1d5db",
        background: "white",
        cursor: "pointer",
    },

    authSwitch: {
        marginTop: "22px",
        color: "#4b5563",
        fontSize: "14px",
    },

    linkButton: {
        border: "none",
        background: "transparent",
        color: "#00354a",
        fontWeight: "bold",
        cursor: "pointer",
    },

    textLink: {
        border: "none",
        background: "transparent",
        color: "#00445f",
        cursor: "pointer",
        fontWeight: "bold",
        marginBottom: "12px",
    },

    codeBox: {
        display: "flex",
        gap: "10px",
        justifyContent: "center",
        margin: "25px 0",
    },

    codeInput: {
        width: "42px",
        height: "48px",
        textAlign: "center",
        borderRadius: "8px",
        border: "1px solid #cbd5e1",
        fontSize: "20px",
        fontWeight: "bold",
    },

    card: {
        maxWidth: "900px",
        margin: "70px auto",
        background: "white",
        padding: "30px",
        borderRadius: "14px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    },

    pageTitle: {
        color: "#00354a",
        marginTop: 0,
    },

    chatBox: {
        background: "#eef2ff",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "15px",
    },

    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "20px",
    },

    productCard: {
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "18px",
        background: "white",
    },

    imageBox: {
        height: "110px",
        background: "#eef2ff",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#6b7280",
    },

    smallButton: {
        background: "#00354a",
        color: "white",
        border: "none",
        padding: "9px 15px",
        borderRadius: "8px",
        cursor: "pointer",
        textTransform: "uppercase",
        fontSize: "12px",
    },

    merchantPage: {
        maxWidth: "1100px",
        margin: "40px auto",
        padding: "30px",
    },

    merchantHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px",
        marginBottom: "25px",
    },

    orangeSmallButton: {
        background: "#fea619",
        border: "none",
        borderRadius: "10px",
        padding: "13px 22px",
        cursor: "pointer",
        fontWeight: "bold",
        color: "white",
    },

    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        gap: "20px",
        margin: "25px 0",
    },

    statCard: {
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        padding: "22px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.04)",
    },

    statCardDark: {
        background: "#0b5b6b",
        color: "white",
        borderRadius: "14px",
        padding: "22px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    },

    statTitle: {
        color: "#64748b",
        fontSize: "13px",
        margin: 0,
        textTransform: "uppercase",
        fontWeight: "bold",
    },

    statValue: {
        color: "inherit",
        fontSize: "32px",
        margin: "12px 0",
    },

    statNote: {
        color: "#0f766e",
        fontSize: "13px",
    },

    statNoteLight: {
        color: "#dbeafe",
        fontSize: "13px",
    },

    twoColumns: {
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: "22px",
    },

    panel: {
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        padding: "22px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.04)",
        marginTop: "20px",
    },

    table: {
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "15px",
    },

    categoryGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
        marginTop: "20px",
    },

    categoryCard: {
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        overflow: "hidden",
        paddingBottom: "15px",
    },

    categoryImage: {
        height: "120px",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        display: "flex",
        alignItems: "flex-end",
        padding: "12px",
        fontWeight: "bold",
    },

    addCategoryCard: {
        background: "#eef4ff",
        border: "2px dashed #b9c7dd",
        borderRadius: "12px",
        minHeight: "230px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#64748b",
        textAlign: "center",
    },

    alertItem: {
        background: "#f8fafc",
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        padding: "14px",
        marginBottom: "12px",
    },
    marketPage: {
        maxWidth: "1200px",
        margin: "40px auto",
        padding: "25px",
    },

    marketLayout: {
        display: "grid",
        gridTemplateColumns: "260px 1fr",
        gap: "24px",
    },

    filterBox: {
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
    },

    aiBox: {
        background: "#0b5b6b",
        color: "white",
        padding: "18px",
        borderRadius: "12px",
        marginTop: "20px",
    },

    productGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "20px",
    },

    marketCard: {
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "16px",
        position: "relative",
        boxShadow: "0 8px 20px rgba(0,0,0,0.04)",
    },

    marketImage: {
        height: "210px",
        background: "linear-gradient(135deg, #dbeafe, #0f172a)",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontSize: "45px",
    },

    cartButton: {
        position: "absolute",
        right: "16px",
        bottom: "16px",
        background: "#fea619",
        border: "none",
        borderRadius: "8px",
        padding: "10px",
        cursor: "pointer",
    },

    productDetailLayout: {
        display: "grid",
        gridTemplateColumns: "1.2fr 0.8fr",
        gap: "30px",
        marginBottom: "50px",
    },

    bigProductImage: {
        height: "430px",
        background: "linear-gradient(135deg, #f8fafc, #dbeafe)",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "120px",
    },

    thumbnailRow: {
        display: "flex",
        gap: "14px",
        marginTop: "14px",
    },

    thumbnail: {
        width: "110px",
        height: "90px",
        background: "#e5e7eb",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "30px",
    },

    detailCard: {
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        padding: "25px",
    },

    badge: {
        background: "#bae6fd",
        color: "#075985",
        padding: "8px 12px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "bold",
    },

    outlineButton: {
        border: "1px solid #00354a",
        background: "white",
        color: "#00354a",
        borderRadius: "8px",
        padding: "13px 22px",
        cursor: "pointer",
        fontWeight: "bold",
        margin: "10px",
    },

    cartPage: {
        display: "grid",
        gridTemplateColumns: "1.2fr 0.8fr",
        minHeight: "calc(100vh - 160px)",
    },

    cartLeft: {
        padding: "45px",
    },

    budgetBox: {
        background: "#eef4ff",
        border: "1px solid #cbd5e1",
        borderLeft: "4px solid #fea619",
        borderRadius: "12px",
        padding: "20px",
        margin: "25px 0",
    },

    progressBar: {
        height: "10px",
        background: "#dbeafe",
        borderRadius: "20px",
        overflow: "hidden",
    },

    cartItem: {
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        padding: "18px",
        marginBottom: "18px",
        display: "flex",
        alignItems: "center",
        gap: "18px",
    },

    cartImage: {
        width: "90px",
        height: "90px",
        borderRadius: "10px",
        background: "#0f172a",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "35px",
    },

    mapBox: {
        background: "linear-gradient(135deg, #86efac, #dcfce7)",
        padding: "35px",
        position: "relative",
    },

    mapShape: {
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "70px",
    },
    textarea: {
        width: "100%",
        minHeight: "150px",
        padding: "13px",
        borderRadius: "8px",
        border: "1px solid #cbd5e1",
        boxSizing: "border-box",
    },

    uploadBox: {
        border: "2px dashed #cbd5e1",
        borderRadius: "12px",
        padding: "45px",
        textAlign: "center",
        background: "#f8fafc",
    },

    actionBar: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "15px",
        marginTop: "25px",
    },

    settingsLayout: {
        display: "grid",
        gridTemplateColumns: "230px 1fr",
        gap: "30px",
    },

    settingsSide: {
        padding: "20px",
    },

    sideBtn: {
        display: "block",
        width: "100%",
        padding: "14px",
        border: "none",
        background: "transparent",
        textAlign: "left",
        cursor: "pointer",
    },

    activeSideBtn: {
        display: "block",
        width: "100%",
        padding: "14px",
        border: "none",
        background: "#0b5b6b",
        color: "white",
        borderRadius: "10px",
        textAlign: "left",
    },

    profileRow: {
        display: "flex",
        alignItems: "center",
        gap: "20px",
        margin: "25px 0",
    },

    avatar: {
        width: "70px",
        height: "70px",
        borderRadius: "50%",
        background: "#dbeafe",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "35px",
    },

    formGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
    },

    confirmPage: {
        maxWidth: "850px",
        margin: "60px auto",
        textAlign: "center",
    },

    successIcon: {
        width: "70px",
        height: "70px",
        borderRadius: "50%",
        background: "#0b5b6b",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "35px",
        margin: "0 auto 20px",
    },

    confirmCard: {
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        padding: "30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        margin: "30px 0",
    },

    qrBox: {
        width: "110px",
        height: "110px",
        background: "#e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "50px",
    },

    notificationCard: {
        background: "white",
        border: "1px solid #dbeafe",
        borderLeft: "4px solid #fea619",
        borderRadius: "12px",
        padding: "22px",
        margin: "18px 0",
        display: "grid",
        gridTemplateColumns: "60px 1fr auto",
        alignItems: "center",
        gap: "15px",
    },

    noteIcon: {
        width: "45px",
        height: "45px",
        borderRadius: "50%",
        background: "#0b5b6b",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },

    identityPage: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #cbd5e1, #fed7aa)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },

    orderCard: {
        background: "white",
        border: "1px solid #cbd5e1",
        borderRadius: "12px",
        padding: "25px",
        margin: "18px 0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },
};

export default styles;