import React from 'react';

const ProductAccordions = ({ product }) => {
  const accordionData = [
    { title: 'Ingredients', content: product.ingredients },
    { title: 'Shelf Life', content: product.shelfLife },
    { title: 'Preparation Details', content: product.preparation },
    { title: 'Delivery Info', content: product.deliveryInfo },
  ];

  if (product.nutrients && product.nutrients.length > 0) {
    const nutrientsContent = (
      <div className="mt-2 flex flex-col gap-y-2 max-w-md bg-gray-50/50 p-4 rounded-xl border border-gray-100 font-outfit">
        <div className="text-sm font-bold text-[#5D4037]/80 pb-2 border-b border-gray-300 mb-1 text-center">
          Nutrition facts per 100gm (Approx)
        </div>
        <div className="grid grid-cols-1 gap-y-2">
          {product.nutrients.map((n, i) => (
            <div key={i} className="flex justify-between border-b border-gray-200/50 py-1">
              <span className="font-semibold text-[#5D4037]/80 capitalize">{n.name}</span>
              <span className="text-primary font-bold">{n.amount}</span>
            </div>
          ))}
        </div>
      </div>
    );
    accordionData.push({ title: 'Nutritional Information', content: nutrientsContent });
  }

  return (
    <div className="mt-12 space-y-4">
      {accordionData.map((item, idx) => (
        <details key={idx} className="group border-b border-gray-200 pb-2">
          <summary className="cursor-pointer text-lg font-medium text-primary hover:text-primary/80">
            {item.title}
          </summary>
          {React.isValidElement(item.content) ? (
            item.content
          ) : (
            <p className="mt-2 text-[#5D4037]/70 whitespace-pre-line">{item.content}</p>
          )}
        </details>
      ))}
    </div>
  );
};

export default ProductAccordions;
