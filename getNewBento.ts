const apiUrl = "https://opbento.vercel.app/api/bento?n=Kaushik%20Goswami&g=goswamikaushik&x=goswamikaushik_&l=goswamikaushik&i=https%3A%2F%2Fgoswamikaushik.dev%2Fimages%2Fkaushik.png&p=https%3A%2F%2Fgoswamikaushik.dev%2F&z=3afb9";
interface BentoResponse {
  url: string;
}

const fetchBentoUrl = async (apiUrl: string): Promise<string> => {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: BentoResponse = (await response.json()) as BentoResponse;
    return data.url;
  } catch (error) {
    console.error("Error fetching Bento URL:", error);
    throw error;
  }
};

// @ts-ignore
await fetchBentoUrl(apiUrl);