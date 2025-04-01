import { Product } from "@nodeblocks/matching-app-domain/dist/types";
import { Attribute } from "@nodeblocks/matching-app-domain/dist/types";
import { ProductCustomFields } from "../../types/product";

export type HomeResultData = {
    attributes: Attribute[];
    products: Product<ProductCustomFields>[];
    onRedirect: (url: string) => void;
  };