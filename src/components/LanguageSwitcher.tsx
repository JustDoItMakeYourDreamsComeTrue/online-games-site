import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";
import { useLocation } from "react-router-dom";

export function LanguageSwitcher() {
    const { i18n } = useTranslation();
    const location = useLocation();

    // Disable language switching during quiz gameplay
    const isQuizActive = location.pathname === "/game/quiz";

    const toggleLanguage = () => {
        if (isQuizActive) return;
        const newLang = i18n.language === "ru" ? "en" : "ru";
        i18n.changeLanguage(newLang);
    };

    return (
        <motion.button
            whileHover={isQuizActive ? {} : { scale: 1.05 }}
            whileTap={isQuizActive ? {} : { scale: 0.95 }}
            onClick={toggleLanguage}
            disabled={isQuizActive}
            style={{
                padding: "0.75rem 1rem",
                background: isQuizActive
                    ? "var(--bg-secondary)"
                    : "var(--bg-tertiary)",
                color: isQuizActive
                    ? "var(--text-muted)"
                    : "var(--text-primary)",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "1rem",
                fontWeight: "bold",
                cursor: isQuizActive ? "not-allowed" : "pointer",
                opacity: isQuizActive ? 0.5 : 1,
            }}
        >
            <Globe size={20} />
            {i18n.language === "ru" ? "EN" : "RU"}
        </motion.button>
    );
}
