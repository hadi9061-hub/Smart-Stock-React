import { useTheme } from "../ThemeContext";
import { useEffect, useRef } from "react";

export default function ThemeToggle({ id = "themeToggleBtn", className = "", style = {} }) {
  const { theme, toggleTheme } = useTheme();
  const buttonRef = useRef(null);

  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    // Initialize the switch markup if not already done
    if (!btn.classList.contains('theme-switch-init')) {
      btn.innerHTML = `
        <span class="theme-label" style="font-size:13px;margin-right:8px;opacity:0.95">Theme</span>
        <span class="switch-track">
          <span class="switch-thumb"></span>
        </span>
      `;
      btn.style.display = 'inline-flex';
      btn.style.alignItems = 'center';
      btn.style.gap = '8px';
      btn.style.width = 'auto';
      btn.style.background = 'transparent';
      btn.style.border = 'none';
      btn.style.color = 'inherit';
      btn.style.padding = '6px';
      btn.style.cursor = 'pointer';
      btn.classList.add('theme-switch-init');
      btn.setAttribute('aria-label', 'Toggle theme');
    }

    // Update label based on theme
    const label = btn.querySelector('.theme-label');
    if (label) {
      if (theme === 'dark') {
        btn.setAttribute('aria-pressed', 'true');
        btn.classList.add('on');
        label.textContent = '🌙 Dark';
      } else {
        btn.setAttribute('aria-pressed', 'false');
        btn.classList.remove('on');
        label.textContent = '☀️ Light';
      }
    }
  }, [theme]);

  return (
    <>
      <style>{`
        .theme-switch {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .theme-switch .switch-track {
          width: 46px;
          height: 26px;
          background: #cbd5e1;
          border-radius: 999px;
          position: relative;
          display: inline-block;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.02);
        }
        .theme-switch .switch-thumb {
          width: 20px;
          height: 20px;
          background: #fff;
          border-radius: 50%;
          position: absolute;
          left: 3px;
          top: 3px;
          transition: all 220ms cubic-bezier(0.2, 0.9, 0.3, 1);
          box-shadow: 0 6px 16px rgba(2, 6, 23, 0.25);
        }
        [data-theme="dark"] .theme-switch .switch-track {
          background: #22304a;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        [data-theme="dark"] .theme-switch .switch-thumb {
          left: 23px;
        }
        #themeToggleBtn.theme-switch-init {
          display: inline-flex !important;
          align-items: center !important;
          gap: 8px !important;
          width: auto !important;
          background: transparent !important;
          border: none !important;
          color: inherit !important;
          padding: 6px !important;
          cursor: pointer !important;
        }
      `}</style>
      <button
        ref={buttonRef}
        id={id}
        onClick={toggleTheme}
        className={`theme-switch ${className}`}
        style={style}
      />
    </>
  );
}
