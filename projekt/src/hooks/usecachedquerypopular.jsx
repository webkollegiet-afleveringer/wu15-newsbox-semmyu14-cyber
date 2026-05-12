import { useQuery, useQueryClient } from "@tanstack/react-query";

export default function useCachedquerypopular(news) {
    const queryClient = useQueryClient()

    async function getApi() {
        const apiKey = "2oDMGyzYwDuX2AQ9ZK1wr8E2pEJbuST4thLt9ieDxVY3FgPf";
        const endUrl = `https://api.nytimes.com/svc/mostpopular/v2/emailed/7.json?api-key=${apiKey}`;
        const response = await fetch(endUrl);

        if (!response.ok) {
            throw new Error("sorry no info for you.");
        }

        const json = await response.json();
        return json;
    }
    const { data, isPending, error } = useQuery({
        queryKey: [news],
        queryFn: getApi,
        staleTime: 1000 * 60 * 10,
    });
    return { data, isPending, error }
}