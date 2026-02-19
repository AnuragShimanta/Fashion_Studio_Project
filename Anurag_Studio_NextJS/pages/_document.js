import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
    return (
        <Html lang="en">
            <Head>
                {/* Tailwind CSS CDN */}
                <script src="https://cdn.tailwindcss.com" />

                {/* Google Fonts */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&family=JetBrains+Mono:wght@400;600&display=swap"
                    rel="stylesheet"
                />

                {/* jsPDF for PDF export */}
                <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" />

                {/* Custom styles */}
                <link rel="stylesheet" href="/style.css" />
            </Head>
            <body className="bg-zinc-950 text-white min-h-screen">
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}
