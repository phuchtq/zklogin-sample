export function googleOAuth(clientId: string, nonce: string): Promise<string> {
    return new Promise((resolve, reject) => {
        const redirectUri = "http://localhost:5173";

        const url =
            "https://accounts.google.com/o/oauth2/v2/auth" +
            "?response_type=id_token" +
            "&scope=openid%20email" +
            `&client_id=${clientId}` +
            `&redirect_uri=${redirectUri}` +
            `&nonce=${nonce}`;

        const popup = window.open(url, "_blank", "width=500,height=600");

        const timer = setInterval(() => {
            if (!popup || popup.closed) {
                clearInterval(timer);
                reject("Popup closed");
                return;
            }

            try {
                // Check both hash AND search params
                const currentUrl = popup.location.href;

                // Try hash first (fragment)
                let params = new URLSearchParams(popup.location.hash.slice(1));
                let idToken = params.get("id_token");

                // If not in hash, check query string
                if (!idToken) {
                    params = new URLSearchParams(popup.location.search);
                    idToken = params.get("id_token");
                }

                if (idToken) {
                    popup.close();
                    clearInterval(timer);
                    resolve(idToken);
                }
            } catch { }
        }, 500);
    });
}
