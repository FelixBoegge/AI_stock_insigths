"use client"

import { Button } from "@/components/ui/button";

//Popup for the legal disclaimer

import React from "react"

export default function Popup(props: {onConfirm: () => void}) {
    const { onConfirm } = props;
    return (
        <center>
        <div className="flex justify-center items-center w-1/3 rounded-2xl overflow-hidden">
            <div className="border-2 border-primary bg-black pb-4 rounded-b-2xl overflow-hidden">
                <header className = "flex justify-center bg-primary text-black pt-1 pb-1 text-lg">Legal Disclaimer</header>

                <div className = "flex justify-center p-4"><center className = "space-y-2"><p>The information provided by this website and its AISI chatbot is intended for general informational and educational purposes only and should not be construed as financial, investment, or legal advice by FDM Group.</p>

                <p>All content, including data, commentary, analysis, and projections, is generated or sourced with reasonable care but is not guaranteed to be accurate, complete, or up to date. Any decisions you make based on this information are made entirely at your own risk.</p>

                <p>This website and chatbot do not provide personalised financial advice, and no content should be interpreted as a recommendation to buy, sell, or hold any security or investment. You should consult with a qualified financial advisor, accountant, or legal professional before making any investment or financial decisions.</p>

                <p>By using this site and chatbot, you acknowledge and agree that FDM Group and its creators accept no liability whatsoever for any loss or damage arising from reliance on the information provided.</p>

                <p>Investments in stocks and shares carry inherent risks, and past performance is not indicative of future results.</p></center></div>

                <center><Button onClick={onConfirm}>Confirm</Button></center>
            </div>
        </div>
        </center>
    )
}