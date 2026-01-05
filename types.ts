
export enum UserStatus {
  TO_REVIEW = 'TO_REVIEW',
  NOT_YET = 'NOT_YET',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED'
}

export enum Gender {
  WOMAN = 'WOMAN',
  MAN = 'MAN',
  OTHER = 'OTHER'
}

export enum City {
  MAD = 'MAD',
  BCN = 'BCN'
}

export enum UserTag {
  REFERRAL = 'REFERRAL',
  INVITED = 'INVITED',
  NEEDS_PICTURES = 'NEEDS_PICTURES',
  NEEDS_ICEBREAKERS = 'NEEDS_ICEBREAKERS',
  NEEDS_ACTION = 'NEEDS_ACTION'
}

export interface User {
  id: string;
  firstName: string;
  age: number;
  city: City;
  gender: Gender;
  status: UserStatus;
  tags: UserTag[];
  registrationDate: string;
  photoUrl: string;
  additionalPhotos: string[];
  icebreakers: {
    question: string;
    answer: string;
  }[];
}

export type NotYetReason = 'PICTURES' | 'ICEBREAKERS';

export interface GlobalStats {
  totalWomen: number;
  totalMen: number;
  madCount: number;
  bcnCount: number;
}
