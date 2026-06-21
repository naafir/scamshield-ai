function detectMessage(message) {

    const text = message.toLowerCase();

    const scamKeywords = [
        "congratulations",
        "claim reward",
        "click here",
        "lottery",
        "urgent",
        "verify account",
        "otp",
        "bank blocked",
        "win cash",
        "prize",
        "free gift",
        "limited offer",
        "claim now",
        "update kyc",
        "account suspended"
    ];

    for (const keyword of scamKeywords) {

        if (text.includes(keyword)) {

            return {
                status: "SPAM",
                confidence: "97%",
                explanation: `Suspicious keyword detected: "${keyword}".`,
                reasoning: [`Suspicious keyword detected: "${keyword}".`]
            };

        }

    }

    const urlPattern = /(https?:\/\/|www\.)/;
    const suspiciousUrl = /(verify|click here|login|account|password|update|secure|confirm|urgent)/;

    if (urlPattern.test(text) && suspiciousUrl.test(text)) {
        return {
            status: "SPAM",
            confidence: "88%",
            explanation: "Suspicious link plus urgency or account instructions detected.",
            reasoning: [
                "The message includes a link or URL.",
                "It also contains urgent or account-related language typical of scams."
            ]
        };
    }

    return null;
}

module.exports = detectMessage;