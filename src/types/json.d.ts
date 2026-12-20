declare module "*.json" {
  const value: {
    updatedAt: string;
    prices: { grade: string; usdPerKg: number }[];
  };
  export default value;
}
