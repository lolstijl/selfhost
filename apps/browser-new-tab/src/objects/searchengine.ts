export interface iSearchEngine {
    id: number;
    name: string;
    url: string;
};

//insances
export const google : iSearchEngine = {
    id: 1,
    name: "Google",
    url: "https://google.com/search?q="
};

export const duckduckgo : iSearchEngine = {
    id: 2,
    name: "DuckDuckGo",
    url: "https://www.duckduckgo.com/search?q="
};

//list of all searchengines
export const searchEngines : iSearchEngine[] = [google, duckduckgo];