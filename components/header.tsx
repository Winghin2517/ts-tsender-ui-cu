
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";
import { FaGithub } from "react-icons/fa"; // Import the GitHub icon

export function Header() {
    return (
        <header style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 2rem',
            borderBottom: '1px solid #eaeaea',
            fontFamily: 'sans-serif'
        }}>
            {/* Title */}
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>
                tsender
            </h1>

            {/* Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                {/* GitHub Link with Icon */}
                <Link
                    href="https://github.com/yourusername/your-repo"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        textDecoration: 'none',
                        color: '#333',
                        fontWeight: 500
                    }}
                >
                    <FaGithub size={24} /> {/* This renders the actual icon */}
                    <span>GitHub</span>
                </Link>

                <ConnectButton />
            </div>
        </header>
    );
}