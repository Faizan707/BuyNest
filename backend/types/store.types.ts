export type CreateStoreInput = {
  name: string;
  description: string;
  logo?: string;
};

export type StoreResponse = {
  _id: string;
  name: string;
  description: string;
  logo?: string;
  owner: string;
};
