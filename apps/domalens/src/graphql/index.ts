import { GraphQLClient, gql } from "graphql-request";
import { DomainListing, DomainSale, WhaleTransaction } from "./types";

export class SubgraphService {
    private client: GraphQLClient;

    constructor() {
        this.client = new GraphQLClient(process.env.DOMA_SUBGRAPH_API_URL!, {
            headers: {
                "API-Key": process.env.DOMA_API_KEY!,
                "Content-Type": "application/json",
            },
        });
    }

    async getNewListings(sinceTimestamp: number): Promise<DomainListing[]> {
        const sinceDate = new Date(sinceTimestamp * 1000).toISOString();
        const query = gql`
      query GetNewListings($createdSince: DateTime!, $take: Int!) {
        listings(createdSince: $createdSince, take: $take) {
          totalCount
          items {
            tokenId
            name
            price
            currency {
              symbol
            }
            createdAt
          }
        }
      }
    `;

        try {
            const data: any = await this.client.request(query, {
                createdSince: sinceDate,
                take: 50,
            });

            // Transform to our format
            const listings = data.listings.items.map((item: any) => ({
                id: item.tokenId,
                domainName: item.name,
                price: item.price, // Keep as string to preserve precision
                seller: "N/A", // Not available in this API
                timestamp: Math.floor(new Date(item.createdAt).getTime() / 1000),
                expiryDate: undefined,
                category: undefined,
            }));

            return listings;
        } catch (error) {
            console.error("❌ Error fetching new listings:", error);
            return [];
        }
    }

    async getRecentSales(limit: number = 20): Promise<DomainSale[]> {
        try {
            // Get recent listings to find tokens that might have purchase activities
            const recentListingsQuery = gql`
        query GetRecentListings($take: Int!) {
          listings(take: $take) {
            totalCount
            items {
              tokenId
              name
              price
              currency {
                symbol
                decimals
              }
              createdAt
            }
          }
        }
      `;

            const listingsData: any = await this.client.request(recentListingsQuery, {
                take: 50,
            });

            const sales: DomainSale[] = [];
            const seenTransactions = new Set<string>(); // Track seen transaction hashes
            const seenDomains = new Set<string>(); // Track seen domain names to avoid duplicates

            // For each recent listing, check if there are purchase activities
            for (const listing of listingsData.listings.items.slice(0, 20)) {
                // Skip if we already processed this domain
                if (seenDomains.has(listing.name)) {
                    continue;
                }

                try {
                    const activitiesQuery = gql`
            query GetTokenPurchases($tokenId: String!, $take: Int!) {
              tokenActivities(tokenId: $tokenId, take: $take) {
                totalCount
                items {
                  __typename
                  ... on TokenPurchasedActivity {
                    txHash
                    buyer
                    seller
                  }
                }
              }
            }
          `;

                    const activitiesData: any = await this.client.request(
                        activitiesQuery,
                        {
                            tokenId: listing.tokenId,
                            take: 5, // Reduced to get only most recent activities
                        }
                    );

                    // Look for purchase activities
                    const purchaseActivities =
                        activitiesData.tokenActivities.items.filter(
                            (activity: any) =>
                                activity.__typename === "TokenPurchasedActivity"
                        );

                    // Only take the most recent purchase activity for this domain
                    if (purchaseActivities.length > 0) {
                        const mostRecentPurchase = purchaseActivities[0]; // First one should be most recent

                        if (
                            mostRecentPurchase.txHash &&
                            mostRecentPurchase.buyer &&
                            mostRecentPurchase.seller &&
                            !seenTransactions.has(mostRecentPurchase.txHash)
                        ) {
                            // Convert price from wei to ETH for better readability
                            const priceInEth = parseFloat(listing.price) / Math.pow(10, 18);

                            // Convert to our DomainSale format
                            const sale: DomainSale = {
                                id: `${listing.tokenId}-${mostRecentPurchase.txHash}`,
                                domainName: listing.name,
                                price: priceInEth.toFixed(6), // Convert to ETH and keep precision
                                buyer: mostRecentPurchase.buyer,
                                seller: mostRecentPurchase.seller,
                                // Use listing creation time as approximation for sale time
                                timestamp: Math.floor(
                                    new Date(listing.createdAt).getTime() / 1000
                                ),
                                transactionHash: mostRecentPurchase.txHash,
                            };

                            sales.push(sale);
                            seenTransactions.add(mostRecentPurchase.txHash);
                            seenDomains.add(listing.name);
                        }
                    }
                } catch (activityError) {
                    // Skip this token if we can't get its activities
                }
            }
            // Sort by timestamp (most recent first) and return limited results
            const sortedSales = sales.sort((a, b) => b.timestamp - a.timestamp);
            return sortedSales.slice(0, limit);
        } catch (error) {
            console.error("❌ Error fetching recent sales:", error);

            // Return empty array for now
            return [];
        }
    }

