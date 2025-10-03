export interface DomainListing {
    id: string;
    domainName: string;
    price: string;
    seller: string;
    timestamp: number;
    expiryDate?: number;
    category?: string;
}

export interface DomainSale {
    id: string;
    domainName: string;
    price: string;
    buyer: string;
    seller: string;
    timestamp: number;
    transactionHash: string;
}

export interface WhaleTransaction {
    id: string;
    wallet: string;
    domainName: string;
    type: "buy" | "sell" | "list";
    price: string;
    timestamp: number;
}

export interface MarketDepth {
    domainName: string;
    bids: Array<{
        price: string;
        quantity: number;
        bidder: string;
    }>;
    asks: Array<{
        price: string;
        quantity: number;
        seller: string;
    }>;
    lastUpdated: number;
}

export interface TokenizedName {
    name: string;
    expiresAt: string;
    tokenizedAt: string;
}
