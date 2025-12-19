import React from 'react';
import BookCard from './BookCard';



const BookList = ({ studyMaterials }: any) => {
  return (
    <div className="px-10 sm:px-20 md:px-30 lg:px-50 py-20 bg-[#ffbf00]">
      <div className="container mx-auto">
        <h2 className="text-5xl text-[#01233c] font-bold text-center mb-16">Study Materials</h2>
        <div className="grid gap-16 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 justify-center">
          {studyMaterials.map((item: any, index: any) => (
            <BookCard
              key={index}
              title={`Book ${index + 1}`}
              imageUrl={item.thumbnailImageLink}
              pdfUrl={item.downloadableLink}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookList;
