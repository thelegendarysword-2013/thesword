import Head from "next/head";
import { useState } from "react";

const colors = [
  { name: "כתום", available: true },
  { name: "שחור", available: true },
  { name: "זהב", available: true },
  { name: "לבן", available: true },
  { name: "צהוב זוהר", available: true },
  { name: "אדום", available: true },
  { name: "תכלת", available: true },
  { name: "כחול כהה", available: true },
  { name: "סגול", available: true },
  { name: "ירוק בהיר", available: true },
  { name: "ורוד", available: true },
  { name: "ירוק זוהר בחושך", available: true },
  { name: "זהב־ורוד משולב", available: true },
  { name: "צבעוני (הפתעה)", available: true }
];

export default function Home() {
  const [selectedColor, setSelectedColor] = useState(null);
  const [engraving, setEngraving] = useState(false);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <div style={{ background: "black", color: "white", minHeight: "100vh", padding: "2rem" }}>
      <Head>
        <title>The Legendary Sword</title>
      </Head>

      <h1 style={{ fontSize: "2.5rem", textAlign: "center" }}>The Legendary Sword</h1>
      <p style={{ textAlign: "center", color: "#aaa", marginBottom: "2rem" }}>
        The Legendary 3D Printing Store
      </p>

      <div style={{ maxWidth: "600px", margin: "0 auto", background: "white", color: "black", borderRadius: "1rem", padding: "2rem" }}>
        <h2>החרב הקלאסית</h2>
        <img src="/placeholder-sword.jpg" alt="The Classic Sword" style={{ width: "100%", borderRadius: "1rem", margin: "1rem 0" }} />
        <p>
          חרב בעיצוב קלאסי, מודפסת בתלת־ממד, עם אפשרות להקדשה אישית.
          ניתן לבחור מבין מגוון צבעים ייחודיים, כולל צבעים זוהרים וצבע הפתעה.
        </p>

        <h3 style={{ marginTop: "1.5rem" }}>בחר צבע:</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {colors.map((color, idx) => (
            <button
              key={idx}
              disabled={!color.available}
              onClick={() => setSelectedColor(color.name)}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "999px",
                border: "none",
                cursor: color.available ? "pointer" : "not-allowed",
                background: selectedColor === color.name ? "#10b981" : "#ddd",
                color: color.available ? "black" : "white",
                opacity: color.available ? 1 : 0.5
              }}
            >
              {color.name} {color.available ? "" : "(אזל)"}
            </button>
          ))}
        </div>

        <div style={{ marginTop: "1.5rem" }}>
          <label>
            <input
              type="checkbox"
              checked={engraving}
              onChange={(e) => setEngraving(e.target.checked)}
            />{" "}
            אני רוצה חריטה (80 ש״ח)
          </label>
        </div>

        {engraving && (
          <div style={{ marginTop: "1rem" }}>
            <label>הכנס טקסט לחריטה (עברית או אנגלית):</label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={{ width: "100%", padding: "0.5rem", marginTop: "0.5rem" }}
            />
          </div>
        )}

        <div style={{ marginTop: "1rem" }}>
          <label>שם:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.5rem" }}
          />
        </div>

        <div style={{ marginTop: "1rem" }}>
          <label>מספר טלפון:</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.5rem" }}
          />
        </div>

        <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <a
            href="https://payboxapp.page.link/?link=https://payboxapp.com/pay?recipient=0523359963&apn=com.paybox.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block",
              textAlign: "center",
              background: "#06c",
              color: "white",
              padding: "1rem",
              borderRadius: "0.5rem",
              textDecoration: "none"
            }}
          >
            תשלום בפייבוקס ({engraving ? "80" : "70"} ש״ח)
          </a>

          <a
            href="https://bit.ly/0523359963"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block",
              textAlign: "center",
              background: "#25D366",
              color: "white",
              padding: "1rem",
              borderRadius: "0.5rem",
              textDecoration: "none"
            }}
          >
            תשלום בביט ({engraving ? "80" : "70"} ש״ח)
          </a>
        </div>

        <div style={{ marginTop: "3rem" }}>
          <h3>שאלות ותשובות</h3>
          <ul style={{ padding: "0", listStyle: "none" }}>
            <li><strong>מה זמן ההכנה?</strong> עד 3 ימי עסקים</li>
            <li><strong>איך מקבלים את החרב?</strong> איסוף עצמי או שליח</li>
            <li><strong>האם אפשר להזמין צבעים מיוחדים?</strong> כן, צרו קשר!</li>
            <li><strong>יש החזרות?</strong> לא על הזמנה מותאמת אישית</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
