export type QuoteProvider = "coingecko" | "finnhub" | "yahoo";
export type ProviderConfig = { provider: QuoteProvider; apiKey?: string };
export const providerConfig: ProviderConfig[] = [{ provider: "coingecko", apiKey: process.env.COINGECKO_API_KEY }, { provider: "finnhub", apiKey: process.env.FINNHUB_API_KEY }, { provider: "yahoo" }];
export const providerNotes = { coingecko: "Digital assets", finnhub: "Equities and forex", yahoo: "Fallback equity quotes" } as const;
