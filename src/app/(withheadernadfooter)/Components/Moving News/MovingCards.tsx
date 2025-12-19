import Image from 'next/image';
import styles from './MovingCards.module.css';

interface MovingCardsProps {
  images: string[]; 
}


const MovingCards: React.FC<MovingCardsProps> = ({ images }) => {


  return (
    <div className='block lg:hidden my-10'> 
      <div className={styles.overflowContainer}>
        <div className={styles.slider}>
          {[...images, ...images].map((src, index) => ( 
            <div key={index} className={styles.imageContainer}>
              <Image
                src={src}
                alt={`Image ${index + 1}`}
                layout="fill"
                objectFit="cover"
                className="rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovingCards;
