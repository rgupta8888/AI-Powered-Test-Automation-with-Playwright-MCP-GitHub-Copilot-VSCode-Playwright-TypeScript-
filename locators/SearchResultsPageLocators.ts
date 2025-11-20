export const SearchResultsPageLocators = {
  productList: '.product_list .product-container',
  productName: (name: string) => `text=${name}`,
  productContainerByName: (name: string) => `.product_list .product-container:has-text(\"${name}\")`,
  productPrice: '.right-block .price',
};
