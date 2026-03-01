import { useState } from "react";
import { googleOAuth } from "./googleAuth";
import { computeZkLoginAddress } from "./zklogin";
import { generateNonce, generateRandomness } from "@mysten/sui/zklogin";
import { ConnectButton } from "@mysten/dapp-kit";
import { getFullnodeUrl, SuiClient } from "@mysten/sui/client";
import { Ed25519Keypair } from "@mysten/sui/keypairs/ed25519";

// Sample client id — replace with your Google OAuth Web Client ID
const GOOGLE_CLIENT_ID = "abcxyz";
// ❗ Replace with real salt server later
const DUMMY_SALT = "12345678901234567890";

export default function App() {
    const [zkAddress, setZkAddress] = useState<string | null>(null);

    async function handleZkLogin() {
        try {
            const randomness = generateRandomness();
            const ephemeralKeyPair = new Ed25519Keypair
            const nonce = generateNonce(ephemeralKeyPair.getPublicKey(), 10, randomness);
            const idToken = await googleOAuth(GOOGLE_CLIENT_ID, randomness);
            const result = computeZkLoginAddress(idToken, DUMMY_SALT);

            // setZkAddress(result.address);
            // alert("Connected zkLogin address: " + result.address);
        } catch (err) {
            console.error("Login error:", err);
            alert("Login failed: " + err);
        }
    }

    return (
        <div style={{ padding: 40, fontFamily: "sans-serif" }}>
            <h1>Sui Wallet Connection Demo</h1>

            {/* ─────────────── ZKLOGIN ─────────────── */}
            <button
                onClick={handleZkLogin}
                style={{
                    padding: "10px 20px",
                    marginBottom: 20,
                    fontSize: 16,
                    cursor: "pointer",
                    backgroundColor: "#4285f4",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                }}
            >
                Connect with Google
            </button>

            {zkAddress && (
                <p>
                    ZkLogin Address: <code>{zkAddress}</code>
                </p>
            )}

            <hr style={{ margin: "30px 0" }} />

            {/* ─────────────── NORMAL WALLET ─────────────── */}
            <ConnectButton />
        </div>
    );
}