    async getExpiringDomains(
        daysUntilExpiry: number = 30
    ): Promise<DomainListing[]> {
        const expiryTimestamp =
            Math.floor(Date.now() / 1000) + daysUntilExpiry * 24 * 60 * 60;

        const query = gql`
      query GetExpiringDomains($expiryTimestamp: Int!) {
        listings(
          where: { 
            expiryDate_lt: $expiryTimestamp
            expiryDate_gt: ${Math.floor(Date.now() / 1000)}
          }
          orderBy: expiryDate
          orderDirection: asc
          first: 20
        ) {
          id
          domainName
          price
          seller
          timestamp
          expiryDate
          category
        }
      }
    `;

        try {
            const data: any = await this.client.request(query, { expiryTimestamp });
            return data.listings || [];
        } catch (error) {
            console.error("❌ Error fetching expiring domains:", error);
            return [];
        }
    }

    async getWhaleActivity(
        whaleAddress: string,
        limit: number = 10
    ): Promise<WhaleTransaction[]> {
        const query = gql`
      query GetWhaleActivity($wallet: String!, $limit: Int!) {
        transactions(
          where: { or: [{ buyer: $wallet }, { seller: $wallet }] }
          orderBy: timestamp
          orderDirection: desc
          first: $limit
        ) {
          id
          wallet: buyer
          domainName
          type
          price
          timestamp
        }
      }
    `;

        try {
            const data: any = await this.client.request(query, {
                wallet: whaleAddress,
                limit,
            });
            return data.transactions || [];
        } catch (error) {
            console.error("❌ Error fetching whale activity:", error);
            return [];
        }
    }

    async getFloorPrice(): Promise<number> {
        const query = gql`
      query GetFloorPrice($take: Int!) {
        listings(take: $take) {
          totalCount
          items {
            price
            name
          }
        }
      }
    `;

        try {
            const data: any = await this.client.request(query, { take: 100 });

            if (data.listings.items && data.listings.items.length > 0) {
                // Find minimum price - prices appear to be in wei, convert to ETH
                const prices = data.listings.items
                    .map((item: any) => parseFloat(item.price) / Math.pow(10, 18)) // Convert wei to ETH
                    .filter((price: number) => price > 0);

                if (prices.length > 0) {
                    return Math.min(...prices);
                }
            }

            return 0;
        } catch (error) {
            console.error("❌ Error fetching floor price:", error);
            return 0;
        }
    }

    async getUserDomains(walletAddress: string): Promise<any[]> {
        // Updated to use the correct Doma Protocol GraphQL schema
        const query = gql`
      query GetUserDomains($ownedBy: [AddressCAIP10!]!, $take: Int!) {
        names(ownedBy: $ownedBy, take: $take) {
          totalCount
          items {
            name
            registrar {
              name
              ianaId
            }
            tokens {
              tokenId
              ownerAddress
              networkId
            }
          }
        }
      }
    `;

        try {
            // Convert Ethereum address to CAIP-10 format (eip155:chainId:address)
            // Assuming mainnet (chainId: 1) for now
            const caip10Address = `eip155:1:${walletAddress.toLowerCase()}`;

            const data: any = await this.client.request(query, {
                ownedBy: [caip10Address],
                take: 100,
            });

            // Transform the response to match our expected format
            const names = data.names?.items || [];
            return names.map((item: any) => ({
                name: item.name,
                owner: walletAddress.toLowerCase(),
                expiryDate: null, // Not available in basic query
                lastSalePrice: null, // Would need to be fetched from activities
                isListed: false, // Would need to be checked against listings
                listedPrice: null, // Would need to be fetched from listings
                tokenId: item.tokens?.[0]?.tokenId || null,
                networkId: item.tokens?.[0]?.networkId || null,
                registrar: item.registrar?.name || "Unknown",
            }));
        } catch (error) {
            console.error("❌ Error fetching user domains:", error);
            // Return empty array if query fails - might be schema mismatch or API key issue
            return [];
        }
    }
}