import { useEffect } from "react";

const useSecurity = () => {
    useEffect(() => {
        if (import.meta.env.DEV) return;
        // Disable Right Click
        const handleContextMenu = (e) => {
            e.preventDefault();
            return false;
        };

        // Disable Keyboard Shortcuts (F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U)
        const handleKeyDown = (e) => {
            // F12
            if (e.key === "F12" || e.keyCode === 123) {
                e.preventDefault();
                return false;
            }

            // Ctrl+Shift+I (Inspect)
            if (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "i" || e.keyCode === 73)) {
                e.preventDefault();
                return false;
            }

            // Ctrl+Shift+J (Console)
            if (e.ctrlKey && e.shiftKey && (e.key === "J" || e.key === "j" || e.keyCode === 74)) {
                e.preventDefault();
                return false;
            }

            // Ctrl+Shift+C (Inspect Element)
            if (e.ctrlKey && e.shiftKey && (e.key === "C" || e.key === "c" || e.keyCode === 67)) {
                e.preventDefault();
                return false;
            }

            // Ctrl+U (View Source)
            if (e.ctrlKey && (e.key === "U" || e.key === "u" || e.keyCode === 85)) {
                e.preventDefault();
                return false;
            }
        };

        // Add wrappers to detect devtools open (basics)
        const detectDevTools = () => {
            const start = new Date();
            // eslint-disable-next-line no-debugger
            debugger;
            const end = new Date();
            if (end - start > 100) {
                // Devtools likely open, could redirect or clear DOM
                // document.body.innerHTML = "Access Denied";
            }
        };

        // Periodically check (optional, can be annoying)
        // const interval = setInterval(detectDevTools, 2000);

        document.addEventListener("contextmenu", handleContextMenu);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("contextmenu", handleContextMenu);
            document.removeEventListener("keydown", handleKeyDown);
            // clearInterval(interval);
        };
    }, []);
};

export default useSecurity;
