import Image from 'next/image';
import React from 'react';

interface Tutor {
    id: number;
    name: string;
    imageUrl: string;
    experience:string;
}

const tutors: Tutor[] = [
    { id: 1, name: 'Sachin Birla',  imageUrl: '/Sachinsir.png', experience:'18+ Years of Experience' },
    { id: 2, name: 'Ayushi Verma',  imageUrl: '/Ayushimam.png', experience:'12+ Years of Experience' },
    { id: 3, name: 'Udit Dua',  imageUrl: '/Uditsir.png', experience:'14+ Years of Experience' },
    { id: 4, name: 'Vibhor Jain', imageUrl: '/Vibhore.png', experience:'6+ Years of Experience' },
    { id: 5, name: 'Munish Batra',  imageUrl: '/Munish.png', experience:'15+ Years of Experience' },
    { id: 6, name: 'Eshanku Kakoti',  imageUrl: '/Eshanku.png', experience:'9+ Years of Experience' },
];

const TutorCard: React.FC<Tutor> = ({ name, imageUrl, experience }) => (
    <div className="flex flex-col border bg-white border-[#B8AFDA] shadow-lg w-fit p-8 rounded-xl items-center transition-transform duration-300 transform hover:scale-105">
        <Image
            className="w-36 h-36 md:w-40 md:h-40 object-cover rounded-xl shadow-lg"
            height={1080}
            width={1920}
            src={imageUrl}
            alt={name}
        />
        <div className="mt-6 text-center">
            <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
            <p className="text-sm font-normal text-gray-500">{experience}</p>
        </div>
    </div>
);

const MeetOurTutors: React.FC = () => (
    <div className="flex flex-col items-center justify-center md:pt-10 py-12 min-h-screen">
        <h2
                className="text-4xl md:text-6xl  mb-10 lg:text-8xl text-center mt-4 text-white"
                style={{ fontFamily: 'Alfa Slab One', opacity: '25%' }}
            >
                MEET YOUR TUTORS
            </h2>
        <section className="flex items-center justify-center w-full">
            <div className="container px-4">
                <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 place-items-center">
                    {tutors.map((tutor) => (
                        <TutorCard key={tutor.id} {...tutor} />
                    ))}
                </div>
            </div>
        </section>
    </div>
);

export default MeetOurTutors;
