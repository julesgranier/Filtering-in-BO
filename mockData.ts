
import { User, UserStatus, Gender, City, UserTag } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: '1',
    firstName: 'Lucia',
    age: 26,
    city: City.MAD,
    gender: Gender.WOMAN,
    status: UserStatus.TO_REVIEW,
    tags: [UserTag.REFERRAL],
    registrationDate: '2024-05-15T10:30:00Z',
    photoUrl: 'https://picsum.photos/seed/lucia/200/200',
    additionalPhotos: ['https://picsum.photos/seed/lucia2/200/200', 'https://picsum.photos/seed/lucia3/200/200'],
    icebreakers: [
      { question: "One thing I'm weirdly good at...", answer: "Making the perfect Tortilla de Patatas." },
      { question: "The last thing I binged...", answer: "Succession for the third time." }
    ]
  },
  {
    id: '2',
    firstName: 'Marc',
    age: 31,
    city: City.BCN,
    gender: Gender.MAN,
    status: UserStatus.TO_REVIEW,
    tags: [UserTag.INVITED],
    registrationDate: '2024-05-14T15:45:00Z',
    photoUrl: 'https://picsum.photos/seed/marc/200/200',
    additionalPhotos: ['https://picsum.photos/seed/marc2/200/200'],
    icebreakers: [
      { question: "I'm looking for...", answer: "Someone to go hiking with every Sunday." }
    ]
  },
  {
    id: '3',
    firstName: 'Elena',
    age: 24,
    city: City.MAD,
    gender: Gender.WOMAN,
    status: UserStatus.ACCEPTED,
    tags: [],
    registrationDate: '2024-05-10T09:00:00Z',
    photoUrl: 'https://picsum.photos/seed/elena/200/200',
    additionalPhotos: [],
    icebreakers: []
  },
  {
    id: '4',
    firstName: 'Sofia',
    age: 28,
    city: City.BCN,
    gender: Gender.WOMAN,
    status: UserStatus.TO_REVIEW,
    tags: [],
    registrationDate: '2024-05-16T12:00:00Z',
    photoUrl: 'https://picsum.photos/seed/sofia/200/200',
    additionalPhotos: ['https://picsum.photos/seed/sofia1/200/200'],
    icebreakers: [{ question: "My favorite spot in Barcelona", answer: "A secret cafe in Gracia." }]
  },
  {
    id: '5',
    firstName: 'Diego',
    age: 29,
    city: City.MAD,
    gender: Gender.MAN,
    status: UserStatus.NOT_YET,
    tags: [UserTag.NEEDS_PICTURES],
    registrationDate: '2024-05-12T18:20:00Z',
    photoUrl: 'https://picsum.photos/seed/diego/200/200',
    additionalPhotos: [],
    icebreakers: [{ question: "A fun fact about me", answer: "I have 4 cats." }]
  },
  {
    id: '6',
    firstName: 'Pau',
    age: 27,
    city: City.BCN,
    gender: Gender.MAN,
    status: UserStatus.REJECTED,
    tags: [],
    registrationDate: '2024-05-08T11:10:00Z',
    photoUrl: 'https://picsum.photos/seed/pau/200/200',
    additionalPhotos: [],
    icebreakers: []
  },
  {
    id: '7',
    firstName: 'Clara',
    age: 23,
    city: City.MAD,
    gender: Gender.WOMAN,
    status: UserStatus.TO_REVIEW,
    tags: [UserTag.REFERRAL, UserTag.INVITED],
    registrationDate: '2024-05-17T08:30:00Z',
    photoUrl: 'https://picsum.photos/seed/clara/200/200',
    additionalPhotos: [],
    icebreakers: []
  }
];
