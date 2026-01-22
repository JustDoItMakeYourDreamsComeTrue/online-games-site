import { Link } from "react-router-dom";
import { Gamepad2, Trophy, Home } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
    const { t } = useTranslation();

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            style={{
                background: "var(--bg-secondary)",
                borderBottom: "2px solid var(--border-color)",
                padding: "1rem 2rem",
                position: "sticky",
                top: 0,
                zIndex: 100,
                backdropFilter: "blur(10px)",
            }}
        >
            <nav
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    maxWidth: "1400px",
                    margin: "0 auto",
                }}
            >
                <Link
                    to="/"
                    style={{
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                    }}
                >
                    <Gamepad2 size={32} color="var(--accent-primary)" />
                    <span
                        style={{
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            background:
                                "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        {t("header.title")}
                    </span>
                </Link>

                <div
                    style={{
                        display: "flex",
                        gap: "1rem",
                        alignItems: "center",
                    }}
                >
                    <Link to="/" style={{ textDecoration: "none" }}>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: "0.75rem 1.5rem",
                                background: "var(--bg-tertiary)",
                                color: "var(--text-primary)",
                                borderRadius: "8px",
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "1rem",
                            }}
                        >
                            <Home size={20} />
                            {t("header.games")}
                        </motion.button>
                    </Link>

                    <Link to="/leaderboard" style={{ textDecoration: "none" }}>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: "0.75rem 1.5rem",
                                background:
                                    "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                                color: "white",
                                borderRadius: "8px",
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "1rem",
                            }}
                        >
                            <Trophy size={20} />
                            {t("header.leaderboard")}
                        </motion.button>
                    </Link>

                    <LanguageSwitcher />
                </div>
            </nav>
        </motion.header>
    );
}
