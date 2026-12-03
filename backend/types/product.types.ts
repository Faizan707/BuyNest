export type CreateProductInput = {
  image: string;
  title: string;
  description: string;
  price: number;
  store: string;
};

export type ProductResponse = {
  _id: string;
  image: string;
  title: string;
  description: string;
  price: number;
  store: string;
};
