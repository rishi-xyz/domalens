import { GraphQLClient, gql } from "graphql-request";
import { TokenizedName } from "./types";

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

  async getTokenizedNames(skip: number, take: number): Promise<TokenizedName[]> {
    const query = gql`
      query GetTokenizedNames ($skip: Int, $take: Int) {
  names(skip: $skip, take: $take) {
    items {
      name
      expiresAt
      tokenizedAt
    }
  }
}`;

    try {
      const data: { names: { items: Array<{ name: string; expiresAt: string; tokenizedAt: string }> } } = await this.client.request(query, { skip, take });
      const tokenizedNames = data.names.items.map((item) => ({
        name: item.name,
        expiresAt: item.expiresAt,
        tokenizedAt: item.tokenizedAt,
      }));
      return tokenizedNames;
    } catch (error) {
      console.error("❌ Error fetching tokenized names:", error);
      return [];
    }
  }

  async searchDomains(skip: number, take: number, name: string): Promise<TokenizedName[]> {
    const query = gql`
    query GetTokenizedNames ($skip: Int, $take: Int, $name: String!) {
  names(skip: $skip, take: $take, name: $name) {
    items {
      name
      expiresAt
      tokenizedAt
    }
  }
}
    `;
    try {
      const data: { names: { items: Array<{ name: string; expiresAt: string; tokenizedAt: string }> } } = await this.client.request(query, { skip, take, name });
      const tokenizedNames = data.names.items.map((item) => ({
        name: item.name,
        expiresAt: item.expiresAt,
        tokenizedAt: item.tokenizedAt,
      }));
      return tokenizedNames;
    } catch (error) {
      console.error("❌ Error searching domains:", error);
      return [];
    }
  }
}